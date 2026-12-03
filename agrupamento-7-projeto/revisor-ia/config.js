// --------------------------------------------------------------------------
// Aula 21 – Planejando a aplicação e estruturando o projeto (config.js)
//
// Conceito: tudo o que muda de um modelo ou provedor para outro fica num só arquivo
//
// Onde está na documentação do Gemini (consultada em 30/11/2026):
//   - Modelos: https://ai.google.dev/gemini-api/docs/models
//       Nome dos modelos, versão estável ou preview e limites de tokens
//   - Preços: https://ai.google.dev/gemini-api/docs/pricing
//       Preços usados em PRECOS (conferidos em 30/11/2026)
//   - Thinking (raciocínio): https://ai.google.dev/gemini-api/docs/thinking
//       max_output_tokens inclui os tokens de raciocínio
//
// Vale para qualquer LLM: os nomes dos campos mudam de provedor para
// provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
// --------------------------------------------------------------------------

export const MODELO = "gemini-3.5-flash-lite";
export const MAX_SAIDA = 1500;      // tokens de saída por resposta (inclui raciocínio)
export const LIMITE_ENTRADA = 8000; // acima disso, a conversa é resumida

// US$ por milhão de tokens [entrada, saída]. Conferido em 30/11/2026.
export const PRECOS = { "gemini-3.5-flash-lite": [0.30, 2.50] };

export const INSTRUCAO = `Você é um revisor de textos em português do Brasil.
Para cada texto recebido, responda em duas partes:
1. Problemas encontrados: lista curta com ortografia, gramática e clareza.
2. Versão revisada: o texto corrigido, mantendo o tom e o sentido do autor.
Se a mensagem não for um texto para revisar, responda em uma frase.`;
