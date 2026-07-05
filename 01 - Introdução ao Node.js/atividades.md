# Atividades de Fixação — Módulo 01: Introdução ao Node.js

## Questões Teóricas

### 1. O que é Node.js e suas principais características?
O **Node.js** é um ambiente de execução para a linguagem JavaScript construído sobre o motor V8 do Google. Ele permite executar código JS no lado do servidor (backend).
* **Principais características**:
  * **Event-driven e non-blocking I/O**: Execução assíncrona orientada a eventos.
  * **Single-threaded**: Roda o fluxo principal do JavaScript em um único segmento de execução (thread).
  * **Grande Ecossistema**: Utiliza o NPM, o maior repositório de pacotes de código do mundo.

### 2. Qual é a diferença entre o modelo single-threaded e o multi-threaded?
* **Single-threaded (Node.js)**: Utiliza apenas uma thread principal para executar o código JavaScript. Para não travar enquanto espera por tarefas lentas (leitura de banco de dados ou arquivos), ele delega essas operações para a API do sistema operacional ou Thread Pool, continuando livre para receber novas requisições.
* **Multi-threaded (Tradicional - ex: Apache/Java)**: Cria ou aloca uma thread nova para cada conexão recebida. Consome muito mais memória RAM e recursos da CPU por manter várias threads abertas em paralelo aguardando operações de entrada e saída.

### 3. O que é o Event Loop no Node.js?
O **Event Loop** é o mecanismo central que gerencia a execução de código assíncrono no Node.js. Ele monitora a pilha de execução (Call Stack) e a fila de mensagens (Callback Queue). Quando a Call Stack está vazia, o Event Loop pega o próximo callback da fila e o coloca na pilha para ser executado.

### 4. Três aplicações onde o Node.js é amplamente utilizado:
1. **APIs RESTful / GraphQL**: Para conectar aplicações mobile ou web a bancos de dados de forma ágil e leve.
2. **Aplicações em Tempo Real (Real-time)**: Chats de mensagens, jogos online ou colaboração em documentos (com WebSockets).
3. **Serviços de Streaming de Dados**: Por conta do suporte nativo a fluxos de dados de leitura/escrita contínuos (Streams).

### 5. Como o npm facilita o desenvolvimento de aplicações?
O **npm** (Node Package Manager) permite que desenvolvedores instalem, gerenciem e compartilhem bibliotecas prontas de terceiros nos seus projetos, evitando a necessidade de reinventar a roda para funcionalidades comuns (como criptografia, requisições HTTP ou conexões com bancos).

### 6. Quais os passos para criar um projeto Node.js?
1. Criar a pasta do projeto no terminal: `mkdir meu-projeto && cd meu-projeto`.
2. Inicializar o gerenciador de pacotes: `npm init` (ou `npm init -y` para aceitar os padrões).
3. Criar o arquivo inicial de execução: `touch index.js`.
4. Instalar as dependências necessárias (ex: `npm install express`).
5. Rodar a aplicação: `node index.js`.

### 7. Dois pacotes populares no npm e suas utilidades:
1. **Express**: Framework web minimalista usado para criar servidores HTTP e APIs de forma simples.
2. **Axios**: Cliente HTTP baseado em Promises, usado para fazer requisições a servidores externos (APIs).

### 8. O que é o arquivo package.json e qual sua importância?
É o arquivo de manifesto de configurações do projeto. Ele descreve o nome do projeto, versão, script de inicialização, e lista todas as dependências e dependências de desenvolvimento necessárias para rodar o software, garantindo a reprodutibilidade do ambiente em qualquer máquina.

### 9. Explique o conceito de callback no Node.js.
Um **callback** é uma função passada como argumento para outra função, para ser disparada ("chamada de volta") quando uma tarefa assíncrona for finalmente concluída.

### 10. Qual é o papel do motor V8 no Node.js?
O **V8** é o motor de execução desenvolvido pelo Google para o navegador Chrome. No Node.js, ele tem a função de ler o código JavaScript escrito pelo programador e compilá-lo diretamente em código de máquina (assembly) nativo de forma extremamente rápida.
