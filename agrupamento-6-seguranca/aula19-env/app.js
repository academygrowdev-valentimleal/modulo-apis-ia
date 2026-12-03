// --------------------------------------------------------------------------
// Aula 19 – Variáveis de ambiente e arquivos .env na prática
//
// Conceito: a chave fica fora do código: o programa lê do ambiente (.env local, painel em produção)
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Chaves de API: https://ai.google.dev/gemini-api/docs/api-key
//       Seção sobre definir a chave como variável de ambiente e boas práticas
//       de segurança
//   - Bibliotecas (SDKs): https://ai.google.dev/gemini-api/docs/libraries
//       Como o SDK encontra a chave automaticamente
//
// O SDK pode aceitar GEMINI_API_KEY ou GOOGLE_API_KEY: confira na documentação
// qual tem prioridade. No Node, node --env-file=.env app.js faz o mesmo sem o
// pacote dotenv.
//
// Como rodar (a partir da raiz do material): cd agrupamento-6-seguranca/aula19-env/ && cp .env.example .env && npm install && node app.js
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

import "dotenv/config"; // lê o .env e coloca os valores em process.env
import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  console.error("Defina GEMINI_API_KEY no arquivo .env (use o .env.example como modelo).");
  process.exit(1);
}

const client = new GoogleGenAI({});
const r = await client.interactions.create({ model: "gemini-3.5-flash-lite", input: "Diga olá em uma frase." });
console.log(r.output_text);
