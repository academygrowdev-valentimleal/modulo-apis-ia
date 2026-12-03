# Aula 20 – Integração sem código: Gemini no n8n

Fluxo: formulário (On form submission) → nó Google Gemini (classifica e resume em JSON) → Google Sheets (uma linha por mensagem).

1. Crie um workflow com o gatilho **On form submission** e os campos Nome, E-mail e Mensagem.
2. Adicione o nó **Google Gemini** e crie a credencial **Google Gemini(PaLM) API**, com a sua chave e o host padrão `https://generativelanguage.googleapis.com`.
3. Escolha o modelo `gemini-3.5-flash-lite` e cole em instruções de sistema o texto de `instrucao-de-sistema.txt`.
4. Adicione o nó **Google Sheets** (adicionar linha) com as colunas Data, Nome, Categoria e Resumo.
5. Teste com dados fictícios e abra a execução para ver a entrada e a saída de cada nó.

## Onde está na documentação (consultada em 30/11/2026)

- [Credencial do Gemini no n8n](https://docs.n8n.io/integrations/builtin/credentials/googleai/): como criar a credencial e o host da API.
- [Chaves de API do Gemini](https://ai.google.dev/gemini-api/docs/api-key): onde gerar a chave.
- [Geração de texto](https://ai.google.dev/gemini-api/docs/text-generation): instruções de sistema, que é o que o campo do nó preenche.

Os nomes dos nós podem mudar entre versões do n8n. Confira a documentação da versão que você usa. A mesma ideia vale para Make, Zapier e outras ferramentas.
