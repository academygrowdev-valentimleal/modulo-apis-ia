// --------------------------------------------------------------------------
// Aula 4 – Primeira chamada com código: SDK oficial
//
// Conceito: a mesma chamada com o SDK @google/genai, que lê a chave e monta o pedido
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Bibliotecas (SDKs): https://ai.google.dev/gemini-api/docs/libraries
//       Instalação do SDK JavaScript: npm install @google/genai
//   - Interactions API: https://ai.google.dev/gemini-api/docs/interactions
//       Exemplos com a aba JavaScript: client.interactions.create e
//       output_text
//   - Referência do SDK JavaScript @google/genai: https://googleapis.github.io/js-genai/
//       Referência completa das classes e opções do SDK
//
// Os campos da Interactions API seguem o JSON, em snake_case (output_text,
// total_input_tokens), mesmo em JavaScript.
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-1-do-http-ao-llm/aula04_sdk.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({}); // lê GEMINI_API_KEY do ambiente

const interaction = await client.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: "Explique em duas frases o que é uma API.",
});
console.log(interaction.output_text);
console.log(interaction.usage);
