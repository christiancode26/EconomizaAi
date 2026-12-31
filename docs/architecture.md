# Arquitetura de Software — EconomizaAi

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | EconomizaAi |
| Documento | Especificação de Arquitetura de Software |
| Versão do documento | 1.0 |
| Versão-alvo do sistema | V1.0 |
| Responsável | Christian Rodrigues dos Santos |
| Status | Especificado — aguardando implementação e validação |
| Arquitetura | Front-end modular em camadas |
| Tipo de aplicação | Single Page Application |

## 2. Introdução

Este documento estabelece a arquitetura de software do EconomizaAi, definindo a organização do código-fonte, as responsabilidades dos componentes, os mecanismos de comunicação, o fluxo de dados e as estratégias de evolução tecnológica.

A arquitetura deverá priorizar simplicidade, modularidade, manutenção, produtividade, segurança e capacidade de evolução.

Este documento complementa:

- `README.md`
- `AGENTS.md`
- `docs/requirements.md`
- `docs/business-rules.md`
- `docs/data-model.md`

## 3. Objetivos arquiteturais

- Separar responsabilidades entre os componentes.
- Evitar acoplamento excessivo.
- Facilitar manutenção e evolução.
- Permitir reutilização de código.
- Facilitar testes e identificação de erros.
- Preservar a consistência dos dados.
- Padronizar implementações realizadas por agentes de IA.
- Facilitar a futura integração com um back-end.
- Permitir publicação em serviços de hospedagem estática.
- Evitar complexidade incompatível com o escopo atual.

## 4. Restrições arquiteturais

A primeira versão deverá:

- Utilizar HTML5, CSS3 e JavaScript puro.
- Utilizar LocalStorage para persistência.
- Utilizar JSON para representação dos dados.
- Funcionar sem servidor back-end.
- Funcionar sem banco de dados externo.
- Ser compatível com hospedagem estática.
- Utilizar APIs nativas do navegador sempre que possível.
- Evitar dependências externas desnecessárias.
- Não implementar autenticação real.
- Não realizar integração bancária.
- Não transmitir informações financeiras para serviços externos.

Novas dependências deverão ser justificadas e autorizadas pelo responsável pelo projeto.

## 5. Visão geral da arquitetura

O EconomizaAi utilizará uma arquitetura modular de front-end, organizada em camadas com responsabilidades independentes.

```mermaid
flowchart TD
    U[Usuário]
    P[Camada de apresentação]
    A[Coordenação da aplicação]
    B[Camada de lógica de negócio]
    S[Camada de persistência]
    L[(LocalStorage)]

    U <--> P
    P <--> A
    A --> B
    A <--> S
    S <--> L
```

A apresentação deverá solicitar operações à coordenação da aplicação.

A coordenação deverá utilizar os módulos de negócio para validar e preparar alterações, encaminhando o novo estado ao módulo de persistência.

O acesso direto ao LocalStorage deverá permanecer restrito à camada de persistência.

## 6. Camadas da aplicação

### 6.1. Camada de apresentação

Responsável pela interação entre o usuário e o sistema.

Principais responsabilidades:

- Estruturação das interfaces.
- Estilização dos componentes.
- Responsividade.
- Manipulação do DOM.
- Captura de eventos.
- Exibição de formulários.
- Renderização de listas e indicadores.
- Exibição de gráficos.
- Apresentação de mensagens de erro.
- Feedback visual.
- Navegação entre seções.
- Acessibilidade.

Tecnologias:

- HTML5.
- CSS3.
- JavaScript.
- APIs do DOM.

Restrições:

- Não acessar diretamente o LocalStorage.
- Não concentrar regras financeiras em eventos da interface.
- Não duplicar cálculos financeiros.
- Não tratar o DOM como fonte principal dos dados.

### 6.2. Coordenação da aplicação

Responsável por organizar a comunicação entre as camadas.

Principais responsabilidades:

- Inicializar a aplicação.
- Carregar o estado persistido.
- Coordenar operações solicitadas pelo usuário.
- Gerenciar o estado em memória.
- Coordenar a navegação.
- Solicitar validações aos módulos de negócio.
- Solicitar persistência das alterações.
- Atualizar as interfaces após operações bem-sucedidas.

O arquivo `js/app.js` será o ponto de entrada inicial.

Caso suas responsabilidades aumentem significativamente, poderão ser distribuídas entre módulos específicos.

### 6.3. Camada de lógica de negócio

Responsável pelo comportamento funcional do sistema.

Principais responsabilidades:

