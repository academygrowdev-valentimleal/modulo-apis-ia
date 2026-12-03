// --------------------------------------------------------------------------
// Aula 8 – Lendo a resposta além do texto
//
// Conceito: id, status, etapas (steps) e uso de tokens (usage) da resposta
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Referência da Interactions API: https://ai.google.dev/api/interactions-api-v1
//       Objeto Interaction: campos id, status, steps e usage
//   - Entender e contar tokens: https://ai.google.dev/gemini-api/docs/tokens
//       Seção sobre ler o uso de tokens na resposta
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-2-conversando-com-o-modelo/aula08_resposta.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const r = await client.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: "Escreva um parágrafo sobre a história do café no Brasil.",
  generation_config: { max_output_tokens: 80 },
});

console.log("ID:", r.id);
console.log("Status:", r.status);
console.log("Tipos de etapa:", r.steps.map((step) => step.type));
const u = r.usage;
console.log("Entrada:", u.total_input_tokens, "| Saída:", u.total_output_tokens,
  "| Raciocínio:", u.total_thought_tokens, "| Total:", u.total_tokens);

if (r.status !== "completed") {
  console.log("Atenção: a resposta não terminou. Não mostre como se estivesse completa.");
} else {
  console.log(r.output_text);
}
