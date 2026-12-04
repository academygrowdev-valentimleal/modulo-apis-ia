# Quizzes de fixação – Módulo 2: APIs de IA

Dec 3, 2026 · @T&D Growdev

Sete quizzes, um por agrupamento, com 5 perguntas de múltipla escolha cada, para fixar os conceitos das videoaulas. Cada pergunta tem uma única alternativa correta. O gabarito comentado está no fim do documento.

## Agrupamento 1 – Do HTTP ao LLM

**1. Qual é a principal diferença entre usar um LLM por uma interface de chat e por uma API?**

- a) A API dá acesso a modelos mais inteligentes do que o chat.
- b) A API permite que uma aplicação use o modelo de forma automatizada, integrada a outros sistemas.
- c) A API dispensa qualquer tipo de autenticação.
- d) O chat é cobrado por token e a API é sempre gratuita.

**2. Em uma requisição HTTP a um provedor de LLM, onde a chave de API normalmente é enviada?**

- a) Em um cabeçalho da requisição.
- b) No meio do texto da pergunta.
- c) Em um parâmetro visível no endereço da página.
- d) Ela não é enviada: o provedor reconhece o computador.

**3. Qual parte da resposta de um LLM indica quantos tokens foram consumidos na chamada?**

- a) O identificador da interação.
- b) O nome do modelo.
- c) O status da resposta.
- d) Os dados de uso.

**4. Qual é a vantagem de usar o SDK oficial em vez de montar a requisição HTTP manualmente?**

- a) O SDK cuida de detalhes repetitivos, como montar a chamada e ler a chave, e entrega a resposta pronta para uso.
- b) O SDK é gratuito, enquanto chamadas HTTP diretas são pagas.
- c) Chamadas HTTP diretas não funcionam em JavaScript.
- d) O SDK dispensa a escolha de um modelo.

**5. Ao trocar de provedor de LLM, o que tende a continuar igual?**

- a) Os nomes dos campos da requisição.
- b) Os preços por token.
- c) A lógica da integração: escolher o modelo, enviar a entrada e ler a resposta e o uso.
- d) O endereço da API.

## Agrupamento 2 – Conversando com o modelo

**1. Para que serve a instrução de sistema?**

- a) Para definir o comportamento, o tom e as regras que o modelo deve seguir na interação.
- b) Para registrar a pergunta do usuário.
- c) Para escolher o modelo que será usado.
- d) Para limitar o número de tokens da resposta.

**2. Por que, sem nenhum cuidado extra, um LLM não "lembra" o que foi dito na chamada anterior?**

- a) Porque o modelo apaga a memória a cada hora.
- b) Porque só modelos pagos têm memória.
- c) Porque cada chamada é independente: o contexto precisa ser reenviado pela aplicação ou guardado pelo provedor.
- d) Porque a instrução de sistema impede o modelo de lembrar.

**3. Quando a aplicação reenvia o histórico completo da conversa a cada nova mensagem, o que acontece com os tokens de entrada?**

- a) Ficam iguais em todas as chamadas.
- b) Crescem a cada turno, aumentando custo e tempo.
- c) Diminuem, porque o modelo já conhece o assunto.
- d) Deixam de ser cobrados.

**4. O que pode acontecer se o limite máximo de tokens de saída for definido com um valor muito baixo?**

- a) O modelo passa a responder mais devagar.
- b) A chamada é recusada antes de ser enviada.
- c) O custo dos tokens de entrada aumenta.
- d) A resposta pode ser interrompida antes de terminar.

**5. A resposta chegou com um status que indica que ela não foi concluída. Qual é a atitude correta da aplicação?**

- a) Exibir o texto normalmente, como se estivesse completo.
- b) Tratar a resposta como incompleta: avisar o usuário ou tentar de outra forma, sem apresentá-la como completa.
- c) Ignorar o status, porque ele só importa em streaming.
- d) Repetir a mesma chamada indefinidamente até dar certo.

## Agrupamento 3 – Streaming

**1. O que é streaming em uma API de LLM?**

- a) Enviar várias perguntas na mesma chamada.
- b) Receber a resposta em partes, à medida que o modelo a gera.
- c) Transmitir áudio e vídeo para o modelo.
- d) Guardar as respostas em cache para reutilizar depois.