- Validar entidades.
- Aplicar regras de negócio.
- Preparar operações CRUD.
- Calcular indicadores financeiros.
- Calcular progresso de metas.
- Calcular consumo de orçamentos.
- Determinar situações de contas.
- Processar filtros e pesquisas.
- Verificar integridade referencial.
- Preparar informações para relatórios.

Os módulos de negócio deverão receber os dados necessários por parâmetros e retornar resultados consistentes.

Sempre que possível, os cálculos deverão ser implementados utilizando funções puras.

A lógica de negócio não deverá depender diretamente do DOM ou do LocalStorage.

### 6.4. Camada de persistência

Responsável pela comunicação entre a aplicação e o mecanismo de armazenamento.

Principais responsabilidades:

- Carregar o estado persistido.
- Salvar o estado da aplicação.
- Serializar objetos em JSON.
- Desserializar documentos JSON.
- Coordenar a validação dos dados recuperados.
- Gerenciar a versão do esquema.
- Processar backups.
- Coordenar restaurações.
- Tratar falhas de armazenamento.

Arquivo principal:

```text
js/storage.js
```

O módulo deverá utilizar funções de validação compartilhadas, evitando duplicar regras de negócio.

### 6.5. Camada de armazenamento

Responsável pela conservação dos dados entre sessões.

Tecnologia inicial:

```text
LocalStorage
```

Chave utilizada:

```text
economizaai_data
```

A estrutura armazenada deverá respeitar `docs/data-model.md`.

O LocalStorage não deverá ser considerado um mecanismo seguro para informações financeiras sensíveis.

## 7. Estrutura de diretórios

```text
economiza-ai/
├── assets/
│   └── images/
│       └── logo-economizaai.png
├── css/
│   ├── variables.css
│   ├── global.css
│   ├── components.css
│   ├── layout.css
│   ├── dashboard.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── registration.js
│   ├── dashboard-view.js
│   ├── storage.js
│   ├── utils.js
│   └── modules/
│       ├── transactions.js
│       ├── categories.js
│       ├── dashboard.js
│       ├── goals.js
│       ├── budgets.js
│       ├── bills.js
│       ├── reports.js
│       └── settings.js
├── docs/
│   ├── requirements.md
│   ├── business-rules.md
│   ├── data-model.md
│   ├── architecture.md
│   ├── design-system.md
│   ├── roadmap.md
│   └── test-plan.md
├── index.html
├── README.md
├── AGENTS.md
├── .gitignore
└── LICENSE
```

A estrutura representa uma referência inicial para a evolução do projeto. Na V0.1, os módulos de domínio são transactions.js, categories.js e dashboard.js. A responsividade está nos arquivos CSS dos respectivos componentes e layouts. As cinco suítes ficam em `tests/` e as capturas em `docs/screenshots/`. O [README](../README.md) descreve os arquivos implementados.

Arquivos e diretórios deverão ser criados conforme a necessidade das entregas incrementais.

Módulos adicionais de estado, navegação, validação, apresentação e testes poderão ser introduzidos mediante necessidade técnica justificada.

## 8. Responsabilidades dos arquivos principais

### 8.1. Arquivos HTML e CSS

| Arquivo | Responsabilidade |
|---|---|
| index.html | Estrutura principal da aplicação. |
| variables.css | Tokens visuais, cores, espaçamentos e tipografia. |
| global.css | Estilos globais e normalização. |
| components.css | Componentes visuais reutilizáveis. |
| layout.css | Estrutura responsiva do cabeçalho, menu lateral e área principal, incluindo os estados do menu. |
| dashboard.css | Estilos específicos do dashboard. |
| responsive.css | Ajustes para diferentes tamanhos de tela. |

Estilos específicos de outros módulos poderão ser separados conforme o crescimento da aplicação.

### 8.2. Arquivos JavaScript principais

| Arquivo | Responsabilidade |
|---|---|
| app.js | Inicialização, navegação, estado financeiro e confirmação das gravações. |
| dashboard-view.js | Período selecionado, apresentação dos indicadores e das cinco transações recentes. |
| storage.js | Interface de persistência e recuperação de dados. |
| registration.js | Controla o CRUD e o histórico. Mantém os últimos filtros válidos em memória, separados dos campos em edição. Reaplica a consulta após sucesso de salvarDados. |
| utils.js | Conversão e apresentação monetária, data local e validação de calendário compartilhada com storage.js. |

### 8.3. Módulos funcionais

| Módulo | Responsabilidade |
|---|---|
| transactions.js | Operações e validações de transações. |
| categories.js | Gerenciamento e validação de categorias. |
| dashboard.js | Preparação dos indicadores financeiros. |
| goals.js | Gerenciamento e cálculo de metas. |
| budgets.js | Gerenciamento e cálculo de orçamentos. |
| bills.js | Gerenciamento de contas e pagamentos. |
| reports.js | Preparação e exportação de relatórios. |
| settings.js | Gerenciamento de preferências locais. |

