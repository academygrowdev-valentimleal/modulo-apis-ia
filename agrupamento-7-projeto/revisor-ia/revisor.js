// --------------------------------------------------------------------------
// Aula 23 – Deixando a aplicação pronta para uso
//
// Conceito: tratamento de erro com log, aviso de resposta cortada, custo por resposta e resumo do histórico
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Erros da API: https://ai.google.dev/gemini-api/docs/api-errors
//       Códigos de erro e o evento error no streaming
//   - Solução de problemas: https://ai.google.dev/gemini-api/docs/troubleshooting
//       Novas tentativas: confira se o SDK já repete erros temporários sozinho
//   - Preços: https://ai.google.dev/gemini-api/docs/pricing
//       Preços usados no cálculo de custo
//   - Entender e contar tokens: https://ai.google.dev/gemini-api/docs/tokens
//       Campos de uso (usage), incluindo total_thought_tokens
//   - Interactions API: https://ai.google.dev/gemini-api/docs/interactions
//       previous_interaction_id e o resumo para recomeçar a conversa
//
// Como rodar (a partir da raiz do material): cd agrupamento-7-projeto/revisor-ia/ && node revisor.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import "dotenv/config";
import { appendFileSync } from "node:fs";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { GoogleGenAI } from "@google/genai";
import * as config from "./config.js";

const client = new GoogleGenAI({});

function registrar(nivel, mensagem) {
  appendFileSync("revisor.log", `${new Date().toISOString()} ${nivel} ${mensagem}\n`);
}

function custo(uso) {
  const [entrada, saida] = config.PRECOS[config.MODELO];
  const tokensSaida = (uso.total_output_tokens ?? 0) + (uso.total_thought_tokens ?? 0);
  return ((uso.total_input_tokens ?? 0) / 1e6) * entrada + (tokensSaida / 1e6) * saida;
}

async function responder(mensagem, idAnterior) {
  const parametros = {
    model: config.MODELO,
    system_instruction: config.INSTRUCAO,
    input: mensagem,
    generation_config: { max_output_tokens: config.MAX_SAIDA },
    stream: true,
  };
  if (idAnterior) parametros.previous_interaction_id = idAnterior;

  let novoId = null;
  let uso = null;
  let status = null;
  const stream = await client.interactions.create(parametros);
  for await (const event of stream) {
    if (event.event_type === "interaction.created") {
      novoId = event.interaction.id;
    } else if (event.event_type === "step.delta" && event.delta.type === "text") {
      process.stdout.write(event.delta.text);
    } else if (event.event_type === "interaction.completed") {
      status = event.interaction.status;
      uso = event.interaction.usage;
    } else if (event.event_type === "error") {
      throw new Error(`${event.error.code}: ${event.error.message}`);
    }
  }
  process.stdout.write("\n");
  return { novoId, uso, status };
}

async function resumir(idAnterior) {
  const r = await client.interactions.create({
    model: config.MODELO,
    input: "Resuma em até 5 linhas os textos revisados e as preferências do usuário nesta conversa.",
    previous_interaction_id: idAnterior,
  });
  return r.output_text;
}

async function main() {
  const terminal = readline.createInterface({ input, output });
  console.log("Revisor de textos. Cole um texto para revisar ou digite 'sair'.");
  let idAnterior = null;
  let resumo = null;
  let custoTotal = 0;

  while (true) {
    let mensagem = (await terminal.question("\nVocê: ")).trim();
    if (mensagem.toLowerCase() === "sair") break;
    if (!mensagem) continue;
    if (resumo) { // começa uma conversa nova levando só o resumo
      mensagem = `Contexto da conversa até aqui:\n${resumo}\n\nNova mensagem:\n${mensagem}`;
      resumo = null;
    }

    process.stdout.write("\nRevisor: ");
    let resultado;
    try {
      resultado = await responder(mensagem, idAnterior);
    } catch (erro) {
      console.log("\n[Não consegui responder agora. Tente de novo em instantes.]");
      registrar("ERRO", `Falha na chamada: ${erro.status ?? ""} ${erro.message}`);
      continue;
    }
    const { novoId, uso, status } = resultado;
    idAnterior = novoId;

    if (status !== "completed") {
      console.log("[Aviso: a resposta veio incompleta. Envie um texto menor.]");
    }
    if (uso) {
      const gasto = custo(uso);
      custoTotal += gasto;
      console.log(`[entrada ${uso.total_input_tokens} | saída ${uso.total_output_tokens} tokens` +
        ` | US$ ${gasto.toFixed(5)} | sessão US$ ${custoTotal.toFixed(4)}]`);
      registrar("INFO", `id=${idAnterior} uso=${JSON.stringify(uso)} custo=${gasto.toFixed(6)}`);
      if (uso.total_input_tokens > config.LIMITE_ENTRADA) {
        try {
          resumo = await resumir(idAnterior);
          idAnterior = null;
          console.log("[Conversa longa: resumi o histórico para economizar tokens.]");
        } catch (erro) {
          registrar("ERRO", `Falha ao resumir: ${erro.message}`);
        }
      }
    }
  }
  terminal.close();
}

await main();
