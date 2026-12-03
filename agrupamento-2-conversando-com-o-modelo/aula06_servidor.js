// --------------------------------------------------------------------------
// Aula 6 – O modelo não lembra: conversa guardada no servidor
//
// Conceito: alternativa com estado: o servidor guarda a conversa e a aplicação envia só o id anterior
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Interactions API: https://ai.google.dev/gemini-api/docs/interactions
//       Seção sobre conversas com estado e o campo previous_interaction_id
//   - Referência da Interactions API: https://ai.google.dev/api/interactions-api-v1
//       Campos previous_interaction_id e store
//
// Outros provedores podem não guardar a conversa no servidor; nesses casos
// vale o padrão do arquivo aula06_historico.js.
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-2-conversando-com-o-modelo/aula06_servidor.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const MODELO = "gemini-3.5-flash-lite";

const r1 = await client.interactions.create({ model: MODELO, input: "Meu nome é Ana." });
const r2 = await client.interactions.create({
  model: MODELO,
  input: "Qual é o meu nome?",
  previous_interaction_id: r1.id,
});
console.log(r2.output_text);