As notificações poderão inicialmente ser derivadas dos módulos de contas a pagar e orçamentos.

Caso necessário, poderá ser criado um módulo específico de notificações.

A renderização poderá ser separada em módulos de apresentação quando o volume de código justificar essa divisão.

## 9. Modularização JavaScript

A aplicação deverá utilizar ES Modules.

Os módulos deverão compartilhar funcionalidades por meio de `import` e `export`.

Exemplo conceitual:

```javascript
import { obterResumoFinanceiro } from "./modules/dashboard.js";
import { carregarDados } from "./storage.js";
```

O arquivo principal deverá ser carregado como módulo:

```html
<script type="module" src="./js/app.js"></script>
```

Diretrizes:

- Exportar somente funcionalidades necessárias.
- Evitar variáveis globais.
- Evitar dependências circulares.
- Evitar efeitos colaterais durante a importação.
- Manter responsabilidades bem definidas.
- Utilizar caminhos relativos.
- Evitar módulos excessivamente grandes.
- Evitar abstrações sem necessidade concreta.

Durante o desenvolvimento, a aplicação deverá ser executada por um servidor HTTP local, pois módulos JavaScript podem apresentar restrições quando executados diretamente pelo protocolo `file://`.

## 10. Estratégia de navegação

O EconomizaAi utilizará inicialmente uma arquitetura Single Page Application, sem frameworks externos.

A aplicação possuirá uma estrutura principal em `index.html`, mantendo elementos compartilhados, como:

- Barra lateral.
- Cabeçalho.
- Área de conteúdo.
- Centro de notificações.
- Elementos de feedback.

A navegação deverá utilizar identificadores de rota baseados no hash da URL.

### 10.1. Rotas

| Rota | Seção |
|---|---|
| #/dashboard | Visão geral |
| #/transactions | Transações |
| #/bills | Contas a pagar |
| #/categories | Categorias |
| #/goals | Metas financeiras |
| #/budgets | Orçamentos |
| #/reports | Relatórios |
| #/settings | Configurações |

### 10.2. Comportamento da navegação

- Exibir somente a seção ativa.
- Atualizar o item selecionado no menu.
- Preservar o estado financeiro durante a navegação.
- Permitir navegação pelo histórico do navegador.
- Permitir acesso direto a rotas válidas.
- Direcionar rotas desconhecidas para o dashboard.
- Atualizar o título e o foco da seção quando apropriado.
- Evitar duplicação de eventos durante a renderização.

O dashboard será a rota inicial padrão.

A estratégia de Hash Routing deverá permitir funcionamento em hospedagem estática sem configuração de rotas no servidor.

## 11. Gerenciamento de estado

A aplicação deverá manter uma representação centralizada dos dados financeiros em memória.

O estado deverá ser carregado a partir da camada de persistência durante a inicialização.

Estrutura conceitual:

```javascript
const state = {
    versaoSchema: 1,
    transacoes: [],
    categorias: [],
    metas: [],
    orcamentos: [],
    contasPagar: [],
    configuracao: {
        id: "configuracao-001",
        nomeUsuario: "Usuário",
        tema: "claro"
    }
};
```

O exemplo representa a estrutura do estado, não sua inicialização completa.

As categorias predefinidas deverão ser inseridas conforme o modelo de dados.

### 11.1. Diretrizes de estado

- Manter uma fonte principal de dados financeiros.
- Evitar cópias independentes e inconsistentes.
- Não permitir alterações descontroladas no estado.
- Validar alterações antes da persistência.
- Preparar um novo estado antes de confirmar operações.
- Atualizar o estado em memória somente após salvamento bem-sucedido.
- Recalcular informações derivadas quando necessário.
- Separar dados persistentes de informações temporárias da interface.

#### Integração do dashboard e histórico (T10)

Na inicialização, `app.js` chama `carregarDados()` uma vez. Os dois controladores recebem a mesma interface. O getter `aplicacao.dados` fornece o último estado confirmado. O formulário compartilhado em `registration.js` envia o estado preparado pelas operações de domínio a `aplicacao.salvar(proximo)`. Só após sucesso de `salvarDados()` a aplicação substitui a referência pelo documento confirmado, atualiza o dashboard e permite que o histórico reaplique os filtros. Falhas de escrita preservam a referência, os indicadores e os campos em edição. Falhas de leitura mantêm a navegação e desabilitam a entrada de dados.

