# Atividades de Fixação — Módulo 07: Aplicações Avançadas com Node.js

## Questões Teóricas

### 1. Diferença entre Callbacks, Promises e Async/Await:
* **Callbacks**: Funções passadas como argumento executadas após a conclusão de uma tarefa assíncrona. Em fluxos longos, geram código aninhado difícil de ler (Callback Hell).
* **Promises**: Objetos que representam o sucesso ou falha eventual de uma operação assíncrona. Permitem encadeamento lógico mais limpo via `.then()` e `.catch()`.
* **Async/Await**: Sintaxe construída sobre as Promises que permite escrever códigos assíncronos que se parecem visivelmente com código síncrono estruturado, facilitando a leitura e o controle de erros com `try/catch`.

### 2. O que é Worker Threads e utilidade?
É um módulo nativo do Node.js (`worker_threads`) que permite a criação de threads adicionais para execução paralela de JavaScript.
* **Utilidade**: Executar processamentos computacionais muito intensos de CPU (como compressão de vídeo, processamento de imagem ou inteligência artificial local) sem travar a thread principal (Event Loop), evitando lentidão nas respostas das requisições HTTP comuns.

### 3. Como o Socket.io facilita a comunicação em tempo real?
O **Socket.io** abstrai a complexidade do uso direto de WebSockets puros. Ele fornece comunicação bidirecional de baixa latência e baseada em eventos entre cliente e servidor, cuidando automaticamente de reconexões automáticas, envio em broadcast para salas específicas e fallback para requisições HTTP normais (polling) caso o navegador ou a rede do cliente não suporte WebSockets.

### 4. Papel dos Clusters no Node.js:
Como o Node.js roda em uma única thread principal, ele aproveita apenas um núcleo físico da CPU do servidor. O módulo nativo **`cluster`** permite criar múltiplos processos clones da aplicação (workers) que compartilham a mesma porta de rede. O processo pai distribui as requisições de forma balanceada (geralmente Round-Robin) entre os filhos, tirando proveito de todos os núcleos da CPU do servidor de produção.

### 5. Três vantagens do PM2 no gerenciamento de processos:
1. **Reinicialização Automática**: Reinicia a aplicação imediatamente caso ela quebre por erro em tempo de execução.
2. **Hospedagem em Cluster Nativa**: Permite escalar o número de instâncias da aplicação com uma única linha de comando (ex: `pm2 start app.js -i max`).
3. **Monitoramento Integrado**: Permite acompanhar o consumo de memória RAM, CPU e contagem de requisições de forma gráfica no terminal ou painel web.

### 6. O que é um Child Process e utilização?
É um processo filho independente criado e controlado pelo processo principal do Node.js.
* **Utilização**: Executar comandos diretos do sistema operacional hospedeiro (como rodar um script bash, chamar comandos Git, curl, python etc.) ou rodar rotinas que exijam recursos em processos isolados do Node principal.

### 7. Conceito e importância de Logging Estruturado:
Consiste em registrar logs em formatos padronizados de dados (comumente JSON) contendo metadados claros (timestamp, nível do log, id da requisição, usuário e mensagem).
* **Importância**: Facilita a análise e busca automatizada por ferramentas externas de agregação e monitoramento de logs (como Kibana, Datadog ou Grafana Loki), permitindo criar alertas em tempo real.

### 8. Vantagem de usar o Winston para logs:
O **Winston** permite definir múltiplos destinos de gravação (salvar erros críticos em arquivo físico, logs gerais no console e logs de auditoria enviados para uma API externa), configurar níveis de prioridade customizados (`info`, `warn`, `error`) e definir a formatação visual (colorido para desenvolvimento ou JSON estruturado para produção).

### 9. Por que é importante escalar aplicações em produção?
Para suportar picos de tráfego de usuários simultâneos sem que a aplicação saia do ar ou apresente tempo de resposta lento. Escalar (seja verticalmente adicionando clusters ou horizontalmente criando novos contêineres e servidores) garante alta disponibilidade e resiliência ao sistema.

### 10. Como a programação assíncrona melhora a performance?
Ao delegar operações demoradas de entrada/saída (como buscar dados no banco ou ler arquivos) para o sistema operacional ou threads em segundo plano, o fluxo principal do JavaScript fica livre para receber novas conexões de clientes. Isso permite que um único servidor atenda a dezenas de milhares de conexões em paralelo com baixo consumo de recursos de hardware.
