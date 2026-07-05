# Atividades de Fixação — Módulo 08: APIs RESTful com Node.js e MySQL

## Questões Teóricas

### 1. O que caracteriza uma API RESTful?
Uma API é considerada RESTful quando adere aos princípios e restrições da arquitetura **REST (Representational State Transfer)**, o que inclui:
* **Cliente-Servidor**: Separação clara de responsabilidades entre front e back.
* **Stateless**: Cada requisição deve conter todas as informações necessárias para ser processada pelo servidor, sem depender de sessões locais.
* **Cacheabilidade**: Respostas de requisições devem indicar se podem ser salvas em cache pelo cliente.
* **Interface Uniforme**: Uso consistente de recursos identificados por URIs e operações padronizadas via métodos HTTP padrão (GET, POST, PUT, DELETE).

### 2. Verbos HTTP mais usados e suas funções:
* **`GET`**: Busca e retorna dados de um recurso específico (não altera dados).
* **`POST`**: Envia dados para criar um novo registro/recurso no servidor.
* **`PUT`**: Atualiza completamente um recurso existente baseado no ID (idempotente).
* **`DELETE`**: Remove permanentemente um recurso do banco de dados.

### 3. Vantagem de estruturar em rotas, controllers e models:
Promove a **arquitetura MVC (Model-View-Controller)**, separando de forma limpa as responsabilidades:
* **Routes**: Apenas escutam os endpoints e direcionam as requisições para a lógica correspondente.
* **Controllers**: Tratam os dados da requisição (validações, cabeçalhos) e chamam a regra de negócio.
* **Models**: Responsabilidade exclusiva de se comunicar diretamente com o banco de dados (MySQL) e executar as queries SQL correspondentes.
Isso facilita imensamente a manutenção, escrita de testes unitários e o trabalho simultâneo de múltiplos desenvolvedores no mesmo projeto.

### 4. O que é Joi e para que serve?
O **Joi** é uma biblioteca de descrição e validação de esquemas para Javascript. Ela serve para validar se os dados recebidos no corpo das requisições (como payloads JSON), cabeçalhos ou queries de URL respeitam o formato esperado pelo sistema (ex: validar se o campo `email` é de fato um e-mail válido, se a senha possui o tamanho mínimo de caracteres e se os campos obrigatórios estão preenchidos), retornando erros amigáveis antes de processar qualquer lógica.

### 5. Como a paginação melhora a performance de uma API?
Em vez de retornar todos os registros do banco de dados de uma vez (o que consumiria enorme banda de rede e estouraria a memória do servidor caso a tabela tivesse milhões de linhas), a paginação limita o retorno a um subconjunto fixo por requisição (ex: 20 registros por vez) utilizando as cláusulas `LIMIT` e `OFFSET` no banco de dados. Isso deixa a API muito mais rápida e leve.

### 6. Finalidade do Swagger em projetos de API:
O **Swagger** serve para gerar uma documentação viva e interativa dos endpoints da API no formato OpenAPI. Ele permite que desenvolvedores (front-end ou parceiros externos de integração) entendam os parâmetros aceitos, cabeçalhos requeridos e visualizem exemplos de payloads e códigos de resposta HTTP. Além disso, fornece uma interface interativa (Swagger UI) que funciona como playground para disparar testes de requisições diretamente do navegador sem precisar do Postman.

### 7. O que é o conceito de filtros em consultas?
Filtros são parâmetros adicionais enviados na consulta (comumente via query strings de URL, como `/produtos?categoria=eletronicos`) que permitem restringir o escopo dos resultados retornados pelo banco de dados baseados em critérios específicos, otimizando o carregamento dos dados de acordo com o interesse exato do usuário.

### 8. Como implementar um endpoint seguro para criação de registros?
1. Sanitizar e validar todos os parâmetros recebidos usando esquemas (como Joi).
2. Usar **Prepared Statements** (método `execute` do pool de conexão) para a query `INSERT`.
3. Retornar os cabeçalhos apropriados (ex: status HTTP 201 Created) e o objeto recém-cadastrado no corpo da resposta.

### 9. Principais benefícios de validar dados na camada da API:
* Previne inconsistência e corrupção de dados nas tabelas do banco.
* Evita a execução desnecessária de queries que falhariam por erro de integridade do MySQL.
* Melhora a experiência do usuário/desenvolvedor que consome a API ao retornar de forma clara quais campos estão inválidos ou ausentes.

### 10. Como o Express simplifica o desenvolvimento de APIs?
O Express abstrai a complexidade do tratamento manual de conexões HTTP do Node.js puro, provendo métodos utilitários fáceis para manipulação de rotas (`app.get`, `app.post`), leitura fácil de parâmetros (`req.params`, `req.query`, `req.body`), tratamento modular por middlewares e formatação automática de respostas em JSON (`res.json`).
