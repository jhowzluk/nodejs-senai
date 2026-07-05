# Atividades de Fixação — Módulo 05: Server-Side Rendering & Templating Engines

---

## Parte A: Server-Side Rendering (SSR) vs Client-Side Rendering (CSR)

### 1. Diferenças entre SSR e CSR:
* **SSR (Server-Side Rendering)**: O servidor compila e gera a página HTML completa com todos os dados preenchidos no momento da requisição e envia o HTML finalizado ao navegador. O cliente visualiza a tela quase instantaneamente.
* **CSR (Client-Side Rendering)**: O servidor envia uma página HTML vazia e um pacote Javascript grande. O navegador executa esse Javascript, faz chamadas adicionais para buscar dados nas APIs e monta a interface localmente.

### 2. Vantagens e Desvantagens do SSR:
* **Vantagens**:
  1. **Excelente SEO**: O conteúdo já vem renderizado, facilitando a indexação por robôs de busca.
  2. **Tempo de primeira visualização (FCP) menor**: O usuário enxerga a interface sem aguardar o download e execução de scripts complexos.
  3. **Performance superior em dispositivos limitados**: Menor consumo de processamento e bateria do cliente.
* **Desvantagens**:
  1. **Maior carga no servidor**: Toda página acessada exige processamento de renderização no backend.
  2. **Navegação inicial mais lenta**: O primeiro byte (TTFB) demora mais para chegar, pois o servidor precisa renderizar a página antes de começar o download.
  3. **Tempo de Interatividade (TTI) atrasado**: O usuário enxerga a página mas ela pode não responder a cliques até que o Javascript de hidratação carregue totalmente.

### 3. Impacto do SSR no SEO:
Os indexadores (especialmente o Googlebot antigo ou robôs mais simples de redes sociais como Facebook e Twitter) leem o HTML cru que chega no primeiro pacote HTTP.
* **Exemplo**: Se você compartilhar o link de um produto de um e-commerce em CSR, a visualização prévia virá sem título e descrição (ou apenas com "Carregando..."). Em um sistema com SSR, a pré-visualização traz imagem, título correto e preço, pois o HTML inicial já continha essas informações estruturadas.

### 4. Diferença entre Hidratação e Renderização Inicial no SSR:
* **Renderização Inicial**: É a geração do esqueleto HTML estático completo no servidor.
* **Hidratação**: O processo que ocorre no navegador do cliente após receber esse HTML estático, onde o React/Vue baixa o bundle Javascript, associa os listeners de eventos (como cliques em botões) ao HTML existente e assume o controle dinâmico da página sem precisar recarregá-la.

### 5. Como o Next.js utiliza SSR:
O **Next.js** automatiza a escolha da estratégia de renderização por página. O desenvolvedor pode usar o `getServerSideProps` (ou componentes de servidor no App Router) para puxar dados diretamente de um banco de dados no momento do acesso. Ele cuida automaticamente do build, empacotamento do código e hidratação.

---

## Parte B: Templating Engines (EJS & Pug)

### 1. O que são Templating Engines?
São mecanismos que permitem criar marcações HTML dinâmicas inserindo códigos lógicos (condicionais, loops e variáveis) diretamente no documento. Servem para misturar dados vindos do backend com a estrutura de exibição visual.

### 2. Diferenças entre EJS e Pug:
* **EJS (Embedded JavaScript)**: Mantém a sintaxe clássica do HTML convencional. A injeção de dados é feita via tags especiais (`<%= %>` para saída de variáveis e `<% %>` para loops).
* **Pug (anteriormente Jade)**: Possui sintaxe minimalista e remove tags fechamento, dependendo de tabulações/indentação para definir a hierarquia de blocos, o que deixa o código mais curto mas exige curva de aprendizado.

### 3. Como configurar o EJS em um projeto Express?
```javascript
const express = require('express');
const app = express();

app.set('view engine', 'ejs');      // Define o EJS como motor
app.set('views', './views');        // Define a pasta dos templates
```

### 4. O que são Partials e Reutilização?
São sub-templates que representam fragmentos comuns da interface (ex: `header.ejs`, `footer.ejs`, `navbar.ejs`). Ao usar o comando `<%- include('partials/header') %>`, evitamos repetir o mesmo código em dezenas de páginas diferentes do site.

### 5. Como renderizar dados do MySQL no EJS?
Puxamos os dados da consulta assíncrona no Express e passamos o resultado como parâmetro para o método `res.render`:
```javascript
const [usuarios] = await db.execute('SELECT * FROM usuarios');
res.render('usuarios', { listaUsuarios: usuarios });
```
Dentro do EJS, iteramos com um `forEach`:
```html
<% listaUsuarios.forEach(user => { %>
  <li><%= user.nome %></li>
<% }) %>
```

### 6. Papel do `body-parser` (ou `express.urlencoded`):
Ele atua como middleware decodificando os dados enviados por formulários HTML (enviados no formato `application/x-www-form-urlencoded`) e disponibilizando-os dentro do objeto `req.body` como um objeto Javascript fácil de ler.

### 7. Boas práticas na organização de templates:
* Separar layouts globais de fragmentos específicos.
* Manter subpastas dentro de `views/` para cada contexto de domínio (ex: `views/produtos/`, `views/usuarios/`).
* Centralizar cabeçalhos, menus e rodapés na pasta `views/partials/`.

### 8. Placeholders dinâmicos em layouts do EJS:
Consiste em passar dados variáveis do controller na hora de renderizar a página:
```javascript
res.render('home', { title: 'Página Inicial' });
```
No arquivo de cabeçalho global:
```html
<title><%= title %></title>
```

### 9. Três aplicações práticas para formulários:
1. Telas de cadastro e login de usuários.
2. Formulários de checkout e fechamento de compra no e-commerce.
3. Cadastro e edição de registros no painel administrativo (CRUD).

### 10. Por que é crucial validar dados de formulários?
Para garantir a integridade do banco de dados (impedindo inserção de strings vazias ou nulas), validar formatos adequados (como e-mails válidos ou senhas fortes) e bloquear invasões de segurança, sanitizando qualquer entrada maliciosa antes de sua persistência.
