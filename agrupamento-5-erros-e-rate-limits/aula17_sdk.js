// --------------------------------------------------------------------------
// Aula 17 – Tratamento de erros com o SDK
//
// Conceito: com o SDK, o código trata só o erro final; o status HTTP vem no erro lançado
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Referência do SDK JavaScript @google/genai: https://googleapis.github.io/js-genai/
//       Classes de erro do SDK JavaScript e opções de nova tentativa da versão
//       instalada
//   - Solução de problemas: https://ai.google.dev/gemini-api/docs/troubleshooting
//       Comportamento de novas tentativas automáticas dos SDKs oficiais
//
// Antes de escrever um laço de retentativa por fora do SDK, confira se a
// versão instalada já repete sozinha. Se repetir, o laço por fora multiplica
// as tentativas.
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-5-erros-e-rate-limits/aula17_sdk.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
try {
  const r = await client.interactions.create({ model: "gemini-3.5-flash-lite", input: "Diga olá." });
  console.log(r.output_text);
} catch (erro) {
  console.log("Não consegui responder agora.");
  console.error("[log]", erro.status, erro.message); // status = código HTTP do erro
}
