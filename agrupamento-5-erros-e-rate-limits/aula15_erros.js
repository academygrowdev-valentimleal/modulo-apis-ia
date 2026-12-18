// --------------------------------------------------------------------------
// Aula 15 – Os erros mais comuns em APIs de LLM
//
// Conceito: provocar erros de propósito e ler o código HTTP e a mensagem
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Erros da API: https://ai.google.dev/gemini-api/docs/api-errors
//       Tabela de códigos HTTP (400, 401, 403, 404, 429, 500, 503, 504) e o
//       objeto error
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-5-erros-e-rate-limits/aula15_erros.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

const URL_API = "https://generativelanguage.googleapis.com/v1beta/interactions";
const CHAVE = process.env.GEMINI_API_KEY;

async function chamar(rotulo, chave, corpo) {
  const r = await fetch(URL_API, {
    method: "POST",
    headers: { "x-goog-api-key": chave, "Content-Type": "application/json" },
    body: JSON.stringify(corpo),
    signal: AbortSignal.timeout(60_000),
  });
  console.log(`--- ${rotulo} ---`);
  console.log("HTTP", r.status);
  console.log((await r.text()).slice(0, 300), "\n");
}

// await chamar("Chave errada", "chave-invalida", { model: "gemini-3.5-flash-lite", input: "Oi" });
// await chamar("Modelo que não existe", CHAVE, { model: "gemini-modelo-inventado", input: "Oi" });
// await chamar("Parâmetro inventado", CHAVE, { model: "gemini-3.5-flash-lite", input: "Oi", parametro_inventado: 1 });
