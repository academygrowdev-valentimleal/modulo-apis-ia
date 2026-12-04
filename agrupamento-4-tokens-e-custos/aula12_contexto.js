// --------------------------------------------------------------------------
// Aula 12 – Janela de contexto e controle de tokens
//
// Conceito: o histórico ocupa a janela de contexto; cortar turnos antigos controla o custo
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Entender e contar tokens: https://ai.google.dev/gemini-api/docs/tokens
//       Seção sobre janela de contexto e limites de entrada e saída
//   - Modelos: https://ai.google.dev/gemini-api/docs/models
//       Limites de cada modelo (inputTokenLimit e outputTokenLimit)
//
// Troque TURNOS para 1, 2 e 10 e compare os tokens de entrada da última
// pergunta.
//
// Como rodar (a partir da raiz do material): node agrupamento-4-tokens-e-custos/aula12_contexto.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});
const MODELO = "gemini-3.5-flash-lite";
const TURNOS = 2; // troque para 2 e compare

const info = await client.models.get({ model: MODELO });
console.log("Limite de entrada:", info.inputTokenLimit, "| Limite de saída:", info.outputTokenLimit);

const texto = (msg) => {
  return {
    type: "user_input",
    content: [{ type: "text", text: msg }]
  }
};

// Mantém só os n últimos turnos, cortando sempre no início de uma pergunta
function manterUltimosTurnos(historico, n) {
  const inicios = historico.flatMap((passo, i) => (passo.type === "user_input" ? [i] : []));
  return inicios.length > n ? historico.slice(inicios.at(-n)) : historico;
}

let historico = [];
const perguntas = [
  "Me dê 3 dicas para organizar um estoque pequeno.",
  "Explique melhor a segunda dica.",
  "Como medir se isso funcionou?",
  "Resuma tudo em uma frase.",
];

for (const pergunta of perguntas) {
  historico.push(texto(pergunta));

  historico = manterUltimosTurnos(historico, TURNOS);

  const r = await client.interactions.create({ model: MODELO, store: false, input: historico });

  historico.push(...r.steps);

  console.log(`${pergunta.slice(0, 35).padEnd(35)} | tokens de entrada: ${r.usage.total_input_tokens}`);
}
