// --------------------------------------------------------------------------
// Aula 6 – O modelo não lembra: conversa com histórico (sem estado)
//
// Conceito: o modelo não guarda memória; a aplicação reenvia o histórico a cada chamada
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Interactions API: https://ai.google.dev/gemini-api/docs/interactions
//       Seções sobre conversa em vários turnos e modo sem estado (store:
//       false, histórico no input)
//   - Thinking (raciocínio): https://ai.google.dev/gemini-api/docs/thinking
//       Assinaturas de raciocínio: por que os passos da resposta voltam
//       exatamente como vieram
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-2-conversando-com-o-modelo/aula06_historico.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const MODELO = "gemini-3.5-flash-lite";

const texto = (msg) => ({ type: "user_input", content: [{ type: "text", text: msg }] });

// 1) Duas chamadas independentes: o modelo não sabe quem é Ana
await client.interactions.create({ model: MODELO, store: false, input: "Meu nome é Ana e trabalho com logística." });
const r = await client.interactions.create({ model: MODELO, store: false, input: "Qual é o meu nome?" });
console.log("Sem histórico:", r.output_text);

// 2) A aplicação monta a ficha e envia tudo de novo
const historico = [texto("Meu nome é Ana e trabalho com logística.")];
const r1 = await client.interactions.create({ model: MODELO, store: false, input: historico });
historico.push(...r1.steps); // guarda a resposta exatamente como veio
historico.push(texto("Qual é o meu nome?"));
const r2 = await client.interactions.create({ model: MODELO, store: false, input: historico });
console.log("Com histórico:", r2.output_text);
console.log("Tokens de entrada na 2ª chamada:", r2.usage.total_input_tokens);
