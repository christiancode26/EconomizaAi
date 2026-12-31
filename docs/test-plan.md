# Plano de Testes e Garantia de Qualidade — EconomizaAi

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | EconomizaAi |
| Documento | Plano de Testes e Garantia de Qualidade |
| Versão do documento | 1.0 |
| Versão-alvo do sistema | V1.0 |
| Responsável | Christian Rodrigues dos Santos |
| Status | Planejado — aguardando implementação e execução |

## 2. Introdução

Este documento estabelece a estratégia de testes do EconomizaAi, definindo os procedimentos, cenários e critérios necessários para verificar a qualidade, a consistência e o funcionamento da aplicação.

Os testes deverão ser realizados incrementalmente durante o desenvolvimento, evitando que erros sejam identificados somente na etapa de lançamento.

Este documento complementa:

- `AGENTS.md`
- `docs/requirements.md`
- `docs/business-rules.md`
- `docs/data-model.md`
- `docs/architecture.md`
- `docs/design-system.md`
- `docs/roadmap.md`

## 3. Objetivos

- Verificar o atendimento dos requisitos funcionais.
- Verificar os requisitos não funcionais.
- Garantir o cumprimento das regras de negócio.
- Validar cálculos financeiros.
- Preservar a integridade dos dados.
- Identificar falhas de implementação.
- Verificar a integração entre módulos.
- Evitar regressões.
- Avaliar responsividade e acessibilidade.
- Garantir que alterações realizadas por agentes de IA sejam revisadas e testadas.
- Estabelecer critérios objetivos para aprovação das entregas.

## 4. Escopo dos testes

Os testes deverão contemplar:

- Dashboard financeiro.
- Cadastro de receitas e despesas.
- Edição e exclusão de transações.
- Gerenciamento de categorias.
- Histórico financeiro.
- Pesquisa e filtros.
- Gráficos.
- Metas financeiras.
- Orçamentos.
- Contas a pagar.
- Notificações.
- Relatórios.
- Backup.
- Restauração.
- Personalização.
- Persistência.
- Responsividade.
- Acessibilidade.
- Segurança e privacidade.

Não fazem parte do escopo de testes da V1.0:

- Autenticação real.
- Integração bancária.
- APIs externas.
- Banco de dados remoto.
- Múltiplos usuários.
- Sincronização entre dispositivos.
- Infraestrutura em nuvem.

## 5. Tipos de testes

### 5.1. Testes unitários

Validam funções isoladas da aplicação.

Principais funcionalidades:

- Validação monetária.
- Validação de datas.
- Validação de entidades.
- Cálculo de receitas.
- Cálculo de despesas.
- Cálculo de saldo.
- Filtragem de dados.
- Cálculo de progresso de metas.
- Cálculo de consumo de orçamentos.
- Determinação da situação de contas.

Sempre que possível, utilizar funções independentes do DOM e do LocalStorage.

### 5.2. Testes de integração

Validam a comunicação entre diferentes módulos.

Principais cenários:

- Cadastro de transação e persistência.
- Edição de transação e atualização do dashboard.
- Exclusão de transação e recálculo do saldo.
- Registro de pagamento e geração de despesa.
- Cancelamento de pagamento.
- Atualização de orçamentos após alterações de transações.
- Importação de backup.
- Restauração do estado inicial.

### 5.3. Testes de interface

Validam a experiência e as interações do usuário.

Aspectos avaliados:

- Navegação.
- Formulários.
- Botões.
- Modais.
- Mensagens de erro.
- Confirmações.
- Estados vazios.
- Indicadores financeiros.
- Responsividade.
- Acessibilidade.
- Alternância de tema.

### 5.4. Testes de regressão

Deverão ser executados após alterações relevantes.

O objetivo é verificar se funcionalidades anteriormente aprovadas continuam operacionais.

Priorizar os fluxos diretamente afetados pela alteração e os principais fluxos financeiros da aplicação.

### 5.5. Testes exploratórios

Consistem na utilização da aplicação sem seguir exclusivamente cenários predeterminados.

O objetivo é identificar comportamentos inesperados, problemas de usabilidade e combinações de operações que não foram previstas inicialmente.

## 6. Ferramentas e ambiente de testes

| Ferramenta | Finalidade |
|---|---|
| JavaScript | Testes automatizados de funções e validações |
| Chrome DevTools | Inspeção, depuração e armazenamento |
| Lighthouse | Avaliação automatizada de aspectos da qualidade da interface |
| Codex | Apoio à criação, execução e revisão de testes |
| VS Code | Desenvolvimento e inspeção do código |
| GitHub Issues | Registro e acompanhamento de falhas |
| Servidor HTTP local | Execução da aplicação |

A primeira versão deverá evitar dependências de testes desnecessárias.

Os testes automatizados poderão inicialmente utilizar JavaScript puro e funções de asserção.

Estrutura sugerida:

```text
tests/
├── index.html
├── run-tests.js
├── transactions.test.js
├── categories.test.js
├── calculations.test.js
├── storage.test.js
├── goals.test.js
├── budgets.test.js
└── bills.test.js
```

Os arquivos deverão ser criados conforme a necessidade de cada entrega.

Frameworks como Jest, Vitest ou Playwright poderão ser avaliados posteriormente, mediante justificativa e autorização.

## 7. Dados de teste

Os testes deverão utilizar exclusivamente informações fictícias.

Exemplo de conjunto inicial:

| Descrição | Tipo | Valor |
|---|---|---:|
| Salário | Receita | R$ 3.000,00 |
| Freelance | Receita | R$ 500,00 |
| Supermercado | Despesa | R$ 450,00 |
| Internet | Despesa | R$ 100,00 |
| Transporte | Despesa | R$ 250,00 |

Resultados esperados:

| Indicador | Valor |
|---|---:|
| Total de receitas | R$ 3.500,00 |
| Total de despesas | R$ 800,00 |
| Saldo | R$ 2.700,00 |

As datas dos registros de teste deverão respeitar as regras de negócio.

Cenários envolvendo vencimentos deverão utilizar datas relativas a uma data de referência controlada, permitindo resultados previsíveis.

## 8. Isolamento dos testes

Os testes não deverão comprometer os dados utilizados normalmente pela aplicação.

Diretrizes:

- Utilizar conjuntos de dados independentes.
- Evitar alterar registros financeiros existentes.
- Utilizar armazenamento isolado ou simulado nos testes automatizados.
- Não executar restaurações destrutivas sobre dados de uso normal.
- Restaurar o ambiente de teste antes de cada cenário, quando necessário.
- Evitar dependência da ordem de execução dos testes.
- Permitir repetição dos testes com resultados consistentes.
- Não depender de dados pessoais ou financeiros reais.

## 9. Convenções de identificação

Cada caso de teste deverá possuir um identificador único.

Formato:

```text
CT001
CT002
CT003
```

Cada caso de teste deverá apresentar, quando aplicável:

- Identificador.
- Objetivo.
- Requisito relacionado.
- Regra de negócio relacionada.
- Pré-condições.
- Dados de entrada.
- Procedimento.
- Resultado esperado.
- Resultado obtido.
- Status.

### Classificação dos resultados

| Status | Significado |
|---|---|
| Pendente | Teste ainda não executado |
| Aprovado | Resultado corresponde ao esperado |
| Reprovado | Resultado diverge do esperado |
| Bloqueado | Não foi possível executar o teste |
| Não aplicável | Teste não corresponde à versão avaliada |

Todos os casos descritos neste documento possuem inicialmente o status Pendente.

## 10. Casos de teste — Requisitos funcionais

### 10.1. Núcleo financeiro

| ID | Requisito | Cenário | Resultado esperado |
|---|---|---|---|
| CT001 | RF01 | Cadastrar receita válida de R$ 1.000,00 | Receita registrada e saldo acrescido em R$ 1.000,00 |
| CT002 | RF02 | Cadastrar despesa válida de R$ 200,00 | Despesa registrada e saldo reduzido em R$ 200,00 |
| CT003 | RF03 | Alterar o valor de uma transação | Registro e indicadores atualizados |
| CT004 | RF04 | Confirmar exclusão de transação | Registro removido e saldo recalculado |
| CT005 | RF04 | Cancelar exclusão de transação | Nenhum dado alterado |
| CT006 | RF05 | Associar categoria compatível | Transação registrada corretamente |
| CT007 | RF05 | Associar categoria incompatível | Operação rejeitada |
| CT008 | RF06 | Calcular saldo com múltiplas receitas e despesas | Saldo global igual à diferença entre todas as receitas e despesas, independentemente do mês selecionado |
| CT009 | RF07 | Consultar histórico financeiro | Todas as transações registradas disponíveis |
| CT010 | RF08 | Cadastrar transação e recarregar página | Dados preservados |
| CT011 | RF09 | Filtrar transações por intervalo de datas | Somente registros do intervalo exibidos |
| CT012 | RF09 | Filtrar por categoria | Somente registros da categoria exibidos |
| CT013 | RF09 | Combinar filtros e posteriormente limpá-los | Filtros aplicados conjuntamente e removidos corretamente |

