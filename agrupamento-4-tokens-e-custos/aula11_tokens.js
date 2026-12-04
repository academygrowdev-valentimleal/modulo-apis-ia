// --------------------------------------------------------------------------
// Aula 11 – O que é um token
//
// Conceito: o texto é cobrado e limitado em tokens, não em caracteres
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Entender e contar tokens: https://ai.google.dev/gemini-api/docs/tokens
//       Exemplo com a aba JavaScript: models.countTokens e totalTokens; regra
//       de bolso de caracteres por token
//
// Repare que aqui os nomes estão em camelCase (countTokens, totalTokens),
// enquanto a Interactions API usa snake_case.
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-4-tokens-e-custos/aula11_tokens.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const MODELO = "gemini-3.5-flash-lite";

const textos = {
  "Português": "O pedido do cliente foi entregue com atraso de cinco dias.",

  "Inglês": "The customer's order was delivered five days late.",

  "JSON": '{"cliente": "Ana", "pedido": 123, "atraso_dias": 5}',

  "Código": "function atraso(dias) { return dias > 3; }",
};

for (const [nome, texto] of Object.entries(textos)) {
  // Projeta a quantidade de tokens da iteração com o modelo, sem enviar a requisição de interação
  const r = await client.models.countTokens({ model: MODELO, contents: texto });

  console.log(`${nome.padEnd(10)} ${String(texto.length).padStart(3)} caracteres -> ${r.totalTokens} tokens`);
}