O mês e o ano começam no período local atual. Os seletores permanecem montados durante a navegação, separados dos filtros e do rascunho. O cadastro reutiliza o mesmo diálogo e devolve o foco ao botão de origem. Nenhum indicador, filtro ou período é persistido.

O banner apresenta o saldo global de todos os períodos. Os quatro cards usam o resumo da seção 14.1. Se o resumo falhar, a apresentação consulta as funções individuais e identifica como indisponível cada valor sem representação segura. A seção de recentes seleciona o mês e ano na coleção completa, aplica `ordenarTransacoes()` e exibe até cinco itens. Os filtros do histórico continuam ativos apenas naquela rota.

### 11.2. Estado persistente

Informações que deverão permanecer após recarregar a aplicação:

- Transações.
- Categorias.
- Metas.
- Orçamentos.
- Contas a pagar.
- Configurações.

### 11.3. Estado temporário

Informações utilizadas durante a interação:

- Rota ativa.
- Formulários abertos.
- Termos de pesquisa.
- Filtros selecionados.
- Mensagens temporárias.
- Confirmações.
- Registros selecionados para edição.

Essas informações não precisarão ser persistidas na primeira versão, salvo quando exigido por um requisito específico.

## 12. Fluxo de inicialização

```mermaid
flowchart TD
    A[Abrir aplicação] --> B[Inicializar app.js]
    B --> P{Obteve bloqueio exclusivo?}
    P -->|Não| K
    P -->|Sim| C[Consultar armazenamento]
    C --> D{Dados existentes?}
    D -->|Não| E[Criar estado inicial]
    E --> F[Inserir categorias e configurações]
    F --> G[Validar e salvar estado]
    D -->|Sim| H[Validar dados armazenados]
    H --> I{Dados válidos?}
    I -->|Sim| J[Carregar estado]
    I -->|Não| K[Informar erro e preservar dados]
    G -->|Sucesso| J
    G -->|Falha| K
    J --> L[Inicializar navegação e eventos]
    L --> M[Renderizar seção ativa]
```

Dados corrompidos não deverão ser substituídos automaticamente.

Quando não for possível carregar um estado válido, operações financeiras deverão permanecer indisponíveis até a resolução do problema.

## 13. Fluxo de operações financeiras

```mermaid
flowchart TD
    A[Usuário solicita operação] --> B[Capturar dados da interface]
    B --> C[Validar entrada e regras de negócio]
    C --> D{Operação válida?}
    D -->|Não| E[Apresentar mensagem de erro]
    D -->|Sim| F[Preparar novo estado]
    F --> P{Obteve bloqueio exclusivo?}
    P -->|Não| K
    P -->|Sim| Q{Documento válido e igual à base?}
    Q -->|Não| K
    Q -->|Sim| G[Validar integridade]
    G --> H{Estado válido?}
    H -->|Não| E
    H -->|Sim| I[Persistir novo estado]
    I --> J{Salvamento bem-sucedido?}
    J -->|Não| K[Preservar estado anterior]
    K --> E
    J -->|Sim| L[Atualizar estado em memória]
    L --> M[Recalcular indicadores]
    M --> N[Atualizar interface]
    N --> O[Apresentar confirmação]
```

Nenhuma operação deverá ser apresentada como concluída antes da confirmação do salvamento.

### 13.1. Coordenação entre abas (T11-02)

`storage.js` solicita um Web Lock exclusivo chamado `economizaai_data` para cada carga e gravação. Todas as instâncias atualizadas na mesma origem e partição de armazenamento usam esse nome. A espera é assíncrona. Dentro do bloqueio, leitura, validação e eventual escrita no LocalStorage são síncronas. O navegador libera o bloqueio ao término da função, inclusive em caso de erro.

1. `app.js` aguarda `carregarDados()`. A leitura ocorre dentro do bloqueio, assim como a inicialização de chave ausente ou a complementação de um catálogo parcial válido. A próxima instância lê o resultado confirmado.
2. O domínio prepara um novo documento sem modificar a base. O controlador desabilita temporariamente os controles do diálogo e aguarda `aplicacao.salvar(proximo)`. Durante a espera impede reenvio e cancelamento.
3. `salvarDados(dados, armazenamento, base)` relê e valida o documento dentro do mesmo bloqueio. O segundo argumento permite injetar armazenamento em memória nos testes. A base é o último estado confirmado da aba. Uma base nula só permite criar uma chave ausente.
4. A comparação usa a serialização JSON dos dois estados completos após leitura. Alterações externas, inclusive remoção da chave, impedem a gravação e retornam `{ ok: false, conflito: true, erro }`. Documentos inválidos são preservados. Nenhum contador, campo extra ou segunda chave é necessário no esquema v1.
5. Se a base ainda corresponder, a persistência valida o novo documento e grava uma vez. As duas funções retornam promessas. Somente o sucesso confirma o estado em memória, o dashboard e a atualização do histórico com os filtros aplicados. Em caso de erro, os controles voltam a ficar disponíveis.