### 10.2. Planejamento financeiro e visualização

| ID | Requisito | Cenário | Resultado esperado |
|---|---|---|---|
| CT014 | RF10 | Visualizar gráfico financeiro | Valores correspondentes aos dados registrados |
| CT015 | RF10 | Alterar uma transação | Gráficos afetados atualizados |
| CT016 | RF11 | Cadastrar meta de R$ 5.000,00 | Meta registrada |
| CT017 | RF11 | Atualizar valor acumulado para R$ 2.000,00 | Progresso de 40% sem alterar saldo |
| CT018 | RF11 | Editar e excluir meta | Alterações persistidas após validação e confirmação |
| CT019 | RF12 | Cadastrar orçamento mensal geral | Limite registrado corretamente |
| CT020 | RF12 | Cadastrar orçamento por categoria | Consumo calculado para a categoria selecionada |
| CT021 | RF12 | Atingir ou ultrapassar limite | Aviso apresentado sem bloquear despesas |
| CT022 | RF13 | Exportar relatório PDF de um período | Documento legível com dados corretos |
| CT023 | RF14 | Exportar transações em CSV | Arquivo válido correspondente aos filtros aplicáveis |
| CT024 | RF15 | Alternar tema e recarregar página | Tema selecionado preservado |
| CT025 | RF16 | Consultar dashboard | Saldo acumulado até o fechamento do mês selecionado, receitas e despesas apenas desse mês, resultado mensal igual à diferença e transações recentes visíveis |
| CT026 | RF17 | Cadastrar categoria personalizada | Categoria disponível para seu tipo financeiro |
| CT027 | RF17 | Editar ou excluir categoria personalizada sem vínculos | Operação realizada corretamente |
| CT028 | RF18 | Pesquisar descrição com diferenças de maiúsculas e minúsculas | Resultados correspondentes |
| CT029 | RF19 | Filtrar receitas e despesas separadamente | Somente transações do tipo selecionado |

### 10.3. Backup, contas e configurações

| ID | Requisito | Cenário | Resultado esperado |
|---|---|---|---|
| CT030 | RF20 | Exportar backup JSON | Documento completo e válido |
| CT031 | RF20 | Importar backup válido após confirmação | Dados restaurados corretamente |
| CT032 | RF20 | Importar backup inválido | Operação rejeitada e dados existentes preservados |
| CT033 | RF21 | Restaurar estado inicial após confirmação | Coleções financeiras vazias e configurações iniciais restauradas |
| CT034 | RF21 | Cancelar restauração | Dados preservados |
| CT035 | RF22 | Cadastrar conta com vencimento futuro | Conta registrada sem alterar saldo |
| CT036 | RF23 | Editar conta pendente | Dados atualizados corretamente |
| CT037 | RF23 | Excluir conta pendente após confirmação | Conta removida |
| CT038 | RF24 | Registrar pagamento de conta | Uma despesa vinculada criada |
| CT039 | RF24 | Tentar pagar novamente a mesma conta | Pagamento duplicado impedido |
| CT040 | RF24 | Desfazer pagamento | Despesa removida e vínculo desfeito |
| CT041 | RF25 | Consultar conta com vencimento anterior à data atual | Situação vencida |
| CT042 | RF25 | Consultar conta com vencimento atual ou posterior e sem pagamento | Situação pendente |
| CT043 | RF25 | Consultar conta com pagamento válido | Situação paga |
| CT044 | RF26 | Consultar avisos de próximos vencimentos | Avisos correspondentes às contas aplicáveis |
| CT045 | RF26 | Consultar avisos de limites atingidos ou ultrapassados | Avisos consistentes com os orçamentos |
| CT046 | RF27 | Alterar nome do perfil e recarregar página | Nome atualizado e persistido |

## 11. Casos de teste — Regras de negócio

| ID | Regra | Cenário | Resultado esperado |
|---|---|---|---|
| CT047 | RN01 | Cadastrar múltiplas transações | Identificadores únicos |
| CT048 | RN02 | Informar descrição vazia ou somente espaços | Operação rejeitada |
| CT049 | RN03 | Informar valor zero ou negativo | Operação rejeitada |
| CT050 | RN04 | Informar tipo financeiro inválido | Operação rejeitada |
| CT051 | RN09 | Cadastrar despesa superior ao saldo | Operação permitida e saldo negativo |
| CT052 | RN10 | Cadastrar transação com data futura | Operação rejeitada |
| CT053 | RN10 | Informar data inexistente | Operação rejeitada |
| CT054 | RN11 | Somar R$ 0,10 e R$ 0,20 em centavos | Resultado correspondente a R$ 0,30 |
| CT055 | RN11 | Informar valor com mais de duas casas decimais | Operação rejeitada |
| CT056 | RN11 | Informar valor acima do limite de inteiro seguro | Operação rejeitada |
| CT057 | RN12 | Inicializar aplicação | Categorias predefinidas disponíveis |
| CT058 | RN13 | Cadastrar categoria com nome vazio | Operação rejeitada |
| CT059 | RN14 | Cadastrar categoria duplicada do mesmo tipo | Operação rejeitada |
| CT060 | RN14 | Cadastrar categorias com mesmo nome e tipos diferentes | Operação permitida |
| CT061 | RN15 | Excluir categoria vinculada | Operação impedida |
| CT062 | RN15 | Editar ou excluir categoria predefinida | Operação impedida |
| CT063 | RN16 | Criar meta com valor-alvo igual a zero | Operação rejeitada |
| CT064 | RN18 | Informar valor acumulado negativo | Operação rejeitada |
| CT065 | RN19 | Alcançar ou superar o valor-alvo de uma meta | Meta identificada como atingida |
| CT066 | RN20 | Alterar progresso de meta | Saldo permanece inalterado |
| CT067 | RN21 | Cadastrar orçamento com valor inválido | Operação rejeitada |
| CT068 | RN23 | Criar orçamento para categoria de receita | Operação rejeitada |
| CT069 | RN24 | Criar dois orçamentos gerais para o mesmo mês e ano | Duplicidade impedida |
| CT070 | RN24 | Criar dois orçamentos da mesma categoria no mesmo período | Duplicidade impedida |
| CT071 | RN25 | Calcular consumo considerando conta ainda pendente | Conta pendente não contabilizada |
| CT072 | RN26 | Cadastrar despesa após ultrapassar limite | Operação permitida |
| CT073 | RN27 | Exportar relatório com filtros ativos | Dados e totais correspondentes aos filtros |
| CT074 | RN28 | Importar backup com versão incompatível | Operação rejeitada |
| CT075 | RN28 | Importar backup com referências inexistentes | Operação rejeitada |
| CT076 | RN30 | Simular falha de persistência | Operação não confirmada e estado anterior preservado |
| CT077 | RN31 | Cadastrar conta sem categoria válida | Operação rejeitada |
| CT078 | RN32 | Cadastrar conta com vencimento passado ou futuro | Operação permitida |
| CT079 | RN33 | Cadastrar conta pendente | Saldo permanece inalterado |
| CT080 | RN34 | Registrar pagamento de uma conta | Despesa com dados correspondentes à conta |
| CT081 | RN35 | Vincular mesma transação a múltiplas contas | Operação rejeitada |
| CT082 | RN36 | Consultar conta com vencimento na data atual | Conta não considerada vencida |
| CT083 | RN37 | Consultar conta com vencimento em exatamente sete dias | Aviso apresentado |
| CT084 | RN37 | Consultar conta com vencimento em oito dias | Aviso preventivo de vencimento não apresentado |
| CT085 | RN38 | Consultar notificações de conta paga | Nenhum aviso de vencimento para a conta |
| CT086 | RN39 | Alterar nome do perfil para valor vazio | Operação rejeitada |
| CT087 | RN40 | Editar diretamente uma conta paga | Operação impedida |
| CT088 | RN40 | Excluir diretamente transação vinculada a pagamento | Operação impedida |
| CT089 | RN40 | Simular falha ao salvar pagamento ou cancelamento | Nenhuma alteração parcial confirmada |

As demais regras de negócio também deverão ser verificadas pelos casos funcionais correspondentes.

## 12. Casos de teste — Requisitos não funcionais

