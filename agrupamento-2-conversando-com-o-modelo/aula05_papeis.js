// --------------------------------------------------------------------------
// Aula 5 – Papéis das mensagens: instrução de sistema e entrada
//
// Conceito: a instrução de sistema define o comportamento; a entrada é o pedido
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Geração de texto: https://ai.google.dev/gemini-api/docs/text-generation
//       Seção de instruções de sistema (system instructions)
//   - Referência da Interactions API: https://ai.google.dev/api/interactions-api-v1
//       Campo system_instruction no método de criação de interações
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-2-conversando-com-o-modelo/aula05_papeis.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const MODELO = "gemini-3.5-flash-lite";
const pergunta = "Meu pedido atrasou 5 dias. O que vocês vão fazer?";

const instrucoes = {
  "Atendente formal": "Você é um atendente de uma loja virtual. Responda com cordialidade, em até 3 frases, sem prometer reembolso.",
  "Classificador": "Classifique a mensagem do cliente em uma única palavra: ATRASO, DEFEITO, TROCA ou OUTRO. Responda só a palavra.",
};

for (const [nome, instrucao] of Object.entries(instrucoes)) {
  const interaction = await client.interactions.create({
    model: MODELO,
    system_instruction: instrucao,
    input: pergunta,
  });
  console.log(`--- ${nome} ---`);
  console.log(interaction.output_text);
}