**2. Qual é o principal benefício do streaming para quem usa a aplicação?**

- a) O primeiro trecho da resposta aparece mais cedo, o que reduz a sensação de espera.
- b) A resposta fica mais correta.
- c) A chamada passa a ser gratuita.
- d) O modelo consegue usar mais tokens de entrada.

**3. Comparando a mesma resposta com e sem streaming, o que é correto afirmar?**

- a) Com streaming, o custo total cai pela metade.
- b) Com streaming, o tempo total de geração é sempre menor.
- c) Sem streaming, o modelo gera menos tokens.
- d) O custo em tokens é o mesmo; muda a forma como a resposta chega.

**4. Por que uma aplicação deve ignorar, sem erro, os tipos de evento de streaming que ela não conhece?**

- a) Porque eventos desconhecidos sempre indicam falha de rede.
- b) Porque o provedor pode criar novos tipos de evento, e a aplicação não deve quebrar por isso.
- c) Porque eventos desconhecidos são cobrados à parte.
- d) Porque só o primeiro evento traz texto.

**5. Em qual situação o streaming traz menos vantagem?**

- a) Um chat em que o usuário acompanha a resposta na tela.
- b) Um assistente de voz que começa a falar enquanto a resposta chega.
- c) Um processamento em segundo plano, em que ninguém acompanha a resposta em tempo real.
- d) Um editor que mostra sugestões enquanto a pessoa digita.

## Agrupamento 4 – Tokens e custos

**1. O que é um token?**

- a) A senha usada para acessar a API.
- b) Um pedaço de texto, como uma palavra, parte de palavra ou sinal, que o modelo usa para processar e cobrar o texto.
- c) Uma mensagem completa enviada ao modelo.
- d) Uma unidade de tempo de processamento.

**2. O que é a janela de contexto de um modelo?**

- a) A quantidade máxima de tokens que o modelo consegue considerar de uma vez.
- b) O tempo máximo de espera por uma resposta.
- c) O número de chamadas permitidas por minuto.
- d) A área da tela onde a resposta aparece.

**3. De que depende o custo de uma chamada a um LLM?**

- a) Apenas do número de caracteres da pergunta.
- b) Apenas do tempo que a resposta levou.
- c) Da quantidade de tokens de entrada e de saída, cada uma multiplicada pelo seu preço.
- d) De um valor fixo por chamada, igual para todos os modelos.

**4. Em modelos que "raciocinam" antes de responder, como os tokens de raciocínio costumam ser cobrados?**

- a) Não são cobrados.
- b) Como tokens de entrada.
- c) Com uma taxa fixa por chamada.
- d) Como tokens de saída.

**5. Qual destas estratégias ajuda a reduzir custos?**

- a) Usar sempre o modelo mais avançado disponível.
- b) Escolher um modelo adequado à tarefa e controlar o tamanho do contexto enviado.
- c) Reenviar todo o histórico em todas as chamadas.
- d) Aumentar o limite de tokens de saída ao máximo.

## Agrupamento 5 – Erros e rate limits

**1. Em geral, o que indica um erro 401 em uma chamada à API?**

- a) Que o servidor do provedor caiu.
- b) Que o limite de uso foi atingido.
- c) Um problema de autenticação, como chave inválida ou ausente.
- d) Que o modelo pedido não existe.

**2. O que significa o erro 429?**

- a) Que o limite de uso (rate limit) foi ultrapassado.
- b) Que o corpo da requisição tem um campo inválido.
- c) Que a chave foi revogada.
- d) Que a resposta foi cortada.

**3. Em quais erros faz sentido tentar a chamada de novo automaticamente?**

- a) Em todos os erros, sem exceção.
- b) Em erros de autenticação, como 401 e 403.
- c) Em erros de requisição malformada, como 400.
- d) Em erros temporários, como 429, 500 e 503.

**4. O que é backoff exponencial?**

- a) Enviar várias chamadas ao mesmo tempo para ganhar velocidade.
- b) Aumentar o tempo de espera entre uma tentativa e outra a cada nova falha, com um pouco de aleatoriedade.
- c) Reduzir o tamanho da pergunta a cada erro.
- d) Trocar de modelo a cada falha.