O conflito mantém o diálogo e o preenchimento em memória. O usuário deve anotar as alterações, recarregar a página, conferir o estado atual e decidir se ainda cabe repetir a operação. A recarga descarta o rascunho. Não há mesclagem, nova tentativa automática ou sincronização em tempo real. Uma mudança independente também pode exigir recarga, inclusive se apenas a ordem das propriedades JSON mudar.

O fluxo requer Web Locks em contexto seguro, como HTTPS ou servidor local em loopback. Se a API estiver ausente ou a solicitação falhar, a operação retorna erro sem escrita desprotegida. Na falha inicial, a navegação continua disponível e as operações financeiras ficam indisponíveis. Abas de versões antigas e programas que escrevam diretamente na chave não participam da coordenação. Ao atualizar a aplicação, recarregar todas as abas antes de retomar o uso.

## 14. Comunicação entre módulos

Os módulos deverão comunicar-se por meio de funções com parâmetros e retornos explícitos.

Exemplos conceituais de responsabilidades:

| Função | Responsabilidade |
|---|---|
| validarTransacao() | Verificar os dados de uma transação. |
| calcularSaldoGlobal() e calcularSaldoAcumulado() | Calcular os saldos da RN06. |
| filtrarTransacoes(transacoes, filtros) | Combinar dataInicial e dataFinal inclusivas e categoriaId. Campos omitidos ou vazios não restringem a consulta. Retorna `{ ok: true, dados }` com a lista ordenada ou `{ ok: false, campo, erro }` para período inválido. |
| ordenarTransacoes(transacoes) | Ordenar uma cópia por data decrescente. Nos empates, priorizar o último cadastro pela ordem inversa da coleção, preservada na edição. |
| calcularProgressoMeta() | Calcular o progresso de uma meta. |
| calcularConsumoOrcamento() | Calcular despesas e limites. |
| obterSituacaoConta() | Determinar a situação de uma conta. |
| carregarDados() | Recuperar dados persistidos. |
| salvarDados() | Persistir o estado validado. |

Os nomes representam referências iniciais e poderão ser ajustados durante a implementação.

As funções de cálculo deverão, sempre que possível:

- Receber os dados necessários por parâmetros.
- Retornar resultados previsíveis.
- Não modificar o DOM.
- Não acessar diretamente o armazenamento.
- Não alterar dados recebidos sem necessidade explícita.

### 14.1. Indicadores financeiros (T08)

O módulo `js/modules/dashboard.js` recebe apenas a lista `estado.transacoes`. As funções são puras. Após cada operação bem-sucedida, o chamador pode recalcular os indicadores com a lista atualizada. Não há cache, acesso ao DOM ou gravação de indicadores.

| Função | Valor em dados no sucesso |
|---|---|
| calcularSaldoGlobal(transacoes) | saldoGlobalCentavos, diferença entre todas as receitas e despesas |
| calcularSaldoAcumulado(transacoes, mes, ano) | saldoAcumuladoCentavos, diferença até o fechamento inclusive |
| calcularReceitasMensais(transacoes, mes, ano) | receitasMensaisCentavos, soma das entradas do mês |
| calcularDespesasMensais(transacoes, mes, ano) | despesasMensaisCentavos, soma positiva das saídas do mês |
| calcularResultadoMensal(transacoes, mes, ano) | resultadoMensalCentavos, entradas menos saídas do mês |
| obterResumoFinanceiro(transacoes, mes, ano) | Objeto com os cinco campos acima em uma passagem pela lista |

O retorno é `{ ok: true, dados }` ou `{ ok: false, erro }`. Cada função individual entrega um Number inteiro seguro em centavos. O resumo falha por inteiro quando algum dos cinco valores não cabe no intervalo seguro. Uma consulta individual valida apenas o limite do indicador solicitado, permitindo compensações exatas. A soma usa BigInt temporário e a conversão para Number ocorre após comparar o valor final com ±9.007.199.254.740.991. O formato persistido permanece inalterado.

Mês e ano são inteiros de 1 a 12 e de 1 a 9999, respectivamente. Todas as transações devem ter tipo receita ou despesa, centavos inteiros seguros positivos e data de calendário válida em YYYY-MM-DD com ano positivo. A validação desses campos abrange inclusive registros fora do período. Após validar a data, a comparação de YYYY-MM com o período preenchido com zeros inclui o mês inteiro, sem depender do relógio ou fuso local. A restrição de datas futuras na entrada continua a cargo do cadastro e da edição.

