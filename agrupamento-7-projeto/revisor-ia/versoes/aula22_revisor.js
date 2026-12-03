// --------------------------------------------------------------------------
// Aula 22 – Construindo o núcleo: conversa com histórico
//
// Conceito: laço de conversa com instrução de sistema, histórico no servidor e streaming
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Interactions API: https://ai.google.dev/gemini-api/docs/interactions
//       Conversas com estado: previous_interaction_id
//   - Streaming: https://ai.google.dev/gemini-api/docs/streaming
//       Eventos interaction.created, step.delta e interaction.completed
//   - Thinking (raciocínio): https://ai.google.dev/gemini-api/docs/thinking
//       Seção sobre modo com e sem estado e assinaturas de raciocínio
//
// Primeira versão, gravada na aula 22: ainda quebra se a internet cair. A
// versão final está em ../revisor.js.
//
// Como rodar (a partir da raiz do material): cd agrupamento-7-projeto/revisor-ia/ && node versoes/aula22_revisor.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import "dotenv/config";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { GoogleGenAI } from "@google/genai";
import * as config from "../config.js";

const client = new GoogleGenAI({});

async function responder(mensagem, idAnterior) {
  const parametros = {
    model: config.MODELO,
    system_instruction: config.INSTRUCAO,
    input: mensagem,
    generation_config: { max_output_tokens: config.MAX_SAIDA },
    stream: true,
  };
  if (idAnterior) {
    parametros.previous_interaction_id = idAnterior; // o servidor guarda a conversa
  }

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
    }
  }
  process.stdout.write("\n");
  return { novoId, uso, status };
}

async function main() {
  const terminal = readline.createInterface({ input, output });
  console.log("Revisor de textos. Cole um texto para revisar ou digite 'sair'.");
  let idAnterior = null;
  while (true) {
    const mensagem = (await terminal.question("\nVocê: ")).trim();
    if (mensagem.toLowerCase() === "sair") break;
    if (!mensagem) continue;
    process.stdout.write("\nRevisor: ");
    const resultado = await responder(mensagem, idAnterior);
    idAnterior = resultado.novoId;
  }
  terminal.close();
}

await main();