**5. Antes de escrever sua própria lógica de novas tentativas, o que vale verificar na documentação do SDK?**

- a) Se o SDK já repete as chamadas sozinho, para não multiplicar as tentativas.
- b) Se o SDK funciona sem internet.
- c) Se o SDK aceita mais de uma chave ao mesmo tempo.
- d) Se o SDK grava o histórico em disco.

## Agrupamento 6 – Segurança

**1. Por que uma chave de API nunca deve ficar escrita no código?**

- a) Porque deixa o programa mais lento.
- b) Porque quem tiver acesso ao código pode usar a chave e gerar cobranças na sua conta.
- c) Porque o provedor recusa chaves em arquivos de código.
- d) Porque a chave expira mais rápido.

**2. Para que serve o arquivo .env em um projeto?**

- a) Para guardar localmente variáveis de ambiente, como a chave, fora do código.
- b) Para listar as dependências do projeto.
- c) Para registrar o histórico de erros.
- d) Para documentar como instalar o projeto.

**3. Qual arquivo deve ir para o repositório Git para mostrar quais variáveis o projeto precisa?**

- a) O .env com a chave real.
- b) Um print da tela de chaves.
- c) Um modelo, como o .env.example, com os nomes das variáveis e sem valores.
- d) Nenhum: quem clonar o projeto deve adivinhar as variáveis.

**4. Você percebeu que uma chave vazou. Qual é a sequência mais segura?**

- a) Apagar o repositório e esperar.
- b) Trocar a senha da conta de e-mail.
- c) Continuar usando a chave e acompanhar o uso.
- d) Criar uma nova chave, atualizar a aplicação, desativar a antiga e conferir o uso.

**5. Em produção, onde a chave deve ficar?**

- a) Nas variáveis de ambiente ou no cofre de segredos da plataforma onde a aplicação roda.
- b) No código do front-end, para o navegador acessar.
- c) Em um arquivo de texto público no servidor.
- d) No README do projeto.

## Agrupamento 7 – Projeto

**1. Como ferramentas de automação sem código, como o n8n, usam um LLM?**

- a) Elas têm um modelo próprio, sem relação com APIs.
- b) Elas fazem, por baixo, as mesmas chamadas de API, com a chave guardada em uma credencial.
- c) Elas só funcionam com o chat do provedor aberto no navegador.
- d) Elas dispensam a chave de API.

**2. Por que separar modelo, limites e preços em um arquivo de configuração?**

- a) Para trocar de modelo ou ajustar limites sem mexer na lógica da aplicação.
- b) Para o programa rodar mais rápido.
- c) Porque o SDK exige esse arquivo.
- d) Para esconder a chave de API.

**3. Qual é o laço básico de uma aplicação de conversa com um LLM?**

- a) Chamar o modelo uma única vez e encerrar.
- b) Mostrar a resposta e só depois ler a mensagem do usuário.
- c) Ler a mensagem, chamar o modelo com o contexto, mostrar a resposta e atualizar o contexto para a próxima mensagem.
- d) Enviar todas as mensagens possíveis de uma vez.

**4. A conversa ficou longa e cara. Qual estratégia mantém o essencial e reduz o uso de tokens?**

- a) Apagar tudo e recomeçar sem nenhum contexto.
- b) Aumentar o limite de tokens de saída.
- c) Trocar de provedor no meio da conversa.
- d) Pedir um resumo da conversa e continuar a partir dele.

**5. Quando uma chamada falha, por que registrar o erro em um log em vez de mostrar a mensagem técnica ao usuário?**

- a) Porque o usuário recebe uma mensagem clara, e o time técnico tem os detalhes para investigar.
- b) Porque mensagens de erro técnicas são cobradas.
- c) Porque o log impede que o erro aconteça de novo.
- d) Porque o provedor exige que os erros sejam escondidos.

## Gabarito comentado

Use depois de responder. A justificativa explica o conceito por trás da resposta correta.

