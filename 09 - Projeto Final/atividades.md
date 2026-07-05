# Atividades de Fixação — Módulo 09: Projeto Final

Nesta entrega final, consolidamos todo o conhecimento prático e teórico acumulado ao longo da trilha. Apresentamos abaixo o projeto selecionado para documentação conceitual e arquitetura técnica: **Projeto 2: Sistema de Controle de Estoque**.

---

## 1. Relatório de Conclusão: Aprendizados e Desafios Enfrentados

### Principais Aprendizados:
* **Entendimento da assincronicidade**: O uso de Promises e do fluxo `async/await` foi solidificado, compreendendo como o Event Loop e o Thread Pool atuam sob o capô.
* **Segurança e integridade de APIs**: Implementamos autenticação stateless por JWT e criptografia de senhas com bcrypt, além de proteger a aplicação contra SQL Injection e CSRF.
* **Arquitetura modular em camadas**: A transição de scripts de arquivo único para a separação em camadas de Rotas, Controllers e Models (MVC) melhorou drasticamente a legibilidade e escalabilidade do software.

### Desafios Enfrentados e Soluções:
* **Gerenciamento de conexões com banco de dados**: Tivemos dificuldades iniciais com conexões esgotadas em requisições concorrentes, o que foi resolvido ao reestruturar a aplicação para utilizar **Pool de Conexões** no MySQL.
* **Validação rigorosa de dados no backend**: Garantir que inputs de usuários estivessem sanitizados antes de queries SQL exigiu a integração de validações com a biblioteca **Joi**, prevenindo falhas silenciosas de persistência.

---

## 2. Documentação Técnica do Projeto Selecionado: Sistema de Controle de Estoque

### 📋 Requisitos Funcionais Implementados
1. **Controle de Usuários**: Cadastro e autenticação de usuários diferenciados por papéis (`admin` e `operador`).
2. **Cadastro de Produtos**: Cadastro de itens contendo nome, quantidade, preço e categoria.
3. **Movimentação de Estoque**: Registro histórico de entradas e saídas de mercadorias.
4. **Relatórios Gerenciais**: Rota específica para listar produtos com quantidade de estoque abaixo do limite mínimo.

### 🌐 Arquitetura de Software e Fluxo de Dados

```mermaid
flowchart TD
    Client[Navegador / Frontend] <--> |Chamadas HTTP JSON / Header JWT| Route[Rotas - Express Router]
    Route <--> |Middleware de Autenticação JWT & Roles| Controller[Controllers - Validações Joi]
    Controller <--> |Regras de Negócio| Model[Models - Conexão Pool]
    Model <--> |Queries SQL Sanitizadas| DB[(Banco de Dados MySQL)]
```

### 🗄️ Modelagem de Banco de Dados (DER Textual)

```sql
-- Tabela de Usuários
CREATE TABLE usuarios (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    role ENUM('admin', 'operador') DEFAULT 'operador'
);

-- Tabela de Produtos
CREATE TABLE produtos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    quantidade INT NOT NULL DEFAULT 0,
    preco DECIMAL(10, 2) NOT NULL,
    categoria VARCHAR(50)
);
```

### 📌 Especificação de Endpoints de API

| Método | Endpoint | Descrição | Permissão |
| :--- | :--- | :--- | :---: |
| **`POST`** | `/auth/login` | Realiza autenticação do usuário e retorna o token JWT. | Público |
| **`GET`** | `/produtos` | Retorna a lista de produtos (suporta paginação `?page=1&limit=10`). | Todos |
| **`POST`** | `/produtos` | Cadastra um novo produto no estoque. | `admin` |
| **`PUT`** | `/produtos/:id` | Atualiza dados cadastrais de um produto pelo ID. | `admin` |
| **`DELETE`** | `/produtos/:id` | Remove um produto permanentemente do estoque. | `admin` |
| **`POST`** | `/produtos/:id/movimentar` | Registra entrada ou saída de itens (modifica campo quantidade). | `operador`/`admin` |

---

## 3. Plano de Testes de Garantia de Qualidade

### A. Testes Funcionais Manuais (via Postman/Insomnia)
* **Caso de Teste 1**: Cadastrar usuário sem o campo de e-mail.
  * *Resultado esperado*: Retorno HTTP 400 Bad Request contendo a mensagem de erro do Joi.
* **Caso de Teste 2**: Acessar rota `/produtos` (POST) utilizando um token JWT de operador comum.
  * *Resultado esperado*: Retorno HTTP 403 Forbidden por restrição de perfil.
* **Caso de Teste 3**: Realizar saída de estoque maior do que a quantidade disponível do produto.
  * *Resultado esperado*: Retorno HTTP 422 Unprocessable Entity avisando estoque insuficiente.

### B. Testes de Integração
* Script automatizado para verificar se a conexão com o banco MySQL local está estável no momento da inicialização do servidor, disparando alertas críticos em caso de falhas.