## 15. Interface de persistência

O módulo de persistência deverá disponibilizar operações consistentes para os demais componentes.

| Operação | Responsabilidade |
|---|---|
| carregarDados | Recuperar e validar o estado persistido. |
| salvarDados | Validar e salvar um novo estado. |
| criarEstadoInicial | Preparar categorias e configurações iniciais. |
| exportarBackup | Serializar os dados para exportação. |
| validarBackup | Verificar a compatibilidade e integridade do backup. |
| restaurarDados | Substituir o estado após validação e confirmação. |

A interface deverá ocultar detalhes de implementação do LocalStorage.

A futura substituição do armazenamento por uma API deverá preservar, sempre que possível, as responsabilidades dos módulos de negócio.

A migração para uma API poderá exigir operações assíncronas e mudanças na coordenação do estado.

## 16. Tratamento de erros

A aplicação deverá tratar erros de maneira centralizada quando apropriado.

### 16.1. Erros de validação

Exemplos:

- Campos obrigatórios vazios.
- Valores monetários inválidos.
- Datas inválidas.
- Categorias incompatíveis.
- Orçamentos duplicados.

Comportamento esperado:

- Impedir a operação.
- Preservar os dados existentes.
- Informar o motivo do erro.
- Permitir a correção dos campos.

### 16.2. Erros de persistência

Exemplos:

- LocalStorage indisponível.
- Limite de armazenamento atingido.
- Dados corrompidos.
- Falha de serialização.

Comportamento esperado:

- Não confirmar a operação.
- Preservar o último estado válido, quando possível.
- Informar a falha ao usuário.
- Evitar restauração automática destrutiva.

### 16.3. Erros inesperados

Erros inesperados deverão ser tratados sem expor informações técnicas desnecessárias ao usuário.

Durante o desenvolvimento, informações úteis para diagnóstico poderão ser registradas no console.

Não registrar informações financeiras sensíveis, credenciais ou documentos completos de backup no console.

## 17. Segurança e privacidade

A arquitetura deverá considerar as seguintes diretrizes:

- Validar entradas antes do processamento.
- Validar dados recuperados do armazenamento.
- Validar arquivos importados.
- Evitar a execução de conteúdo não confiável.
- Priorizar `textContent` para exibir textos fornecidos pelo usuário.
- Evitar `eval()` e mecanismos equivalentes.
- Não armazenar credenciais.
- Não incluir segredos no código-fonte.
- Não transmitir dados financeiros a serviços externos.
- Utilizar dados fictícios em testes e demonstrações.
- Não apresentar o perfil local como autenticação real.
- Tratar o conteúdo do LocalStorage como potencialmente modificável.

A validação no front-end não deverá ser considerada uma barreira de segurança suficiente para futuras versões com back-end.

Na evolução Full-Stack, as regras relevantes deverão ser validadas também no servidor.

## 18. Desempenho

A aplicação deverá priorizar soluções adequadas ao volume de dados esperado para uso pessoal.

Diretrizes:

- Evitar renderizações completas desnecessárias.
- Evitar registrar eventos duplicados.
- Reutilizar elementos e funções quando apropriado.
- Evitar leituras repetidas do LocalStorage.
- Recalcular indicadores somente quando necessário.
- Evitar bibliotecas externas excessivamente grandes.
- Utilizar imagens otimizadas.
- Manter a interface responsiva durante operações comuns.

O LocalStorage possui capacidade limitada e operações síncronas.

Caso o volume de dados cresça significativamente, a estratégia de persistência deverá ser reavaliada.

## 19. Responsividade e acessibilidade

A arquitetura visual deverá permitir adaptação a:

- Computadores.
- Notebooks.
- Tablets.
- Smartphones.

A interface deverá utilizar:

- HTML semântico.
- CSS Grid.
- Flexbox.
- Media queries.
- Componentes reutilizáveis.
- Navegação por teclado.
- Indicadores de foco.
- Labels associados aos campos.
- Mensagens compreensíveis.

O Design System deverá ser detalhado em `docs/design-system.md`.

## 20. Estratégia de testes

A arquitetura deverá facilitar testes independentes dos módulos de negócio.

### 20.1. Testes unitários

Validar funções isoladas, como:

- Cálculo de saldo.
- Validação monetária.
- Filtragem de transações.
- Cálculo de metas.
- Cálculo de orçamentos.
- Determinação de vencimentos.

### 20.2. Testes de integração

Validar a comunicação entre módulos:

