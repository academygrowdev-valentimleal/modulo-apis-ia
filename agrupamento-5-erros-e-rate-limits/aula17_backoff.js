// --------------------------------------------------------------------------
// Aula 17 – Tratamento de erros e novas tentativas com backoff
//
// Conceito: repetir só erros temporários, com espera exponencial e um pouco de aleatoriedade
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Solução de problemas: https://ai.google.dev/gemini-api/docs/troubleshooting
//       Seção de estratégia de novas tentativas (retry com backoff
//       exponencial)
//   - Erros da API: https://ai.google.dev/gemini-api/docs/api-errors
//       Quais códigos são temporários (429, 500, 503, 504) e quais pedem
//       correção do pedido
//   - Rate limits: https://ai.google.dev/gemini-api/docs/rate-limits
//       Por que o 429 acontece: limites por minuto e por dia
//
// Como rodar (a partir da raiz do material): node --env-file=.env agrupamento-5-erros-e-rate-limits/aula17_backoff.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

const URL_API = "https://generativelanguage.googleapis.com/v1beta/interactions";
const CABECALHOS = { "x-goog-api-key": process.env.GEMINI_API_KEY, "Content-Type": "application/json" };
const TEMPORARIOS = new Set([408, 429, 500, 503, 504]);
const dormir = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class ErroDefinitivo extends Error { } // erro que não adianta repetir

async function chamarComRetentativa(corpo, { maxTentativas = 5, esperaInicial = 1, esperaMaxima = 30 } = {}) {
  for (let tentativa = 1; tentativa <= maxTentativas; tentativa++) {
    let status;
    try {
      const r = await fetch(URL_API, {
        method: "POST",
        headers: CABECALHOS,
        body: JSON.stringify(corpo),
        signal: AbortSignal.timeout(60_000),
      });

      if (r.ok) return await r.json();

      status = r.status;

      const detalhe = (await r.text()).slice(0, 200);

      if (!TEMPORARIOS.has(status)) {
        throw new ErroDefinitivo(`Erro ${status}: corrija o pedido. ${detalhe}`);
      }

    } catch (erro) {
      if (erro instanceof ErroDefinitivo) throw erro;
      status = "rede"; // rede caiu, tempo esgotado
    }

    if (tentativa === maxTentativas) {
      throw new Error(`Desisti após ${maxTentativas} tentativas. Último erro: ${status}`);
    }

    const espera = Math.min(esperaMaxima, esperaInicial * 2 ** (tentativa - 1)) + Math.random();

    console.log(`Tentativa ${tentativa} falhou (${status}). Nova tentativa em ${espera.toFixed(1)}s`);

    await dormir(espera * 1000);
  }
}

try {
  const dados = await chamarComRetentativa({ model: "gemini-3.8-flash", input: "Diga olá." });
  console.log(dados.steps.at(-1).content[0].text);
} catch (erro) {
  console.log("Não consegui responder agora. Tente novamente em alguns minutos.");
  console.error("[log]", erro.message); // para o time técnico investigar
}
