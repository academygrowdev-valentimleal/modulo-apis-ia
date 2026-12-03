// --------------------------------------------------------------------------
// Aula 10 – Implementando streaming
//
// Conceito: consumir eventos com for await, mostrar cada trecho e tratar fim e erro
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Streaming: https://ai.google.dev/gemini-api/docs/streaming
//       Exemplo com a aba JavaScript, tipos de evento e o evento error no meio
//       do stream
//   - Erros da API: https://ai.google.dev/gemini-api/docs/api-errors
//       Seção sobre erros durante o streaming
//
// Eventos desconhecidos são ignorados de propósito: a API pode ganhar novos
// tipos de evento. Aperte Ctrl+C no meio para ver a interrupção.
//
// Como rodar (a partir da raiz do material): node agrupamento-3-streaming/aula10_streaming.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({});

const inicio = performance.now();
let primeiroTrecho = null;
const partes = [];
let status = null;
let uso = null;

// Ctrl+C marca a interrupção; o laço para no próximo evento
let interrompido = false;
process.on("SIGINT", () => { interrompido = true; });

try {
  const stream = await client.interactions.create({
    model: "gemini-3.5-flash-lite",
    input: "Explique em três parágrafos como funciona um forno micro-ondas.",
    stream: true,
  });

  for await (const event of stream) {
    if (interrompido) break;

    if (event.event_type === "step.delta" && event.delta.type === "text") {
      primeiroTrecho ??= (performance.now() - inicio) / 1000; // marca o tempo do primeiro trecho
      process.stdout.write(event.delta.text);
      partes.push(event.delta.text);

    } else if (event.event_type === "interaction.completed") {
      status = event.interaction.status;
      uso = event.interaction.usage;

    } else if (event.event_type === "error") {
      console.log("\n[erro no meio da resposta]", event.error.code, event.error.message);
    }
    // outros tipos de evento são ignorados de propósito
  }
} catch (erro) {
  console.log("\n[a conexão falhou]", erro.message);
}

if (interrompido) console.log("\n[interrompido pelo usuário]");

const resposta = partes.join("");

const total = (performance.now() - inicio) / 1000; // tempo total em segundos

if (primeiroTrecho !== null) {
  console.log(`\n\nPrimeiro trecho: ${primeiroTrecho.toFixed(2)}s`); // tempo até o primeiro trecho
}
console.log(`Tempo total: ${total.toFixed(2)}s`); // tempo total em segundos
console.log("Status:", status ?? "não terminou"); // status da interação
console.log("Uso:", uso); // uso de tokens, se disponível
