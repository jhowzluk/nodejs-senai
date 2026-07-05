# Atividades de Fixação — Módulo 04: Desenvolvimento Web com Node.js

---

## Parte A: Programação Orientada a Eventos (EventEmitter)

### 1. Métodos Principais da Classe `EventEmitter`:
* **`on(event, listener)`**: Registra uma função (ouvinte) para escutar e responder a um evento sempre que ele for disparado.
* **`emit(event, ...args)`**: Dispara um evento, executando todos os listeners registrados e passando parâmetros adicionais.
* **`once(event, listener)`**: Registra um ouvinte que será executado uma única vez. Após disparado, o listener é removido automaticamente.
* **`off(event, listener)`** / **`removeListener(event, listener)`**: Remove um listener específico de um evento.
* **`removeAllListeners([event])`**: Remove todos os listeners registrados para um evento específico.

### 2. Diferença entre `on` e `once`:
* O **`on`** mantém o ouvinte ativo de forma persistente. A função associada rodará todas as vezes que o evento for disparado.
* O **`once`** registra o ouvinte para disparar apenas na primeira ocorrência do evento. Após a execução do callback, o listener é desligado automaticamente.

### 3. O que acontece ao emitir um evento sem um listener?
Se for um evento customizado comum, o Node.js simplesmente ignora a emissão e segue o fluxo de execução do código sem causar falhas. Contudo, se for um evento do tipo **`'error'`** e não houver um ouvinte registrado para tratá-lo, o Node.js lançará uma exceção crítica na pilha e encerrará o processo imediatamente.

### 4. Questionário Rápido:
* **i. Qual método é usado para emitir eventos?**
  * O método `emit(event, [...args])`.
* **ii. O que faz o método `removeListener`?**
  * Desassocia um listener (função de callback) específico de um evento, impedindo novas execuções.
* **iii. É possível registrar vários listeners para o mesmo evento?**
  * Sim, é perfeitamente possível registrar múltiplos callbacks para um único evento. O `EventEmitter` os executará de forma sequencial na ordem em que foram declarados.

### 5. Estudo de Caso de Uso de Eventos no Backend:
* **Notificações em Tempo Real**: Um sistema de e-commerce pode emitir um evento `'pagamentoAprovado'` que dispara paralelamente três listeners independentes: um para enviar e-mail de confirmação ao cliente, outro para dar baixa no estoque e um terceiro para gerar a nota fiscal.
* **Logs e Monitoramento**: Emissão de evento de erro para centralizar o rastreamento em um agregador externo.

---

## Parte B: Desenvolvimento Web com Express e MySQL

### 1. O que é o Express.js e Vantagens?
O **Express.js** é o framework web mais popular e minimalista para Node.js.
* **Vantagens**:
  * Abstrai a complexidade do módulo nativo `http`.
  * Fornece um sistema de rotas robusto e intuitivo.
  * Possui suporte extensivo a middlewares para interceptação de requisições.
  * Integração flexível com qualquer banco de dados ou templating engine.

### 2. Quatro principais tipos de rotas HTTP:
1. **`GET`**: Usado para solicitar e obter a representação de um recurso do servidor (sem causar efeitos colaterais).
2. **`POST`**: Usado para enviar dados no corpo da requisição para criar um novo recurso.
3. **`PUT`**: Usado para atualizar todos os dados de um recurso existente de forma idempotente.
4. **`DELETE`**: Usado para remover permanentemente um recurso.

### 3. Conceito de Middleware no Express:
Um **middleware** é uma função intermediária que intercepta o fluxo de comunicação entre a chegada da requisição do cliente e a resposta final do servidor. Ele recebe os objetos `req` (request), `res` (response) e uma função `next()` que, quando chamada, passa o controle para o próximo middleware da cadeia. É ideal para autenticação, validação de inputs e logging.

### 4. Como criar uma conexão básica entre Node.js e MySQL?
Utiliza-se a biblioteca `mysql2/promise` para estabelecer uma conexão assíncrona:
```javascript
const mysql = require('mysql2/promise');
const connection = await mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'password',
    database: 'meu_banco'
});
```

### 5. O que é Prepared Statement e como protege contra SQL Injection?
É um método onde a consulta SQL é pré-compilada no servidor de banco de dados e os dados de entrada fornecidos pelo usuário são passados em seguida de forma sanitizada. Impede a alteração da lógica do comando SQL original.

### 6. Estrutura básica de um servidor Express:
```javascript
const express = require('express');
const app = express();
app.use(express.json()); // Middleware para ler JSON

app.get('/', (req, res) => {
  res.send('Servidor Ativo');
});

app.listen(3000, () => console.log('Rodando na porta 3000'));
```

### 7. Diferença entre Middlewares Globais e Específicos:
* **Middlewares Globais**: São declarados usando `app.use(middleware)` e são executados para absolutamente todas as rotas e métodos do servidor (ex: ler o corpo JSON ou logar requisições).
* **Middlewares Específicos**: São injetados individualmente na assinatura de uma rota específica (ex: injetar validação de token apenas nas rotas `/perfil` ou `/admin`).

### 8. Três boas práticas na manipulação de banco de dados:
1. Usar pool de conexões para otimização de acessos simultâneos.
2. Tratar erros de conexão de forma centralizada.
3. Jamais expor credenciais brutas no código, utilizando variáveis de ambiente.

### 9. Por que é importante usar variáveis de ambiente?
Para garantir a segurança de segredos (chaves de API, senhas do banco) e permitir portabilidade do sistema para diferentes ambientes de deploy sem necessidade de recompilação do código.

### 10. Como tratar erros em consultas SQL dentro do Node.js?
Envolvendo as chamadas assíncronas do banco em blocos `try/catch` para capturar falhas de sintaxe, conectividade ou violações de integridade, retornando uma resposta limpa e segura ao cliente (ex: HTTP 500) e salvando o log detalhado no servidor.
