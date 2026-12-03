#!/usr/bin/env bash
# --------------------------------------------------------------------------
# Aula 9 – O que é streaming e por que muda a experiência
#
# Conceito: a resposta chega em partes (eventos SSE) em vez de tudo no final
#
# Onde está na documentação do Gemini (consultada em 30/11/2026):
#   - Streaming: https://ai.google.dev/gemini-api/docs/streaming
#       Exemplo com a aba REST e a lista de eventos (interaction.created,
#       step.delta, interaction.completed)
#
# Como rodar (a partir da raiz do material): export GEMINI_API_KEY=... e depois bash agrupamento-3-streaming/aula09_streaming.sh
#
# Vale para qualquer LLM: os nomes dos campos mudam de provedor para
# provedor. Antes de adaptar, leia a documentação da ferramenta escolhida.
# --------------------------------------------------------------------------

curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H "Content-Type: application/json" \
  --no-buffer \
  -d '{"model": "gemini-3.5-flash-lite", "input": "Conte de 1 a 30 por extenso.", "stream": true}'
