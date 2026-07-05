# Atividades de Fixação — Módulo 02: Fundamentos do Node.js

## Questões Teóricas

### 1. O que é o loop de eventos e qual sua importância no Node.js?
O loop de eventos (Event Loop) é a engrenagem que permite ao Node.js executar operações de Entrada e Saída (I/O) de forma assíncrona e não-bloqueante na thread única. A sua importância reside no fato de gerenciar as prioridades de execução, movendo os callbacks das filas de eventos para a pilha de execução principal assim que ela estiver livre.

### 2. Diferencie CommonJS de ES Modules.
* **CommonJS**: Padrão legado e nativo do Node.js. Utiliza `require()` para importação e `module.exports` para exportação. A resolução dos caminhos é feita de forma síncrona durante a execução do programa.
* **ES Modules (ESM)**: Padrão moderno do JavaScript (ES6). Utiliza `import` e `export`. Ele realiza a análise das dependências antes do código ser executado (estaticamente), permitindo otimizações como o *tree-shaking* (remoção de código não utilizado).

### 3. O que são Streams e Buffers?
* **Buffers**: São estruturas que armazenam dados temporariamente em formato binário direto na memória RAM. São muito usados para manipular pedaços pequenos de arquivos antes de processá-los.
* **Streams**: São fluxos contínuos de pedaços de dados (chunks) que são transmitidos ao longo do tempo. Em vez de ler um arquivo de 1GB inteiro para a memória usando Buffer, o Stream lê pequenas porções por vez, reduzindo drasticamente o consumo de memória.

### 4. Três tipos de Streams e suas aplicações:
1. **Readable Streams**: Permitem apenas a leitura de dados (ex: leitura de um arquivo com `fs.createReadStream`).
2. **Writable Streams**: Permitem apenas a escrita de dados (ex: gravação de um log ou escrita de arquivo com `fs.createWriteStream`).
3. **Transform Streams**: Tipo de stream duplex onde a entrada de dados pode ser modificada ou transformada antes de ser enviada à saída (ex: compressão de dados via gzip).

### 5. Diferença entre erros de runtime e erros de sintaxe:
* **Erros de Sintaxe (Syntax Errors)**: Erros cometidos na escrita da linguagem (ex: esquecer de fechar uma chave). O motor V8 detecta antes de rodar o código e impede que a aplicação inicie.
* **Erros de Runtime (Runtime Errors)**: Ocorrem durante a execução ativa do sistema (ex: tentar ler uma propriedade de uma variável que veio `null`). A aplicação inicia com sucesso, mas quebra quando a linha específica de código é alcançada.

### 6. Quais são as vantagens de usar Streams para processamento de dados?
A principal vantagem é a **eficiência de memória RAM** e a **latência reduzida**. Como os dados são lidos em partes pequenas (chunks) sequenciais, o servidor consegue processar arquivos gigantescos (como vídeos e bases de dados) sem estourar o limite de memória física disponível e sem precisar esperar o arquivo inteiro ser carregado para começar a processá-lo.

### 7. Como o módulo fs pode ser usado para manipular arquivos?
O módulo nativo `fs` (File System) provê funções para interagir com arquivos e pastas do sistema operacional. Ele oferece três formas de uso:
1. Métodos Síncronos (bloqueantes - ex: `fs.readFileSync`).
2. Métodos Assíncronos baseados em callbacks (não-bloqueantes - ex: `fs.readFile`).
3. Métodos Assíncronos baseados em Promises (não-bloqueantes com async/await - ex: `fs.promises.readFile`).

### 8. O que acontece quando um erro não é tratado em um stream?
Quando um erro acontece em um stream (por exemplo, tentar ler um arquivo inexistente) e nenhum listener de erro (`.on('error', ...)` ou bloco catch) estiver monitorando, o Node.js lançará uma exceção não tratada (*uncaughtException*), o que causará o encerramento abrupto (crash) do processo do servidor.

### 9. Qual é a função do http no Node.js?
O módulo nativo `http` fornece os recursos fundamentais de rede necessários para criar servidores web capazes de escutar portas TCP, aceitar requisições de clientes (como navegadores), analisar o cabeçalho/corpo e enviar respostas de volta (HTML, JSON, etc). Ele serve de alicerce para frameworks modernos como o Express.

### 10. Explique o papel do Thread Pool no Node.js.
Embora o JavaScript rode em um único thread, o Node.js possui uma biblioteca interna em C++ chamada **libuv** que gerencia um conjunto de threads de apoio (por padrão 4 threads, o Thread Pool). Tarefas muito pesadas de CPU ou I/O síncrono (como criptografar senhas com bcrypt, compressão zip ou acesso ao disco) são enviadas ao Thread Pool para processamento paralelo, evitando o travamento da thread única de JavaScript.
