# revisor-ia

Revisor de textos no terminal, construído nas aulas 21 a 23 do Módulo 2. Usa o Gemini como exemplo; o mesmo desenho vale para qualquer LLM.

O que ele faz: recebe um texto, aponta problemas e devolve a versão revisada, em streaming. Lembra da conversa ("agora deixe mais formal"), mostra tokens e custo de cada resposta, trata erros sem quebrar e resume o histórico quando a conversa fica longa.

## Como rodar

```bash
npm install
cp .env.example .env   # cole a sua chave no .env
npm start              # digite "sair" para encerrar
```

Requer Node.js 22 ou mais recente (exigência do SDK @google/genai 3.x).

## Arquivos

| Arquivo | Aula | Papel |
| --- | --- | --- |
| `config.js` | 21 | Modelo, limites, preços e instrução de sistema. É o único arquivo a mexer para trocar de modelo. |
| `versoes/aula22_revisor.js` | 22 | Primeira versão: conversa com histórico e streaming. |
| `revisor.js` | 23 | Versão final: erros com log, aviso de resposta cortada, custo e resumo. |

## Custo

Preços em `config.js` conferidos em 30/11/2026 na [página de preços](https://ai.google.dev/gemini-api/docs/pricing). Preços mudam: confira antes de usar e atualize a data.

## Onde está na documentação do Gemini

- [Interactions API](https://ai.google.dev/gemini-api/docs/interactions): conversas com estado (`previous_interaction_id`).
- [Streaming](https://ai.google.dev/gemini-api/docs/streaming): tipos de evento.
- [Entender e contar tokens](https://ai.google.dev/gemini-api/docs/tokens): campos de `usage`.
- [Erros da API](https://ai.google.dev/gemini-api/docs/api-errors) e [Solução de problemas](https://ai.google.dev/gemini-api/docs/troubleshooting): códigos e novas tentativas.
- [Modelos](https://ai.google.dev/gemini-api/docs/models): nomes e limites.

Para trocar de provedor, leia a documentação dele e ajuste `config.js` e a chamada em `revisor.js`.
