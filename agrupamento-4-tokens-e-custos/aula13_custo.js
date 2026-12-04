// --------------------------------------------------------------------------
// Aula 13 – Como o custo de uma chamada é calculado
//
// Conceito: custo = tokens de entrada x preço de entrada + tokens de saída (com raciocínio) x preço de saída
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Preços: https://ai.google.dev/gemini-api/docs/pricing
//       Preço por milhão de tokens de cada modelo e as datas de mudança de
//       preço
//   - Entender e contar tokens: https://ai.google.dev/gemini-api/docs/tokens
//       Campos de uso: total_input_tokens, total_output_tokens e
//       total_thought_tokens
//
// Preços conferidos em 30/11/2026. O gemini-3.8-flash muda de preço em
// 01/01/2027: confira a página de preços antes de usar estes valores.
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-4-tokens-e-custos/aula13_custo.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const PRECOS = { // US$ por milhão de tokens [entrada, saída]; confira na página de preços
  "gemini-3.5-flash-lite": [0.30, 2.50],
  "gemini-3.8-flash": [0.75, 3.75],
};

function custo(modelo, uso) {
  const [entrada, saida] = PRECOS[modelo];
  const tokensSaida = uso.total_output_tokens + (uso.total_thought_tokens ?? 0);

  return (uso.total_input_tokens / 1e6) * entrada + (tokensSaida / 1e6) * saida;
}

const client = new GoogleGenAI({});
for (const modelo of Object.keys(PRECOS)) {
  const r = await client.interactions.create({ model: modelo, input: "Resuma em 5 linhas o que é uma API." });

  console.log(`${modelo.padEnd(24)} US$ ${custo(modelo, r.usage).toFixed(6)}`);
}
