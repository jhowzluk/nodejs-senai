# Atividades de Fixação — Módulo 06: Autenticação e Segurança

## Questões Teóricas

### 1. O que é JWT e quais são suas vantagens?
O **JWT** (JSON Web Token) é um padrão aberto (RFC 7519) que define uma forma compacta e autossuficiente para transmitir informações entre as partes de forma segura como um objeto JSON.
* **Vantagens**:
  * **Stateless**: O servidor não precisa salvar o estado da sessão no banco de dados. Toda informação necessária para identificar o usuário está contida no próprio token.
  * **Compacto**: Pode ser facilmente enviado através de cabeçalhos HTTP, queries na URL ou cookies.
  * **Seguro**: O token é assinado digitalmente usando uma chave secreta no servidor, garantindo que não foi modificado.

### 2. Diferença entre Sessões e Cookies:
* **Sessões (Sessions)**: São armazenadas no lado do servidor (em memória RAM ou banco de dados como Redis). O servidor mantém o estado do login do usuário e envia apenas um ID identificador da sessão para o cliente.
* **Cookies**: São pequenos arquivos de texto armazenados no navegador do cliente. São enviados de volta ao servidor de forma automática a cada nova requisição HTTP. Podem carregar IDs de sessão ou tokens JWT.

### 3. Defina CORS e importância da configuração:
O **CORS** (Cross-Origin Resource Sharing) é um mecanismo de segurança dos navegadores que bloqueia requisições assíncronas (como fetch/AJAX) vindas de origens (domínios, protocolos ou portas) diferentes da origem do servidor de recursos.
* **Importância**: Configurar corretamente impede que scripts maliciosos injetados em sites de terceiros façam chamadas não autorizadas para sua API privada em nome do usuário.

### 4. O que é CSRF e como prevenir?
O **CSRF** (Cross-Site Request Forgery) é um ataque onde um site malicioso induz o navegador do usuário a realizar ações indesejadas em uma aplicação web na qual o usuário está atualmente autenticado (aproveitando-se de cookies de sessão salvos).
* **Prevenção**: Utilizar tokens anti-CSRF únicos gerados pelo servidor para cada requisição de modificação de dados (POST, PUT, DELETE), validar os cabeçalhos de origem (`Origin` e `Referer`) e configurar atributos de cookies como `SameSite=Lax` ou `SameSite=Strict`.

### 5. Conceito de SQL Injection e seus riscos:
Consiste em inserir trechos de comandos SQL maliciosos nos campos de entrada de formulários ou parâmetros de URL.
* **Riscos**: Se a query for concatenada de forma bruta no backend, o comando malicioso é executado diretamente, o que pode expor dados sigilosos de outros usuários, contornar telas de login (ex: `' OR '1'='1`) ou até apagar todas as tabelas do banco de dados (`DROP TABLE`).

### 6. Como o atributo `HttpOnly` protege cookies?
Ao marcar um cookie com o atributo `HttpOnly`, o navegador bloqueia qualquer leitura ou modificação deste cookie através de códigos JavaScript (como `document.cookie`). Isso protege a aplicação contra roubo de sessões em casos de vulnerabilidades **XSS** (Cross-Site Scripting).

### 7. Principais partes de um token JWT:
1. **Header**: Contém o tipo do token (`JWT`) e o algoritmo de criptografia da assinatura (ex: `HS256`).
2. **Payload**: Contém os dados do usuário codificados em Base64 (conhecidos como claims, ex: `id`, `nome`, `role`).
3. **Signature**: Gerada pela união do Header codificado, Payload codificado e a senha secreta do servidor, garantindo a integridade e autenticidade do token.

### 8. Três boas práticas para evitar SQL Injection no Node.js:
1. Utilizar **Prepared Statements** (método `execute` do `mysql2` em vez de concatenar variáveis no SQL).
2. Utilizar um ORM (como Prisma ou Sequelize) que já realiza a sanitização de parâmetros de forma nativa.
3. Adicionar validação de tipo e formato de dados de entrada na camada de roteamento (usando bibliotecas como Joi ou Zod).

### 9. O que é autenticação baseada em roles e seus benefícios?
É o controle de acesso onde as permissões de ações no sistema são restritas de acordo com o papel (grupo) associado ao usuário (ex: `admin` pode excluir dados, `user` comum pode apenas listar).
* **Benefícios**: Facilidade de auditoria, simplificação do gerenciamento de acessos em sistemas grandes e maior segurança contra acessos privilegiados não autorizados.

### 10. Como o middleware `csrf` auxilia na proteção?
O middleware (como o `csurf` no Express) gera uma chave única (token CSRF) e a insere nas páginas HTML geradas pelo servidor. Quando o usuário envia um formulário (POST), o middleware intercepta e confere se o token enviado confere com o gerado. Requisições externas sem esse token válido são bloqueadas na hora com HTTP 403.
