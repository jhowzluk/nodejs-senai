# Atividades de Fixação — Módulo 03: Integração com MySQL em Node.js

## Questões Teóricas

### 1. Diferença entre `mysql2` e `mysql2/promise`:
* **`mysql2`**: Biblioteca tradicional baseada em callbacks. Toda consulta realizada necessita de uma função de callback para receber os resultados, o que pode levar ao "callback hell" em fluxos complexos.
* **`mysql2/promise`**: Submódulo que embrulha as funções em Promises do JavaScript. Permite a utilização da sintaxe moderna `async/await`, deixando o código assíncrono mais legível, linear e fácil de tratar com blocos `try/catch`.

### 2. Vantagens do uso de variáveis de ambiente:
* **Segurança**: Evita expor senhas e credenciais confidenciais diretamente no código-fonte, o que previne vazamento de dados caso o código seja hospedado em repositórios públicos (GitHub).
* **Flexibilidade**: Permite alterar o banco de dados de destino (Desenvolvimento, Homologação e Produção) sem precisar modificar nenhuma linha de código da aplicação, apenas alterando o arquivo `.env`.

### 3. O que é Prepared Statement e como ajuda na segurança?
É um recurso de execução do SQL onde a estrutura da query (o comando) é enviada e compilada pelo banco de dados de forma separada dos valores informados pelo usuário.
* **Segurança**: Previne ataques de **SQL Injection**, pois o banco trata os dados fornecidos estritamente como parâmetros (valores), impedindo que códigos maliciosos inseridos em inputs sejam executados como instruções SQL adicionais.

### 4. Por que usar conexões em Pool?
Criar e fechar uma conexão TCP nova com o MySQL a cada requisição é uma operação lenta que consome muitos recursos do servidor.
* **O Pool** mantém um conjunto de conexões ativas e pré-estabelecidas prontas para uso. Quando a aplicação precisa fazer uma query, ela "aluga" uma conexão do pool, executa e a devolve imediatamente. Isso aumenta consideravelmente a performance e evita estouro de limites de conexões abertas.

### 5. Descreva o papel do módulo `dotenv`:
O `dotenv` é uma biblioteca que lê o arquivo de texto `.env` na raiz do projeto (onde salvamos as credenciais locais) e carrega os pares de chave-valor para dentro do objeto global `process.env` do Node.js, tornando-as acessíveis de forma transparente pela aplicação.

### 6. Estrutura básica de um SELECT com `mysql2/promise`:
```javascript
const mysql = require('mysql2/promise');

async function buscarUsuarios() {
    const connection = await mysql.createConnection({ /* config */ });
    // Executa e desestrutura a primeira posição do retorno (rows)
    const [rows] = await connection.execute('SELECT * FROM usuarios');
    console.log(rows);
    await connection.end();
}
```

### 7. Três boas práticas na conexão Node.js + MySQL:
1. Utilizar sempre **Pool de Conexões** em vez de conexões avulsas em produção.
2. Usar **Prepared Statements** (método `execute` em vez de `query`) para evitar SQL Injection.
3. Centralizar e carregar todos os dados de credenciais em um arquivo `.env` fora do versionamento de código.

### 8. Conceito de Transações e implementação em Node.js:
Uma transação é uma unidade de trabalho contendo um grupo de operações SQL que deve ser executada sob o princípio do **Tudo ou Nada** (Atomicidade). Se alguma das consultas falhar, todas as outras executadas no mesmo bloco devem ser desfeitas.
* **No Node.js**:
  * Iniciamos com `connection.beginTransaction()`.
  * Se todas as queries rodarem com sucesso, confirmamos com `connection.commit()`.
  * Se alguma query estourar um erro, limpamos as mudanças com `connection.rollback()`.

### 9. Principais erros de conexão ao MySQL e tratamento:
* **Erros de Credenciais** (`Access denied for user...`) e **Erro de Conectividade** (`ECONNREFUSED` / Timeout).
* **Tratamento**: Envolver as tentativas de conexão e execução em blocos `try/catch` robustos, registrando o erro detalhadamente em sistemas de logs estruturados (como Winston) para depuração rápida.

### 10. Por que organizar o código de banco de dados em módulos?
A modularização (separar a conexão no arquivo `db.js` e as consultas em arquivos específicos de Models como `usuarioModel.js`) promove a **separação de responsabilidades**. Isso facilita a manutenção do código (se as tabelas mudarem, alteramos apenas o respectivo model), viabiliza a reutilização das funções de banco em outras partes da aplicação e simplifica a escrita de testes automatizados.