- Cadastro e persistência de transações.
- Registro de pagamento e geração de despesa.
- Cancelamento de pagamento.
- Atualização de indicadores.
- Importação de backup.
- Restauração do sistema.

### 20.3. Testes de interface

Validar:

- Formulários.
- Navegação.
- Mensagens de erro.
- Estados vazios.
- Responsividade.
- Acessibilidade.
- Interações do usuário.

A estratégia detalhada será estabelecida em `docs/test-plan.md`.

Frameworks de testes somente deverão ser introduzidos mediante justificativa e autorização.

## 21. Ambiente de desenvolvimento

Ferramentas previstas:

| Ferramenta | Finalidade |
|---|---|
| Visual Studio Code | Desenvolvimento e revisão de código. |
| Git | Controle de versão. |
| GitHub | Hospedagem e gerenciamento do repositório. |
| Codex | Implementação e revisão assistida por IA. |
| ChatGPT | Planejamento, documentação e suporte técnico. |
| Figma | Prototipação e identidade visual. |
| Chrome DevTools | Inspeção, depuração e testes. |
| Servidor HTTP local | Execução da aplicação durante o desenvolvimento. |

A escolha de extensões e ferramentas auxiliares deverá considerar simplicidade e compatibilidade com a stack autorizada.

## 22. Estratégia de publicação

A primeira versão deverá ser compatível com o GitHub Pages.

```mermaid
flowchart LR
    A[Ambiente local] --> B[Git]
    B --> C[GitHub]
    C --> D[GitHub Pages]
    D --> E[Navegador do usuário]
```

Diretrizes:

- Utilizar caminhos relativos para recursos locais.
- Evitar dependência de rotas configuradas no servidor.
- Não exigir processos de compilação na versão inicial.
- Não publicar arquivos contendo segredos.
- Validar a aplicação no endereço publicado.
- Utilizar HTTPS quando disponibilizado pela hospedagem.

Os dados financeiros permanecerão no navegador de cada usuário.

### Preparação da v0.1.0

A origem proposta para o GitHub Pages é a raiz da branch `main`, com endereço esperado `https://christiancode26.github.io/EconomizaAi/`. Configuração e publicação pendentes. O HTML referencia folhas de estilo, módulo de entrada, monograma e favicon por caminhos relativos. Os imports dos ES Modules são relativos aos módulos de origem. A navegação por hash mantém o caminho do subdiretório e dispensa reescrita de URLs no servidor.

A seção 18.11 do [plano de testes](test-plan.md) registra a simulação local. Após a publicação, conferir no endereço HTTPS a carga de recursos, as rotas e o acesso a Web Locks. LocalStorage é separado por origem (protocolo, host e porta) e perfil. O ambiente local e o site publicado não compartilham lançamentos. Subdiretórios no mesmo domínio e origem, por sua vez, podem compartilhar a chave de armazenamento.

O GitHub Pages disponibilizará os arquivos estáticos da aplicação, não os dados financeiros armazenados localmente.

## 23. Evolução arquitetural

### 23.1. V1.0 — Front-end modular

```mermaid
flowchart LR
    U[Usuário] --> F[HTML CSS JavaScript]
    F <--> L[(LocalStorage)]
```

Tecnologias:

- HTML5.
- CSS3.
- JavaScript.
- LocalStorage.

Objetivo: entregar o sistema financeiro funcional utilizando uma arquitetura simples.

### 23.2. V2.0 — Introdução ao Full-Stack

```mermaid
flowchart LR
    U[Usuário] --> F[Front-end]
    F <-->|HTTP JSON| A[API REST Node.js]
    A <--> D[(PostgreSQL)]
```

Possíveis tecnologias:

- Node.js.
- API REST.
- PostgreSQL.

Possíveis evoluções:

- Persistência remota.
- Autenticação.
- Gerenciamento de usuários.
- Validação no servidor.
- Controle de acesso.
- Migração dos dados locais.

A implementação deverá ser precedida por revisão de segurança, requisitos e modelagem.

### 23.3. V3.0 — Modernização do front-end

Possíveis tecnologias:

- React.
- TypeScript.

Objetivos:

- Componentização.
- Tipagem estática.
- Reutilização de interfaces.
- Melhoria da manutenção.
- Evolução do gerenciamento de estado.

### 23.4. V4.0 — Engenharia e automação

Possíveis tecnologias:

- Docker.
- GitHub Actions.
- Ferramentas de testes automatizados.

Objetivos:

- Padronização de ambientes.
- Integração contínua.
- Automação de testes.
- Automação de processos de publicação.

### 23.5. V5.0 — Computação em nuvem

Possível plataforma:

- AWS.

