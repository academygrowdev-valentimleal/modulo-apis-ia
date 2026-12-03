// --------------------------------------------------------------------------
// Aula 7 – Parâmetros de geração: limite de saída, raciocínio e temperatura
//
// Conceito: max_output_tokens limita a resposta; thinking_level controla o raciocínio
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Thinking (raciocínio): https://ai.google.dev/gemini-api/docs/thinking
//       Níveis de raciocínio (thinking_level) aceitos por cada modelo
//   - Referência da Interactions API: https://ai.google.dev/api/interactions-api-v1
//       Objeto generation_config e o status incomplete
//   - Solução de problemas: https://ai.google.dev/gemini-api/docs/troubleshooting
//       Aviso de que os modelos Gemini atuais ignoram temperature, top_p e
//       top_k
//
// Tokens de raciocínio são cobrados como saída. Em outros provedores a
// temperatura continua existindo: confira a documentação de cada um.
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-2-conversando-com-o-modelo/aula07_parametros.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const pergunta = "Liste 5 ideias de nome para uma cafeteria e explique cada uma.";

// 1) Limite de saída baixo: a resposta pode ser cortada
let r = await client.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: pergunta,
  generation_config: { max_output_tokens: 60 },
});
console.log("Status:", r.status);
console.log(r.output_text);

// 2) Nível de raciocínio
for (const nivel of ["minimal", "high"]) {
  r = await client.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: "Um trem sai às 14h40 e a viagem dura 2h55. A que horas chega?",
    generation_config: { thinking_level: nivel },
  });
  console.log(nivel, "→", r.output_text, "| tokens de raciocínio:", r.usage.total_thought_tokens);
}
