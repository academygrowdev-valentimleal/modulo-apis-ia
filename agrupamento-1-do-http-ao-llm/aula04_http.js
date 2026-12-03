// --------------------------------------------------------------------------
// Aula 4 – Primeira chamada com código: HTTP direto
//
// Conceito: chamada a um LLM por HTTP, sem SDK, usando o fetch nativo do Node.js
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Interactions API: https://ai.google.dev/gemini-api/docs/interactions
//       Exemplos com a aba REST: endpoint /v1beta/interactions e formato do
//       corpo
//   - Referência da Interactions API: https://ai.google.dev/api/interactions-api-v1
//       Formato da resposta: status, steps (texto no último passo) e usage
//   - Chaves de API: https://ai.google.dev/gemini-api/docs/api-key
//       Cabeçalho x-goog-api-key e variável GEMINI_API_KEY
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-1-do-http-ao-llm/aula04_http.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

const url = "https://generativelanguage.googleapis.com/v1beta/interactions";

const resposta = await fetch(url, {
  method: "POST",
  headers: {
    "x-goog-api-key": process.env.GEMINI_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: "gemini-3.5-flash-lite",
    input: "Explique em duas frases o que é uma API.",
  }),
  signal: AbortSignal.timeout(60_000), // desiste depois de 60 segundos
});
console.log("Status HTTP:", resposta.status);

const dados = await resposta.json();
console.log("Status da interação:", dados.status);
console.log("Texto:", dados.steps.at(-1).content[0].text);
console.log("Uso:", dados.usage);