Objetivos:

- Hospedagem em nuvem.
- Gerenciamento de infraestrutura.
- Monitoramento.
- Segurança.
- Escalabilidade.
- Otimização de custos.

As versões futuras representam direcionamentos estratégicos e deverão ser reavaliadas antes de sua implementação.

## 24. Registro de decisões arquiteturais

| ID | Decisão | Justificativa |
|---|---|---|
| ADR001 | Utilizar JavaScript puro | Manter simplicidade e compatibilidade com o conhecimento atual. |
| ADR002 | Separar responsabilidades em camadas | Facilitar manutenção e evolução. |
| ADR003 | Utilizar LocalStorage | Permitir persistência sem infraestrutura externa. |
| ADR004 | Centralizar a persistência | Reduzir acoplamento ao armazenamento. |
| ADR005 | Armazenar valores em centavos | Garantir precisão em cálculos monetários. |
| ADR006 | Utilizar ES Modules | Organizar responsabilidades e dependências. |
| ADR007 | Utilizar SPA sem frameworks | Manter navegação integrada e evitar dependências adicionais. |
| ADR008 | Utilizar Hash Routing | Garantir compatibilidade com hospedagem estática. |
| ADR009 | Centralizar o estado | Evitar inconsistências entre módulos. |
| ADR010 | Calcular dados derivados dinamicamente | Evitar redundância e divergências financeiras. |
| ADR011 | Utilizar GitHub Pages inicialmente | Simplificar a publicação da primeira versão. |
| ADR012 | Desenvolver incrementalmente | Reduzir riscos e facilitar validação. |

As decisões poderão ser revisadas mediante justificativa técnica e aprovação do responsável pelo projeto.

## 25. Riscos e limitações arquiteturais

| Risco ou limitação | Estratégia de mitigação |
|---|---|
| Perda de dados locais | Backup JSON e comunicação das limitações. |
| Dados corrompidos | Validação antes do carregamento. |
| Inconsistência entre entidades | Validação centralizada e operações relacionadas. |
| Crescimento excessivo do app.js | Separação progressiva de responsabilidades. |
| Acoplamento entre módulos | Interfaces explícitas e dependências controladas. |
| Imprecisão monetária | Valores armazenados em centavos inteiros seguros. |
| Dependências desnecessárias | Aprovação prévia de novas bibliotecas. |
| Alterações indevidas por agentes de IA | AGENTS.md, documentação, revisão e testes. |
| Conflitos entre abas do navegador | Web Lock exclusivo e comparação com a base confirmada, conforme seção 13.1. Escritores externos ao protocolo continuam sendo um risco. |
| Limite de armazenamento | Tratamento de falhas e avaliação futura da persistência. |
| Exposição de dados sensíveis | Utilizar dados fictícios e não apresentar o armazenamento local como seguro. |

A primeira versão não oferecerá garantias completas de concorrência, disponibilidade ou segurança equivalentes às de um sistema financeiro de produção.

## 26. Matriz de rastreabilidade arquitetural

| Componente | Requisitos relacionados |
|---|---|
| Apresentação | RNF01, RNF02, RNF10 |
| Lógica de negócio | RNF03, RNF04, RNF13 |
| Persistência | RF08, RF20, RF21, RNF05, RNF12 |
| Tratamento de erros | RNF08 |
| Compatibilidade e publicação | RNF06 |
| Segurança e privacidade | RNF09 |
| Documentação | RNF07 |
| Versionamento | RNF11 |

Os requisitos funcionais deverão ser implementados pelos módulos definidos na especificação de requisitos.

## 27. Gerenciamento de mudanças arquiteturais

Alterações estruturais deverão considerar:

1. Problema identificado.
2. Justificativa técnica.
3. Alternativas disponíveis.
4. Impacto sobre os requisitos.
5. Impacto sobre as regras de negócio.
6. Impacto sobre a modelagem.
7. Impacto sobre os testes.
8. Impacto sobre a manutenção.
9. Aprovação do responsável pelo projeto.
10. Atualização da documentação.

Evitar alterações arquiteturais motivadas exclusivamente por preferências de ferramentas ou tendências tecnológicas.

## 28. Histórico de revisões

| Versão | Descrição |
|---|---|
| 1.0 | Definição inicial da arquitetura modular, navegação, gerenciamento de estado, persistência e estratégia de evolução. |

---

Este documento constitui a referência arquitetural do EconomizaAi V1.0.

Todas as implementações deverão respeitar a separação de responsabilidades, os requisitos, as regras de negócio e a modelagem de dados estabelecida.

Priorizar simplicidade, qualidade, produtividade e evolução sustentável.