| ID | Requisito | Procedimento | Resultado esperado |
|---|---|---|---|
| CT090 | RNF01 | Testar diferentes larguras de tela | Interface adaptada sem cortes indevidos |
| CT091 | RNF02 | Navegar utilizando apenas teclado | Funcionalidades acessíveis |
| CT092 | RNF02 | Verificar contraste e indicadores de foco | Elementos legíveis e foco identificável |
| CT093 | RNF03 | Informar dados inválidos em formulários | Dados rejeitados |
| CT094 | RNF04 | Revisar organização dos módulos | Responsabilidades adequadamente separadas |
| CT095 | RNF05 | Fechar e reabrir navegador | Dados recuperados quando armazenamento preservado |
| CT096 | RNF06 | Executar fluxos em navegadores modernos | Funcionamento consistente |
| CT097 | RNF07 | Revisar arquivos de documentação | Documentação disponível e consistente |
| CT098 | RNF08 | Simular erros de armazenamento | Mensagens compreensíveis sem perda indevida de dados |
| CT099 | RNF09 | Revisar dados de teste e código-fonte | Ausência de dados sensíveis e credenciais |
| CT100 | RNF10 | Verificar moeda, idioma e apresentação de datas | Formatação adequada ao português brasileiro |
| CT101 | RNF11 | Revisar histórico Git | Alterações documentadas e versionadas |
| CT102 | RNF12 | Revisar acesso ao LocalStorage | Acesso centralizado na camada de persistência |
| CT103 | RNF13 | Testar operações envolvendo centavos | Resultados monetários precisos |

## 13. Testes adicionais de integridade e segurança

| ID | Cenário | Resultado esperado |
|---|---|---|
| CT104 | Informar texto contendo marcação HTML em uma descrição | Conteúdo exibido como texto, sem execução |
| CT105 | Importar JSON com campos obrigatórios ausentes | Importação rejeitada |
| CT106 | Importar JSON com identificadores duplicados | Importação rejeitada |
| CT107 | Carregar dados locais corrompidos | Erro informado e conteúdo preservado |
| CT108 | Executar operações que excedam a representação monetária segura | Operação rejeitada sem cálculo incorreto |
| CT109 | Editar categoria de forma incompatível com registros relacionados | Operação rejeitada |
| CT110 | Importar pagamento cujo valor ou categoria diverge da conta | Importação rejeitada |
| CT111 | Cancelar operação de importação | Dados existentes preservados |
| CT112 | Navegar diretamente para uma rota desconhecida | Redirecionamento para o dashboard |
| CT113 | Utilizar voltar e avançar do navegador | Navegação consistente |
| CT114 | Verificar valores financeiros grandes na interface | Valores legíveis sem cortes indevidos |
| CT115 | Exportar CSV com aspas, separadores e quebras de linha nas descrições | Arquivo corretamente escapado |
| CT116 | Exportar descrição iniciada por caracteres interpretáveis como fórmula | Conteúdo tratado como texto, sem execução de fórmulas em planilhas |

## 14. Testes de cálculos financeiros

### 14.1. Saldo positivo

Receitas: R$ 3.500,00.

Despesas: R$ 800,00.

Resultado esperado: R$ 2.700,00.

### 14.2. Saldo negativo

Receitas: R$ 500,00.

Despesas: R$ 800,00.

Resultado esperado: -R$ 300,00.

### 14.3. Precisão monetária

Entradas:

- 10 centavos.
- 20 centavos.
- 105 centavos.

Resultado esperado:

135 centavos, correspondentes a R$ 1,35.

### 14.4. Resultado mensal

| Mês | Receitas | Despesas | Resultado |
|---|---:|---:|---:|
| Outubro | R$ 3.000,00 | R$ 2.000,00 | R$ 1.000,00 |
| Novembro | R$ 2.500,00 | R$ 1.500,00 | R$ 1.000,00 |

Saldo acumulado até novembro: R$ 2.000,00.

Resultado de novembro: R$ 1.000,00.

### 14.5. Progresso de meta

Valor-alvo: R$ 5.000,00.

Valor acumulado: R$ 2.000,00.

Resultado esperado: 40%.

### 14.6. Consumo de orçamento

Limite: R$ 800,00.

Despesas: R$ 900,00.

Resultado esperado:

- Consumo de 112,5%.
- Limite restante de -R$ 100,00.
- Aviso de limite ultrapassado.
- Novas despesas permitidas.

### 14.7. CT117 — Saldo acumulado em meses anteriores (RF06, RF16, RN06)

Em um estado isolado, cadastrar somente as seguintes transações fictícias.

| Data | Tipo | Valor |
|---|---|---:|
| 30/11/2024 | Receita | R$ 1.000,00 |
| 01/12/2024 | Receita | R$ 500,00 |
| 31/12/2024 | Despesa | R$ 200,00 |
| 01/01/2025 | Receita | R$ 900,00 |
| 02/01/2025 | Despesa | R$ 100,00 |

No dashboard, selecionar os períodos na ordem abaixo e conferir os indicadores.

| Período | Saldo acumulado | Receitas mensais | Despesas mensais | Resultado mensal |
|---|---:|---:|---:|---:|
| Janeiro de 2025 | R$ 2.100,00 | R$ 900,00 | R$ 100,00 | R$ 800,00 |
| Dezembro de 2024 | R$ 1.300,00 | R$ 500,00 | R$ 200,00 | R$ 300,00 |
| Novembro de 2024 | R$ 1.000,00 | R$ 1.000,00 | R$ 0,00 | R$ 1.000,00 |

O saldo global deve permanecer em R$ 2.100,00 nas três seleções. Dezembro inclui o saldo de novembro e a despesa de 31/12, mas exclui os dois lançamentos de janeiro.

## 15. Testes de responsividade

Testar as seguintes larguras de referência:

| Largura | Dispositivo representativo |
|---|---|
| 320px | Smartphone pequeno |
| 375px | Smartphone |
| 430px | Smartphone grande |
| 768px | Tablet |
| 1024px | Tablet em paisagem ou notebook pequeno |
| 1366px | Notebook |
| 1920px | Desktop |

Verificar:

- Ausência de rolagem horizontal indevida.
- Adaptação dos cards.
- Funcionamento do menu lateral.
- Adaptação dos formulários.
- Legibilidade dos indicadores.
- Comportamento dos gráficos.
- Acessibilidade dos botões.
- Dimensões e comportamento dos modais.
- Consistência nos temas claro e escuro.

## 16. Testes de acessibilidade

A avaliação deverá buscar conformidade com os critérios aplicáveis da WCAG 2.2 nível AA.

Verificar:

- Navegação por teclado.
- Ordem de foco.
- Indicadores de foco visíveis.
- Contraste de texto.
- Contraste de componentes interativos.
- Labels associados aos campos.
- Hierarquia de títulos.
- Nomes acessíveis dos botões.
- Fechamento e navegação em modais.
- Comunicação de mensagens de erro.
- Informações que não dependam exclusivamente de cores.
- Alternativas textuais para gráficos.
- Ampliação do conteúdo.
- Preferências de redução de movimento.

Ferramentas automatizadas poderão auxiliar na avaliação, mas não substituirão os testes manuais.

A aprovação em uma ferramenta automatizada não deverá ser apresentada como comprovação completa de conformidade com a WCAG.

## 17. Testes de compatibilidade

Navegadores previstos:

- Google Chrome.
- Microsoft Edge.
- Mozilla Firefox.
- Safari, quando disponível.

Fluxos prioritários:

- Inicialização da aplicação.
- Navegação.
- Cadastro de transações.
- Cálculos financeiros.
- Persistência.
- Formulários.
- Temas.
- Exportação e importação.

O ambiente, o navegador e a versão utilizada deverão ser registrados.

Caso algum navegador não esteja disponível para teste, essa limitação deverá ser informada.

## 18. Testes automatizados

Os testes automatizados deverão priorizar funções de negócio e operações de persistência.

Exemplo conceitual:

```javascript
function assertEqual(resultado, esperado, descricao) {
    if (resultado !== esperado) {
        throw new Error(
            `${descricao}: esperado ${esperado}, obtido ${resultado}`
        );
    }
}
```

Diretrizes:

- Cada teste deverá avaliar um comportamento identificável.
- Utilizar resultados esperados independentes da implementação.
- Testar entradas válidas e inválidas.
- Testar casos extremos.
- Evitar dependência de dados existentes no navegador.
- Permitir repetição dos testes.
- Informar claramente falhas.
- Não alterar uma asserção apenas para obter aprovação.
- Não ocultar testes reprovados.
- Evitar dependências desnecessárias.

A criação de testes automatizados deverá acompanhar o desenvolvimento das funcionalidades.

### 18.1. Persistência local (T04)

1. Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1` ou use o servidor HTTP local disponível.
2. Abra [a suíte de persistência](http://127.0.0.1:8000/tests/storage.html). A execução é automática. Confira o resumo e cada resultado. Recarregue para repetir.
3. Encerre o servidor com Ctrl+C.

A suíte usa armazenamento simulado e dados fictícios. Para verificar a integração real, abra a aplicação em um perfil temporário isolado, confira a chave `economizaai_data` nas ferramentas do navegador e recarregue a página. Para o CT095, feche e reabra o navegador com o mesmo perfil, endereço e porta. O CT010 é verificado na seção 18.3.

### 18.2. Categorias predefinidas (T05)

1. Inicie o servidor HTTP na raiz do repositório conforme a seção 18.1.
2. Abra [a suíte de categorias](http://127.0.0.1:8000/tests/categories.html) (`tests/categories.html`). Os testes são executados automaticamente com dados fictícios e armazenamento simulado. Confira o resumo e os resultados individuais. Recarregue a página para repetir.
3. Abra [a suíte de persistência](http://127.0.0.1:8000/tests/storage.html) para verificar regressões. Ao terminar, encerre o servidor com Ctrl+C.

Os 18 cenários de [`tests/categories.test.js`](../tests/categories.test.js) estão agrupados abaixo na ordem de execução.

| Cenários | Cobertura |
|---|---|
| 1–2 | Correspondência exata das 5 receitas e 9 despesas com o catálogo oficial e independência dos objetos entre estados. |
| 3 | CT057 — Primeiro acesso e recargas sem duplicação ou nova gravação. |
| 4–6 | Inicialização sobre o estado da T04, complementação de catálogo parcial com preservação de vínculos e aceitação de nomes iguais em tipos diferentes. |
| 7–12 | Rejeição de ID duplicado, uso de ID reservado por categoria personalizada, alterações de nome, cor ou tipo oficial e categoria predefinida desconhecida. |
| 13–15 | Rejeição de nome vazio, nome reservado mesmo na ausência da categoria oficial e nomes personalizados duplicados no mesmo tipo, ignorando espaços externos e diferenças de maiúsculas e minúsculas. |
| 16–18 | Preservação do estado após falha de escrita, bloqueio da remoção de categoria oficial por gravação direta e preservação de JSON corrompido ou versão incompatível. |

**Rastreabilidade do CT057 (RN12).** O cenário 3 verifica que as 14 categorias oficiais estão disponíveis no primeiro carregamento e nas três recargas seguintes, com uma única gravação no total. A cobertura se limita à inicialização das categorias predefinidas. O cadastro de categorias personalizadas e a associação durante o cadastro de transações permanecem pendentes.

#### Resultados registrados na execução da T05

| Suíte | Resultado |
|---|---|
| Categorias predefinidas | 18 de 18 aprovados, incluindo o CT057 |
| Regressão da persistência | 29 de 29 aprovados |

### 18.3. Cadastro de transações (T06)

1. Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1`.
2. Abra [a suíte de transações](http://127.0.0.1:8000/tests/transactions.html). Confira o resumo e os casos individuais. Recarregue para repetir com armazenamento simulado. Execute também as suítes das seções 18.1 e 18.2.
3. Em perfil temporário isolado, abra [Transações](http://127.0.0.1:8000/#/transactions). Cadastre uma despesa antes de qualquer receita, recarregue e confira a lista. Adicione uma receita. Verifique as categorias ao trocar o tipo, os erros por campo, Tab, Escape, cancelamento e retorno do foco. Encerre o servidor com Ctrl+C.

| Referência | Cobertura |
|---|---|
| RF01, RF02, RN09 · CT001, CT002, CT051 | Parcial. Cadastro de receita de R$ 1.000,00 e despesa de R$ 200,00 sem saldo prévio. Cálculos e histórico completo pendentes. |
| RF05, RN05 · CT006, CT007 | Categorias compatíveis, incompatíveis e inexistentes. |
| RN01–RN04 · CT047–CT050 | IDs únicos com colisão e indisponibilidade de UUID, descrição aparada ou vazia, valor e tipo. |
| RN10 · CT052, CT053 | Hoje local, 29 de fevereiro válido no passado, data futura, inválida e malformada. |
| RN11, RNF13 · CT055, CT056 | Separadores, precisão, conversão e apresentação até o limite seguro, rejeição de excesso. |
| RF08, RN30 · CT010, CT076 | Releitura e falha de escrita com preservação do documento e do estado. |
| CT104 | Verificação na interface com descrição contendo marcação HTML exibida literalmente. |

**Execução em 29/12/2026** — Chrome headless no Windows. Transações 19/19, persistência 29/29 e categorias 18/18. O roteiro temporário de interface passou em 1366 × 720 e 360 × 720 (emulação). Verificou os dois tipos, categorias, feedback, confirmação de descarte recusada, teclado e foco, envio repetido, recarga real, demais rotas e CT104. A falha simulada de escrita manteve o formulário aberto e a lista intacta. JSON inválido bloqueou o cadastro após recarga. Nenhum erro no console da aplicação. Outros navegadores, aparelho físico e leitor de tela não foram avaliados.

### 18.4. Edição e exclusão de transações (T07)

1. Inicie o servidor conforme a seção 18.3. Abra [Transações](http://127.0.0.1:8000/tests/transactions.html) e confira os 35 resultados. A suíte usa dados fictícios e armazenamento simulado. Recarregue para repetir.
2. Execute também [Persistência](http://127.0.0.1:8000/tests/storage.html) e [Categorias](http://127.0.0.1:8000/tests/categories.html).
3. Para testar a interface, use um perfil temporário isolado. Em [Transações](http://127.0.0.1:8000/#/transactions), cadastre dois registros fictícios. Edite um deles, troque o tipo, selecione uma categoria compatível e salve. Recarregue e confira os valores e IDs. Cancele uma exclusão e depois confirme. Confira o registro restante e, após excluir o último, o estado vazio.
4. Use Tab, Enter e Escape. Confira o foco em Cancelar ao abrir a confirmação, o retorno à ação de origem ao cancelar e o foco em Nova transação ao excluir o último registro. Encerre o servidor com Ctrl+C.

| Referência | Cobertura e resultado |
|---|---|
| RF03, RF05, RN01–RN05, RN10, RN11 · CT003 | Parcial. Edição dos cinco campos, ID e quantidade preservados, troca de tipo nos dois sentidos, validações e precisão até o maior inteiro seguro. Indicadores e histórico completo pendentes. |
| RF04, RN08 · CT004 | Parcial. Confirmação explícita e remoção somente do ID escolhido. Recálculo de saldo pendente. |
| RF04, RN08 · CT005 | Aprovado. Cancelamento sem escrita nem alteração dos registros. |
| RF08, RN30 · CT076 | Aprovado para edição e exclusão. Falha de gravação preserva o estado anterior. Nova tentativa bem-sucedida e releitura verificadas. |
| RN40 · CT088 | Aprovado para a proteção da transação. Conta fictícia vinculada impede exclusão e edição direta. IDs inexistentes também são rejeitados. |

**Execução em 29/12/2026** — Chrome headless no Windows. Passaram os 16 casos novos e os 66 anteriores (35 de transações, 29 de persistência e 18 de categorias, total de 82). O roteiro temporário de interface passou nas larguras de 1366 e 360 px. Foram verificados preenchimento, troca de categoria, descarte e retorno ao cadastro, confirmação e cancelamento, falhas simuladas de escrita, mensagens, ações repetidas, recarga, estado vazio e navegação pelas rotas. Sem erros no console da aplicação. Em execução separada, Enter, Tab e Escape confirmaram a sequência de foco e o retorno após cancelar e excluir. A largura móvel foi simulada. Não foram avaliados aparelho físico, outros navegadores ou leitor de tela.

### 18.5. Cálculos financeiros (T08)

1. Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1`.
2. Abra [Cálculos financeiros](http://127.0.0.1:8000/tests/dashboard.html). Confira o resumo e os casos individuais. Recarregue para repetir. A suíte usa dados fictícios em memória e não grava no navegador.
3. Para regressão, abra [Persistência](http://127.0.0.1:8000/tests/storage.html), [Categorias](http://127.0.0.1:8000/tests/categories.html) e [Transações](http://127.0.0.1:8000/tests/transactions.html). Encerre com Ctrl+C.

| Referência | Verificação |
|---|---|
| RF06, RN06 · CT008 | Saldo global independente do período, resultados positivos, negativos e nulos, somente receitas ou despesas, lista vazia e fechamento sem movimento. |
| RF02, RN09 · CT051 | Cadastro de despesa sem saldo e recálculo negativo, ambos em memória. |
| RF01–RF04, RN07 · CT001–CT004 | Recálculo explícito com estados retornados pelo cadastro, edição e exclusão. Histórico e atualização visual pendentes. |
| RN11, RNF13 · CT054, CT103, CT108 | Somas exatas, extremos seguros, rejeição de excesso nos dois sentidos, compensação independente da ordem e preservação dos dados. |
| RF06, RF16, RN06 · CT117 | Os cinco lançamentos da seção 14.7 foram cadastrados isoladamente. Funções individuais e resumo conferidos na ordem documentada. Seleção visual pendente. |

Também foram testados anos extremos, fevereiro comum e bissexto, mudanças de mês e ano, datas inexistentes, tipos, listas, valores e períodos inválidos. Consulte o [contrato de cálculo](architecture.md#141-indicadores-financeiros-t08).

**Execução em 29/12/2026** — Chrome headless no Windows. Cálculos 26/26, persistência 29/29, categorias 18/18 e transações 35/35. Total de 108 aprovações, sem erros de console observados.

| CT117 · valores obtidos em R$ | Global | Acumulado | Receitas | Despesas | Resultado |
|---|---:|---:|---:|---:|---:|
| Janeiro/2025 | 2.100,00 | 2.100,00 | 900,00 | 100,00 | 800,00 |
| Dezembro/2024 | 2.100,00 | 1.300,00 | 500,00 | 200,00 | 300,00 |
| Novembro/2024 | 2.100,00 | 1.000,00 | 1.000,00 | 0,00 | 1.000,00 |

O CT117 passou na camada de cálculo. A seleção de período e a atualização automática dos indicadores no dashboard serão verificadas na T10. A execução não cobre outros navegadores.

### 18.6. Histórico financeiro e filtros (T09)

1. Na raiz do repositório, execute `python -m http.server 8000 --bind 127.0.0.1`.
2. Abra [Transações e histórico](http://127.0.0.1:8000/tests/transactions.html). A suíte executa 57 testes com dados fictícios. Recarregue para repetir. Confira também [Persistência](http://127.0.0.1:8000/tests/storage.html), [Categorias](http://127.0.0.1:8000/tests/categories.html) e [Cálculos](http://127.0.0.1:8000/tests/dashboard.html).
3. Em perfil temporário isolado, abra [Transações](http://127.0.0.1:8000/#/transactions). Cadastre lançamentos em datas fora de ordem, incluindo dois no mesmo dia e categorias diferentes. Confira os campos, a contagem e a ordem.
4. Aplique um intervalo e uma categoria. Inverta as datas e confirme que o erro mantém a última lista válida. Limpe os filtros. Consulte um período futuro sem registros e confira a orientação de limpeza.
5. Com uma categoria aplicada, cadastre registros dentro e fora da seleção. Altere a data para mover uma linha e depois troque a categoria para removê-la da consulta. Exclua um registro visível. Limpe os filtros e confira pelos IDs que o editado permanece e apenas o escolhido foi excluído. Recarregue para verificar que os filtros são temporários. Encerre com Ctrl+C.

| Referência | Cobertura |
|---|---|
| RF07 · CT009 | Histórico completo em ordem decrescente, cadastro mais recente primeiro em empates, identidade e coleção original preservadas. |
| RF09 · CT011 | Início ou fim isolado, intervalo inclusivo, dia único, consulta futura, datas inexistentes, incompletas ou invertidas. |
| RF09 · CT012 | Categoria pelo identificador. O nome não substitui o ID. |
| RF09 · CT013 | Combinação simultânea, consulta vazia, limpeza e recuperação de todos os registros ordenados. |
| RF01–RF04, RF07, RF09 | Cadastro, edição e exclusão sob filtros ativos, reordenação e preservação dos registros ocultos. A integração visual com indicadores continua pendente. |

**Execução em 29/12/2026** — Chrome headless no Windows. Passaram os 22 novos testes e os 108 anteriores. Transações 57/57, persistência 29/29, categorias 18/18 e cálculos 26/26. Total de 130/130.

O roteiro temporário de interface passou em 1366, 360 e 320 px. Verificou estados vazios, Tab e Enter para aplicar, erro de intervalo com retorno do foco, combinação e limpeza sem escritas, contagem, CRUD por ID, foco após reordenação, outras rotas e recarga. O maior valor seguro foi apresentado sem transbordamento horizontal. Nenhum erro observado no console. As larguras móveis foram emuladas. Aparelho físico, outros navegadores e leitor de tela não foram avaliados.

### 18.7. Integração do dashboard (T10)

1. Execute `python -m http.server 8000 --bind 127.0.0.1` na raiz do repositório e abra [Integração do dashboard](http://127.0.0.1:8000/tests/dashboard-ui.html). Aguarde o resumo dos dez testes. Recarregue para repetir.
2. A suíte usa o HTML da aplicação e os módulos reais em um quadro isolado. Antes de iniciar a aplicação, substitui o armazenamento do quadro por um objeto em memória. As falhas simuladas e os registros fictícios ficam restritos ao teste.
3. Execute as regressões de [persistência](http://127.0.0.1:8000/tests/storage.html), [categorias](http://127.0.0.1:8000/tests/categories.html), [transações](http://127.0.0.1:8000/tests/transactions.html) e [cálculos](http://127.0.0.1:8000/tests/dashboard.html).
4. Para repetir o CT117 com armazenamento real, use um perfil temporário vazio, abra [Visão geral](http://127.0.0.1:8000/#/dashboard) e cadastre pelo botão Nova transação apenas os cinco lançamentos da seção 14.7. Selecione janeiro de 2025, dezembro de 2024 e novembro de 2024, nessa ordem. Confira os cards, o banner e os recentes. Encerre o servidor com Ctrl+C.

| Rastreabilidade | Resultado verificado |
|---|---|
| RF01, RF02, RF07 · CT001, CT002 | Receita de R$ 1.000,00 e despesa de R$ 200,00 pelo dashboard. Saldos, histórico, confirmação e foco atualizados. |
| RF03, RF04, RN07 · CT003, CT004 | Edição de valor e exclusão confirmada atualizam histórico, documento e indicadores. |
| RF06, RF16, RN06 · CT008, CT025, CT117 | Período local inicial, três fechamentos, saldo global constante, até cinco recentes em ordem e independência dos filtros. |
| RF08, RN09 · CT051 | Despesa sem saldo, recarga e mês sem movimento mantêm o acumulado negativo. |
| RN30 · CT076 | Falha de escrita mantém os valores anteriores e o formulário aberto. Documento corrompido não é substituído e outras rotas continuam disponíveis. |
| RN11, RNF13 · CT114 | Maior valor seguro em 320, 640 e 1280 px. Um centavo adicional torna os totais afetados indisponíveis. |
| RNF01, RNF02, RNF03 | Responsividade, foco, navegação, ano inválido e recuperação do período. |

**Execução em 29/12/2026** — Chrome headless no Windows. Integração 10/10, persistência 29/29, categorias 18/18, transações 57/57 e cálculos 26/26. Total de 140/140. Nenhum erro de console observado.

O CT117 passou integralmente na interface, tanto no quadro de teste quanto na página principal com perfil temporário e armazenamento real. Valores observados em reais.

| Período | Global | Acumulado | Receitas | Despesas | Resultado | Recentes |
|---|---:|---:|---:|---:|---:|---:|
| Janeiro/2025 | 2.100,00 | 2.100,00 | 900,00 | 100,00 | 800,00 | 2 |
| Dezembro/2024 | 2.100,00 | 1.300,00 | 500,00 | 200,00 | 300,00 | 2 |
| Novembro/2024 | 2.100,00 | 1.000,00 | 1.000,00 | 0,00 | 1.000,00 | 1 |

Na página principal foram verificados Tab, Enter e Escape no fluxo de cadastro, restauração do foco, recarga real e grades de uma, duas e quatro colunas em 320, 768 e 1366 px. Larguras móveis emuladas. Outros navegadores, dispositivo físico e leitor de tela não foram avaliados.

### 18.8. T11 — Regressão geral da V0.1 em 30/12/2026

**Parecer inicial — bloquear a release.** Há perda reproduzível de registros entre instâncias da mesma origem (T11-02). A aprovação das cinco suítes cobre o uso isolado. Aplicam-se os critérios da seção 21.2. A seção 18.9 registra a correção e o parecer atualizado.

Base limpa em `test/core-financial-qa`, revisão bd7dec0, esquema v1. Windows NT 10.0 build 26300, Chrome 159.0.8154.113 e Edge 159.0.4402.78 em modo headless, HTTP em 127.0.0.1. Automação temporária via protocolo DevTools com Node 26.14.0 já disponível, sem dependências no projeto. Resultados idênticos **por navegador**.

| Página em tests/ | Antes | Depois |
|---|---:|---:|
| storage.html | 29/29 | 30/30 |
| categories.html | 18/18 | 18/18 |
| transactions.html | 57/57 | 57/57 |
| dashboard.html | 26/26 | 26/26 |
| dashboard-ui.html | 10/10 | 13/13 |
| Total | 140/140 | 144/144 |

As suítes usam funções puras, armazenamento injetado ou um novo documento em iframe com localStorage substituído antes da inicialização. Cada página foi aberta separadamente. A origem começou vazia e continuou com zero chaves após cada suíte. O teste de persistência real usou dados fictícios em perfis temporários exclusivos, fora das suítes. Nenhum perfil pessoal foi usado. A quota foi simulada com QuotaExceededError.

#### Rastreabilidade funcional e financeira

| Requisito | Cenários aprovados no uso isolado |
|---|---|
| RF01, RF02 | CT001–002, CT047–056. Receitas e despesas, IDs únicos, obrigatórios, tipo, data local, futuro, calendário, valor e precisão. Dois envios consecutivos geraram um único registro. |
| RF03, RF04 | CT003–005, CT076, CT088. Edição conserva ID, exclusão exige confirmação, cancelamento preserva dados. Vínculo com pagamento impede as duas operações diretas. |
| RF05 | CT006–007, CT057. Catálogo inicial, existência da categoria e compatibilidade com o tipo. |
| RF06, RF16 | CT008, CT025, CT051, CT054, CT108, CT114, CT117. Saldos negativos, mês vazio, viradas de mês e ano, bissexto, centavos, cinco recentes e recálculo após cada operação. |
| RF07, RF09 | CT009, CT011–013. Ordem decrescente, limites inclusivos, combinação, lista vazia, limpeza, foco e independência do dashboard. |
| RF08 | CT010, CT076, CT095, CT098, CT107. Inicialização, recuperação, JSON inválido, versão incompatível, estruturas inválidas e falhas de leitura e gravação. Concorrência reprovada separadamente. |

CT117 repetido pela interface isolada com somente os cinco lançamentos da seção 14.7, na ordem indicada. Valores observados em reais nos dois navegadores.

| Período | Global | Acumulado | Receitas | Despesas | Resultado |
|---|---:|---:|---:|---:|---:|
| Janeiro/2025 | 2.100,00 | 2.100,00 | 900,00 | 100,00 | 800,00 |
| Dezembro/2024 | 2.100,00 | 1.300,00 | 500,00 | 200,00 | 300,00 |
| Novembro/2024 | 2.100,00 | 1.000,00 | 1.000,00 | 0,00 | 1.000,00 |

#### Requisitos não funcionais

| Requisito | Evidência e resultado |
|---|---|
| RNF01 · CT090, CT114 | Aprovado nas medições de 320, 375, 768, 1024, 1366 e 1920 px, altura 800 px. Sem excesso horizontal medido na página, menu, dashboard, histórico, cadastro com erros, edição ou exclusão. Descrição com marcação e 180 letras sem espaços e R$ 90.071.992.547.409,91. |
| RNF02 · CT091–092 | Parcial. Tab e Escape nos modais, contorno sólido e retorno aos botões de edição e exclusão. Primeiro erro focado, aria-invalid, mensagens associadas e labels em todos os inputs e selects. Tipos identificados por texto e sinais. Contraste calculado sobre branco para texto principal (16,73:1), verde (5,63:1) e erro (5,02:1). Menu claro sobre azul (10,75:1). Amostragem, sem auditoria visual completa. |
| RNF03 · CT093 | Aprovado. Rejeição de entradas inválidas no domínio e verificação de obrigatórios pela interface. |
| RNF04 · CT094 | Aprovado. SPA e eventos separados do domínio. Cálculos centralizados em modules/dashboard.js. Validação de data compartilhada em utils.js. |
| RNF05 · CT095 | Aprovado em instância única. Um registro no valor máximo seguro sobreviveu à navegação, recarga e encerramento e reabertura do processo com o mesmo perfil e origem. |
| RNF06 · CT096 | Parcial. Chrome e Edge aprovados nos fluxos isolados. Ambos usam Chromium. Firefox e Safari indisponíveis. |
| RNF07 · CT097 | Documentação técnica local e plano revisados. Disponibilidade remota não verificada. |
| RNF08 · CT098 | Aprovado para erros simulados. Falha ao salvar mantém formulário, histórico e indicadores. Após falha de exclusão, novo cadastro ainda inclui o registro anterior no saldo. Conflito entre instâncias sem aviso em T11-02. |
| RNF09 · CT099, CT104 | Dados fictícios. Marcação HTML exibida literalmente no histórico e recentes. Revisão não identificou credenciais, injeção por innerHTML ou chamadas externas da aplicação. |
| RNF10 · CT100 | Aprovado. Português brasileiro, BRL com centavos e datas em dia/mês/ano. |
| RNF11 · CT101 | Histórico Git local e remoto origin configurado. Sincronização com GitHub não verificada. |
| RNF12 · CT102 | Aprovado. Em produção, apenas storage.js acessa localStorage. |
| RNF13 · CT103, CT108 | Aprovado. Centavos inteiros, somas intermediárias com BigInt e retorno seguro. Excesso de um centavo no total deixa os indicadores afetados indisponíveis e preserva os demais. |

CT112 e CT113 aprovados. Rota inexistente voltou ao dashboard. Voltar e avançar preservaram a navegação e os dados.

#### Falhas e regressões

- **T11-01 · Média · corrigida.** Em um documento v1 fictício válido, trocar a data de uma transação para 0000-01-01 e validar o documento e o saldo. A persistência aceitava a data que o cálculo recusava. Esperava-se rejeição consistente e preservação do original. A validação comum agora rejeita ano zero. A regressão verifica carga recusada e nenhuma escrita, inclusive ao tentar substituir o documento. Não há migração automática.
- **T11-02 · Crítica · reprovada e aberta.** Abrir A e B com a mesma base e origem antes de qualquer alteração. Salvar uma receita de R$ 1,00 em A e outra com descrição distinta em B. Recarregar. Esperava-se preservar ambas ou recusar a segunda gravação com aviso. Em Chrome e Edge, um documento principal e um iframe carregando a aplicação real reproduziram a perda da receita de A. B validou o JSON atual e gravou sua cópia integral desatualizada. O mesmo risco existe entre abas. Até a correção, usar uma única instância. Proposta sujeita a autorização arquitetural — serializar leitura, comparação da base e escrita entre abas com Web Locks, recusar conflitos preservando o rascunho e testar gravações simultâneas. Avaliar suporte e comportamento sem a API antes de alterar o fluxo síncrono.
- Nenhuma falha alta ou baixa identificada. As novas regressões de interface cobrem CT013, envio repetido, erros acessíveis, conteúdo literal, falhas de edição e exclusão e nova tentativa.

**Não executados** — Firefox, Safari, dispositivos físicos, leitor de tela, percurso integral só por teclado, inspeção visual de todos os estados, esgotamento físico da quota e verificação remota. **Não aplicáveis à V0.1** — funcionalidades futuras, inclusive importação, exportação, gráficos e gestão de pagamentos. A proteção de vínculos existentes foi testada.

#### Roteiro manual para revisão

1. Servir a raiz por HTTP local conforme 18.7 e abrir um perfil temporário vazio. Repetir as cinco páginas de teste e conferir a tabela.
2. Na aplicação vazia, repetir 14.7. Combinar período e categoria, limpar filtros e comparar os cinco indicadores. Editar, cancelar uma exclusão e depois confirmá-la.
3. Percorrer menu, cadastro, erros e modais com Tab, Shift+Tab, Enter e Escape. Conferir anúncios com leitor de tela, foco e legibilidade nas seis larguras e em celular físico.
4. Usar voltar, avançar e recarregar. Fechar o navegador e reabrir o mesmo perfil na mesma origem. Comparar histórico e saldos.
5. Em perfil descartável separado, repetir T11-02 com duas abas. Exigir preservação dos registros ou aviso de conflito antes da aprovação. Repetir nos navegadores pendentes quando disponíveis.

### 18.9. T11-02 — Correção autorizada e revalidação em 30/12/2026

**Falha crítica corrigida nos dois navegadores testados.** A seção 18.8 registra o diagnóstico anterior. A execução final utilizou Windows NT 10.0 build 26300, Chrome 159.0.8154.113 e Edge 159.0.4402.78 em modo headless. Duas abas reais por navegador, com identificadores de página distintos, compartilharam perfil temporário e origem HTTP em 127.0.0.1. Foram usados apenas dados fictícios. As cinco suítes rodaram antes da manipulação do armazenamento real e deixaram a origem com zero chaves.

| Suíte | Inicial | Após T11-01 | Chrome final | Edge final |
|---|---:|---:|---:|---:|
| Persistência | 29 | 30 | 38/38 | 38/38 |
| Categorias | 18 | 18 | 18/18 | 18/18 |
| Transações e histórico | 57 | 57 | 57/57 | 57/57 |
| Cálculos | 26 | 26 | 26/26 | 26/26 |
| Dashboard e interface | 10 | 13 | 16/16 | 16/16 |
| Total por navegador | 140 | 144 | 155/155 | 155/155 |

Os 144 casos anteriores foram mantidos e os fluxos de persistência passaram a aguardar promessas. As oito novas regressões de persistência cobrem inicialização simultânea, dois cadastros, duas edições, duas exclusões, edição após exclusão, espera e releitura sob bloqueio, chave removida e liberação após erro de quota. As três novas regressões de interface cobrem reenvio durante espera, ausência de Web Locks e recuperação após conflito. O armazenamento é simulado nessas suítes. O bloqueio é nativo, exceto no teste que simula sua ausência.

#### Comparação reproduzível em duas abas reais

Usar um perfil descartável vazio por navegador e servir a aplicação por HTTP local na mesma porta. Para cada par de operações, recarregar ambas as abas antes da primeira ação e verificar que exibem o mesmo histórico. Mudar apenas a rota da SPA não recarrega os dados.

| Passos | Antes | Depois, nos dois navegadores |
|---|---|---|
| Abrir A e B simultaneamente. Cadastrar receita A de R$ 1,00 e depois receita B de R$ 1,00 sem atualizar B | B substituiu A, sem mensagem | A persistiu. B recebeu aviso, manteve o formulário preenchido e não exibiu sucesso. |
| Recarregar B e repetir o lançamento B | A já estava perdida | A e B preservadas, histórico com dois itens e saldo de R$ 2,00. |
| Enviar receitas C e D de R$ 1,00 simultaneamente a partir da mesma base | Ambos os diálogos fecharam, mas uma receita sumiu | Uma confirmação e uma recusa explícita. A e B preservadas. Três itens e R$ 3,00 na aba confirmada. |
| Editar o mesmo ID para R$ 3,00 em A e R$ 4,00 em B | Não repetido antes | Primeira edição mantida, saldo de R$ 5,00. B recebeu conflito. |
| Excluir em A e editar o mesmo ID em B | Não repetido antes | B recebeu conflito. O registro permaneceu excluído e o saldo ficou em R$ 2,00. |
| Excluir o mesmo ID em ambas as abas | Não repetido antes | Uma exclusão confirmada e uma recusa. Após recarga, um item e R$ 1,00. |

RF01–RF04, RF08, RN30, RNF05, RNF08 e RNF12 aprovados para o protocolo da seção 13.1 da arquitetura. A aba recusada conserva os últimos dados confirmados localmente até a recarga. O aviso orienta anotar o conteúdo antes de recarregar e repetir a operação. A ausência de Web Locks impede a inicialização financeira e mantém a navegação disponível.

CT117 repetido integralmente nos dois navegadores na suíte de interface. Os cinco lançamentos, a ordem das três seleções e os valores da seção 18.8 foram confirmados. CT113 repetido após os conflitos com histórico, voltar e avançar preservando o registro e o saldo. Passaram também cadastro, edição, exclusão, foco, filtros, falha de gravação e atualização dos indicadores. A matriz completa de larguras e o fechamento do processo da seção 18.8 não foram repetidos nesta rodada.

**Parecer atualizado — encaminhar a V0.1 para homologação.** O bloqueio técnico por T11-02 foi removido. Nenhum caso automatizado reprovado ou falha crítica ou alta conhecida permanece no escopo testado. Exigir Web Locks e contexto seguro, além da recarga das abas de versões anteriores. Permanecem sem execução Firefox, Safari, dispositivos físicos, leitor de tela e percurso integral por teclado. A aprovação final depende do responsável e da execução ou revisão formal dos critérios obrigatórios pendentes conforme a seção 21.2. As funcionalidades futuras continuam fora do escopo.

### 18.10. T11 — Validação complementar final em 30/12/2026

Branch `test/core-financial-qa`, após a mudança assíncrona da seção 18.9. Windows NT 10.0 build 26300, Chrome 159.0.8154.113 e Edge 159.0.4402.78 em modo headless. Automação temporária via DevTools, com um perfil descartável por navegador e dados fictícios.

| Verificação | Chrome | Edge |
|---|---|---|
| CT090 e CT114 · 320, 375, 430, 768, 1024, 1366 e 1920 px | 7/7 | 7/7 |
| CT095 · encerramento e reabertura com o mesmo perfil e origem | JSON idêntico | JSON idêntico |
| CT010 e CT113 · recarga, voltar e avançar | Aprovado | Aprovado |
| Cinco suítes, incluindo CT117 e regressões da T11-02 | 155/155 | 155/155 |

**Responsividade e teclado.** Com altura de 800 px, as medições do documento e dos componentes visíveis não apontaram rolagem horizontal indevida no menu, dashboard, histórico, filtros, cadastro com erros e diálogos de edição e exclusão. Foram usados uma descrição de 180 letras sem espaços e o maior valor seguro em centavos. A largura adicional de 430 px completa a seção 15. O percurso automatizado incluiu Tab, Shift+Tab, Enter, setas e Escape, foco no primeiro campo inválido e retorno aos botões de edição e exclusão. Foram exercitados cadastro, aplicação e limpeza de filtros, edição, cancelamento e confirmação de exclusão. CT091 teve cobertura ampliada nos fluxos principais. A emulação e as medições não substituem avaliação manual completa de acessibilidade.

**Persistência real.** Em cada navegador, registrar receita de R$ 90.071.992.547.409,91 e despesa de R$ 1,01. Encerrar o processo, aguardar saída normal e abrir um novo processo com o mesmo perfil e a mesma origem (http://127.0.0.1:53418 nesta execução). O conteúdo integral de `economizaai_data` coincidiu com o anterior, incluindo IDs. Histórico e recentes exibiram dois registros. Saldo global e resultado mensal permaneceram em R$ 90.071.992.547.408,90. Após editar a despesa para R$ 2,00, o saldo passou a R$ 90.071.992.547.407,91. Após exclusão, navegação e recarga, permaneceu somente a receita original.

**Critérios de saída da seção 21.2.** Os casos executados e as regras financeiras verificadas passaram. Os dados permaneceram consistentes e não há falhas críticas ou altas conhecidas no escopo validado. A regressão por navegador aprovou 38 testes de persistência, 18 de categorias, 57 de transações, 26 de cálculos e 16 de interface. As limitações estão documentadas nas seções 18.8 a 18.10. Firefox e Safari indisponíveis, dispositivos físicos, leitor de tela e auditoria manual integral não foram avaliados. A seção 17 prevê o registro de navegadores indisponíveis. A seção 21.2 não classifica individualmente essas verificações como obrigatórias.

**Parecer final.** Nenhum impedimento técnico identificado para concluir a T11 nos ambientes avaliados. A aprovação da entrega pelo responsável permanece pendente. Qualquer teste adicional definido como obrigatório e ainda não executado exige execução ou revisão formal antes da aprovação.

### 18.11. T12 — Preparação local da v0.1.0 em 30/12/2026

Branch `chore/release-v0.1.0`, após integração da T11 em e3bdd2d. Windows, Chrome 159.0.8154.113 e Edge 159.0.4402.78 em modo headless, com perfis temporários distintos. A aplicação foi servida em `http://127.0.0.1:60080/EconomizaAi/`, incluindo as suítes em `/EconomizaAi/tests/`. Nenhum dado pessoal ou financeiro real foi usado.

| Suíte | Chrome | Edge |
|---|---:|---:|
| Persistência | 38/38 | 38/38 |
| Categorias | 18/18 | 18/18 |
| Transações e histórico | 57/57 | 57/57 |
| Cálculos financeiros | 26/26 | 26/26 |
| Dashboard | 16/16 | 16/16 |
| Total | 155/155 | 155/155 |

As cinco páginas mantiveram a origem sem chaves após a execução. O quadro da suíte de integração resolve as imagens em relação à URL do HTML da aplicação. Os 155 cenários e suas validações foram preservados.

| Verificação complementar | Resultado nos dois navegadores |
|---|---|
| Identidade visual | O PNG oficial carregou no menu e foi decodificado pela URL do favicon. Símbolo de 40 px, nome em uma linha, sem excesso horizontal na marca ou página em 1366 e 390 px. Menu móvel abriu e fechou. |
| Recursos e contexto | CSS e ES Modules carregados no subdiretório. Contexto seguro confirmado e bloqueio Web Locks adquirido. Nenhum erro de console, exceção não tratada ou resposta 404 observado na rodada final. |
| Navegação | Oito links do menu atualizaram o hash, a rota ativa e o título. Somente Visão geral e Transações oferecem os fluxos financeiros da V0.1. |
| RF01–RF04, RF08 | Cadastro fictício de R$ 10,00, edição para R$ 12,34 e exclusão confirmada. Em seguida, nove lançamentos permaneceram idênticos no JSON após recarga. |
| RF06, RF07, RF09, RF16 | Novembro de 2025 com receitas de R$ 5.630,00, despesas de R$ 2.221,10 e saldo de R$ 3.408,90. Período e categoria Alimentação selecionaram três registros. |

As [quatro capturas](screenshots/) foram produzidas no Chrome com dados fictícios. A revisão dos arquivos não identificou credenciais, caminhos pessoais locais ou dados financeiros reais. A autoria pública foi mantida. As limitações da seção 18.10 continuam aplicáveis. A seção 18.12 registra a validação posterior no GitHub Pages.

### 18.12. T12 — Smoke Testing da V0.1 em produção

O responsável pelo projeto confirmou a publicação no [GitHub Pages](https://christiancode26.github.io/EconomizaAi/) e informou os seguintes resultados no endereço público.

| Verificação | Resultado |
|---|---|
| Exibição do dashboard | Aprovado |
| Identidade visual | Aprovado |
| Cadastro de transações | Aprovado |
| Edição de transações | Aprovado |
| Exclusão de transações | Aprovado |
| Filtragem de transações | Aprovado |
| Atualização dos indicadores financeiros | Aprovado |
| Persistência dos dados após recarregar a página | Aprovado |

A validação em produção abrange somente os fluxos acima. A data, o navegador e a versão do navegador não foram informados. Os 155 testes por navegador da seção 18.11 correspondem à execução local. As limitações de cobertura da seção 18.10 permanecem registradas.

**Encerramento da T12.** A V0.1 foi concluída tecnicamente e publicada no GitHub Pages e no GitHub como [release v0.1.0](https://github.com/christiancode26/EconomizaAi/releases/tag/v0.1.0). O encerramento mantém os resultados e as limitações de cobertura registrados acima.

## 19. Estratégia de testes por versão

| Versão | Testes prioritários |
|---|---|
| V0.1 | Transações, categorias iniciais, saldo, histórico, filtros e persistência |
| V0.2 | Gráficos, metas, orçamentos, categorias personalizadas, pesquisa e filtros complementares |
| V0.3 | Contas a pagar, pagamentos, vencimentos, notificações e integridade entre entidades |
| V0.4 | Relatórios, PDF, CSV, exportação e importação de backups |
| V0.5 | Temas, perfil local e restauração |
| V1.0 | Validação completa, regressão, responsividade, compatibilidade e acessibilidade |

Cada versão deverá executar também os testes de regressão aplicáveis às funcionalidades anteriores.

## 20. Gerenciamento de falhas

As falhas identificadas deverão ser registradas e classificadas.

### 20.1. Classificação de severidade

| Severidade | Descrição | Exemplo |
|---|---|---|
| Crítica | Compromete dados ou cálculos financeiros essenciais | Pagamento duplicado ou perda de registros |
| Alta | Impede o funcionamento de uma funcionalidade importante | Impossibilidade de cadastrar despesas |
| Média | Afeta parcialmente uma funcionalidade | Filtro incorreto |
| Baixa | Afeta aspectos secundários ou visuais | Espaçamento inconsistente |

Priorizar a correção de falhas críticas e altas.

A severidade representa o impacto do problema, enquanto a prioridade define a urgência de sua correção.

### 20.2. Modelo de Bug Issue

```text
Título:
[Descrição objetiva do problema]

Ambiente:
[Navegador e versão da aplicação]

Módulo:
[Funcionalidade afetada]

Requisito relacionado:
[RF ou RNF]

Regra de negócio relacionada:
[RN, quando aplicável]

Pré-condições:
[Estado necessário para reproduzir]

Passos para reprodução:
1.
2.
3.

Resultado esperado:
[Comportamento correto]

Resultado obtido:
[Comportamento observado]

Severidade:
[Crítica, alta, média ou baixa]

Evidências:
[Capturas de tela, mensagens de erro ou logs sem dados sensíveis]
```

### 20.3. Fluxo de correção

1. Registrar a falha.
2. Reproduzir o problema.
3. Identificar a causa.
4. Implementar a correção.
5. Executar novamente o caso de teste.
6. Executar testes de regressão.
7. Registrar os resultados.
8. Encerrar a Issue após aprovação.

## 21. Critérios de entrada e saída

### 21.1. Critérios de entrada

Uma funcionalidade poderá iniciar sua etapa de testes quando:

- O escopo estiver definido.
- Os requisitos relacionados estiverem identificados.
- As regras de negócio estiverem disponíveis.
- A implementação estiver acessível no ambiente de teste.
- Os dados necessários estiverem preparados.

### 21.2. Critérios de saída

Uma funcionalidade poderá ser considerada aprovada quando:

- Os casos de teste aplicáveis apresentarem resultados satisfatórios.
- As regras de negócio forem respeitadas.
- Não existirem falhas críticas ou altas não resolvidas.
- Os dados permanecerem consistentes.
- Os testes de regressão aplicáveis forem aprovados.
- As limitações conhecidas estiverem documentadas.
- O responsável pelo projeto aprovar a entrega.

Testes obrigatórios não executados deverão impedir a aprovação da funcionalidade até sua resolução ou revisão formal do critério de aceitação.

## 22. Registro de execução

Os resultados dos testes deverão ser registrados conforme o desenvolvimento.

| ID | Versão | Resultado esperado | Resultado obtido | Status |
|---|---|---|---|---|
| CT001 | V0.1 | Receita registrada corretamente | A preencher | Pendente |
| CT002 | V0.1 | Despesa registrada corretamente | A preencher | Pendente |
| CT003 | V0.1 | Transação atualizada | A preencher | Pendente |

O registro poderá ser mantido na documentação, nas Issues ou em relatórios de execução dos testes automatizados.

Indicadores de acompanhamento:

- Quantidade de testes aplicáveis.
- Quantidade de testes executados.
- Quantidade de testes aprovados.
- Quantidade de testes reprovados.
- Quantidade de testes bloqueados.
- Falhas abertas por severidade.
- Requisitos cobertos por testes.

Não considerar testes pendentes ou bloqueados como aprovados.

## 23. Diretrizes para agentes de IA

Os agentes deverão:

- Consultar este documento antes de implementar testes.
- Identificar requisitos e regras relacionados à tarefa.
- Criar cenários válidos e inválidos.
- Testar os principais casos extremos.
- Executar os testes disponíveis.
- Corrigir falhas dentro do escopo solicitado.
- Evitar alterações que apenas ocultem defeitos.
- Preservar testes existentes.
- Não modificar critérios de aceitação sem autorização.
- Informar testes não executados.
- Apresentar resultados reais.
- Não declarar sucesso sem evidências.
- Não introduzir dependências sem autorização.

### Modelo de solicitação de testes

```text
Revise e teste a funcionalidade implementada.

Consulte o AGENTS.md, os requisitos, as regras de negócio
e o plano de testes.

Identifique os casos de teste relacionados à tarefa.

Execute os testes disponíveis e verifique possíveis regressões.

Utilize dados fictícios e um ambiente de teste isolado.

Apresente:
- Casos de teste executados.
- Resultados obtidos.
- Problemas encontrados.
- Correções realizadas.
- Testes que não puderam ser executados.
- Limitações identificadas.

Não declare testes aprovados sem execução ou evidência.
Não execute commits ou pushes sem autorização.
```

## 24. Validação final da V1.0

Antes do lançamento oficial:

- [ ] Validar os 27 requisitos funcionais.
- [ ] Verificar os 13 requisitos não funcionais.
- [ ] Verificar as 40 regras de negócio.
- [ ] Executar todos os casos de teste obrigatórios aplicáveis.
- [ ] Executar testes de regressão.
- [ ] Revisar precisão monetária.
- [ ] Revisar integridade referencial.
- [ ] Validar persistência.
- [ ] Validar importação e exportação.
- [ ] Validar restauração.
- [ ] Testar responsividade.
- [ ] Verificar acessibilidade.
- [ ] Verificar compatibilidade.
- [ ] Revisar segurança e privacidade.
- [ ] Validar a aplicação publicada.
- [ ] Documentar limitações e resultados.
- [ ] Obter aprovação do responsável pelo projeto.

## 25. Histórico de revisões

| Versão | Descrição |
|---|---|
| 1.0 | Definição inicial da estratégia de testes, 116 casos planejados e critérios de garantia de qualidade. |
| 1.1 | Documentação da execução dos 18 cenários automatizados da T05, da rastreabilidade do CT057 e dos resultados de categorias e regressão da persistência. |

---

Este documento estabelece a referência inicial de testes e garantia de qualidade do EconomizaAi V1.0.

O plano deverá evoluir junto com a aplicação.

A produtividade proporcionada pela inteligência artificial deverá ser acompanhada de revisão técnica, validação, testes e responsabilidade sobre as entregas.