| Agrupamento | Pergunta | Resposta | Por quê |
| --- | --- | --- | --- |
| 1 | 1 | b | A API leva o modelo para dentro de uma aplicação, que o chama de forma automatizada. O modelo é o mesmo do chat. |
| 1 | 2 | a | A chave vai no cabeçalho da requisição. Na URL ou no texto, ela ficaria exposta. |
| 1 | 3 | d | Os dados de uso trazem os tokens de entrada e de saída, que definem o custo. |
| 1 | 4 | a | O SDK automatiza o que se repete em toda chamada. O modelo, a chave e o custo continuam iguais. |
| 1 | 5 | c | Nomes, preços e endereços mudam por provedor. A lógica de pedido e resposta se mantém, e os detalhes vêm da documentação. |
| 2 | 1 | a | A instrução de sistema é o "roteiro do ator": define papel, tom e regras para toda a interação. |
| 2 | 2 | c | Cada chamada é independente. A memória vem do contexto reenviado pela aplicação ou guardado pelo provedor. |
| 2 | 3 | b | Cada turno soma mensagens ao histórico, então a entrada cresce e o custo também. |
| 2 | 4 | d | O limite de saída corta a geração quando é atingido, e a resposta fica incompleta. |
| 2 | 5 | b | Uma resposta incompleta não deve ser apresentada como completa. A aplicação avisa ou ajusta o pedido. |
| 3 | 1 | b | No streaming, a resposta chega em partes, à medida que é gerada. |
| 3 | 2 | a | O ganho é de percepção: o primeiro trecho aparece logo, e a espera parece menor. |
| 3 | 3 | d | Os tokens gerados são os mesmos. Streaming muda a entrega, não o custo. |
| 3 | 4 | b | Provedores adicionam novos tipos de evento. Uma aplicação robusta ignora o que não conhece. |
| 3 | 5 | c | Se ninguém acompanha a resposta em tempo real, receber tudo de uma vez é mais simples. |
| 4 | 1 | b | O token é a unidade de texto que o modelo processa e que o provedor cobra. |
| 4 | 2 | a | A janela de contexto é o máximo de tokens que o modelo considera de uma vez, somando instrução, histórico e pergunta. |
| 4 | 3 | c | O custo é a soma de entrada vezes o preço de entrada e saída vezes o preço de saída. |
| 4 | 4 | d | O raciocínio é texto gerado pelo modelo e costuma ser cobrado como saída. Confira na página de preços do provedor. |
| 4 | 5 | b | Modelos menores custam menos em tarefas simples, e um contexto enxuto reduz os tokens de entrada. |
| 5 | 1 | c | O 401 indica falha de autenticação: chave errada, ausente ou revogada. |
| 5 | 2 | a | O 429 avisa que o limite de uso foi ultrapassado. A saída é esperar e tentar de novo. |
| 5 | 3 | d | Erros temporários podem passar sozinhos. Erros de pedido ou de chave só se resolvem com correção. |
| 5 | 4 | b | A espera cresce a cada falha, e a aleatoriedade evita que todos tentem de novo ao mesmo tempo. |
| 5 | 5 | a | Se o SDK já repete sozinho, um laço por fora multiplica as tentativas e a carga. |
| 6 | 1 | b | Quem tem a chave usa o serviço em seu nome, e a cobrança cai na sua conta. |
| 6 | 2 | a | O .env guarda a configuração local, e o código lê do ambiente sem conter a chave. |
| 6 | 3 | c | O .env.example mostra o que configurar sem expor nenhum valor real. |
| 6 | 4 | d | Essa ordem troca a chave sem tirar a aplicação do ar e confirma se houve uso indevido. |
| 6 | 5 | a | Em produção, a plataforma guarda a chave em variáveis de ambiente ou num cofre de segredos. |
| 7 | 1 | b | Ferramentas sem código usam as mesmas APIs, e a chave fica numa credencial, fora do fluxo. |
| 7 | 2 | a | Concentrar o que muda num só lugar facilita trocar de modelo ou de provedor. |
| 7 | 3 | c | Ler, chamar com contexto, mostrar e atualizar o contexto é o núcleo de todo chatbot. |
| 7 | 4 | d | O resumo preserva o essencial com muito menos tokens do que o histórico completo. |
| 7 | 5 | a | O usuário recebe uma mensagem compreensível, e o log guarda os detalhes para investigar. |
