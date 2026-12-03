# Módulo – APIs de IA: códigos das aulas

Este material traz todos os códigos usados nas aulas do Módulo 2, organizados por agrupamento. Os exemplos usam o **Gemini** e o SDK oficial em JavaScript (`@google/genai`), mas o que você aprende vale para qualquer LLM. O jeito certo de adaptar para outro provedor é sempre ler a documentação dele.

Cada arquivo começa com um comentário que diz qual conceito ele mostra e **em qual página da documentação do Gemini** está a base da implementação. A tabela abaixo resume tudo.

## Antes de começar

1. Instale o **Node.js 22 ou mais recente** (exigência do SDK `@google/genai` 3.x). Confira com `node --version`.
2. Na pasta deste material, instale as dependências: `npm install`.
3. Gere uma chave no [Google AI Studio](https://aistudio.google.com) ([como fazer](https://ai.google.dev/gemini-api/docs/api-key)).
4. Copie `.env.example` para `.env` e cole a chave em `GEMINI_API_KEY=`.
5. Rode qualquer exemplo a partir desta pasta, por exemplo:

```bash
node --env-file=.env agrupamento-1-do-http-ao-llm/aula04_sdk.js
```

O `.env` nunca vai para o Git (já está no `.gitignore`). Nunca coloque a chave dentro do código, em print ou em mensagem.

As pastas `agrupamento-6-seguranca/aula19-env` e `agrupamento-7-projeto/revisor-ia` são projetos independentes, com `package.json` e `.env` próprios. Siga o README ou o comentário de cada uma.

## Aulas, arquivos e documentação

Páginas consultadas em 30/11/2026. Se algo não funcionar como no vídeo, a primeira coisa a fazer é conferir a página da documentação: APIs de LLM mudam com frequência.

| Aula | Arquivo | Onde está na documentação do Gemini |
| --- | --- | --- |
| 1 – Do chat à API | sem código | [Visão geral da Interactions API](https://ai.google.dev/gemini-api/docs/interactions) |
| 2 – Anatomia de uma chamada | `agrupamento-1-do-http-ao-llm/aula02_requisicao.http`, `aula02_resposta.json` | [Referência da Interactions API](https://ai.google.dev/api/interactions-api-v1) (campos do pedido e da resposta) |
| 3 – Primeira chamada no AI Studio | sem código | [Geração de texto](https://ai.google.dev/gemini-api/docs/text-generation) (botão de obter código, abas JavaScript e REST) |
| 4 – HTTP direto e SDK | `agrupamento-1-do-http-ao-llm/aula04_http.js`, `aula04_sdk.js` | [Interactions API](https://ai.google.dev/gemini-api/docs/interactions), [Bibliotecas](https://ai.google.dev/gemini-api/docs/libraries), [Chaves de API](https://ai.google.dev/gemini-api/docs/api-key) |
| 5 – Instrução de sistema e entrada | `agrupamento-2-conversando-com-o-modelo/aula05_papeis.js` | [Geração de texto](https://ai.google.dev/gemini-api/docs/text-generation) (instruções de sistema) |
| 6 – Conversa com histórico | `aula06_historico.js`, `aula06_servidor.js` | [Interactions API](https://ai.google.dev/gemini-api/docs/interactions) (com e sem estado, `previous_interaction_id`), [Thinking](https://ai.google.dev/gemini-api/docs/thinking) (assinaturas) |
| 7 – Parâmetros de geração | `aula07_parametros.js` | [Thinking](https://ai.google.dev/gemini-api/docs/thinking) (`thinking_level`), [Solução de problemas](https://ai.google.dev/gemini-api/docs/troubleshooting) (temperatura) |
| 8 – Lendo a resposta | `aula08_resposta.js` | [Referência da Interactions API](https://ai.google.dev/api/interactions-api-v1) (`status`, `steps`, `usage`) |
| 9 – O que é streaming | `agrupamento-3-streaming/aula09_streaming.sh` | [Streaming](https://ai.google.dev/gemini-api/docs/streaming) (aba REST e tipos de evento) |
| 10 – Implementando streaming | `aula10_streaming.js` | [Streaming](https://ai.google.dev/gemini-api/docs/streaming), [Erros da API](https://ai.google.dev/gemini-api/docs/api-errors) (erro no meio do stream) |
| 11 – O que é um token | `agrupamento-4-tokens-e-custos/aula11_tokens.js` | [Entender e contar tokens](https://ai.google.dev/gemini-api/docs/tokens) (`countTokens`) |
| 12 – Janela de contexto | `aula12_contexto.js` | [Entender e contar tokens](https://ai.google.dev/gemini-api/docs/tokens), [Modelos](https://ai.google.dev/gemini-api/docs/models) (limites) |
| 13 – Cálculo de custo | `aula13_custo.js` | [Preços](https://ai.google.dev/gemini-api/docs/pricing), [Entender e contar tokens](https://ai.google.dev/gemini-api/docs/tokens) (`usage`) |
| 14 – Estratégias de custo | sem código | [Preços](https://ai.google.dev/gemini-api/docs/pricing) (Batch, cache, níveis de serviço) |
| 15 – Erros mais comuns | `agrupamento-5-erros-e-rate-limits/aula15_erros.js` | [Erros da API](https://ai.google.dev/gemini-api/docs/api-errors) |
| 16 – Rate limits | sem código (tela de limites do AI Studio) | [Rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) |
| 17 – Backoff | `aula17_backoff.js`, `aula17_sdk.js` | [Solução de problemas](https://ai.google.dev/gemini-api/docs/troubleshooting) (novas tentativas), [Erros da API](https://ai.google.dev/gemini-api/docs/api-errors), [Referência do SDK JavaScript](https://googleapis.github.io/js-genai/) |
| 18 – Chave fora do código | sem código | [Chaves de API](https://ai.google.dev/gemini-api/docs/api-key) (segurança e chaves restritas) |
| 19 – Variáveis de ambiente | `agrupamento-6-seguranca/aula19-env/` | [Chaves de API](https://ai.google.dev/gemini-api/docs/api-key) (variável de ambiente) |
| 20 – Gemini no n8n | `agrupamento-7-projeto/aula20-n8n/` | [Credencial do Gemini no n8n](https://docs.n8n.io/integrations/builtin/credentials/googleai/) |
| 21 – Estrutura do projeto | `agrupamento-7-projeto/revisor-ia/config.js` | [Modelos](https://ai.google.dev/gemini-api/docs/models), [Preços](https://ai.google.dev/gemini-api/docs/pricing) |
| 22 – Núcleo do revisor | `revisor-ia/versoes/aula22_revisor.js` | [Interactions API](https://ai.google.dev/gemini-api/docs/interactions), [Streaming](https://ai.google.dev/gemini-api/docs/streaming) |
| 23 – Pronto para uso | `revisor-ia/revisor.js` | [Erros da API](https://ai.google.dev/gemini-api/docs/api-errors), [Solução de problemas](https://ai.google.dev/gemini-api/docs/troubleshooting), [Preços](https://ai.google.dev/gemini-api/docs/pricing) |

## Custos e preços

Os valores em `aula13_custo.js` e em `revisor-ia/config.js` foram conferidos em 30/11/2026. O `gemini-3.8-flash` muda de preço em 01/01/2027. Antes de calcular qualquer coisa, confira a [página de preços](https://ai.google.dev/gemini-api/docs/pricing).

No nível gratuito, o conteúdo enviado pode ser usado pelo Google para melhorar produtos. Não envie dados pessoais ou sigilosos por uma conta gratuita.
