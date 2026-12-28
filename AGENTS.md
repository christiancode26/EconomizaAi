# AGENTS.md — EconomizaAi

## 1. Contexto do projeto

O EconomizaAi é uma aplicação web de gerenciamento financeiro pessoal, desenvolvida como projeto de portfólio e aprendizado profissional em engenharia de software.

O sistema tem como objetivo facilitar o controle de receitas, despesas, contas a pagar, metas financeiras e planejamento de gastos.

O desenvolvimento deverá seguir uma abordagem incremental, modular e assistida por inteligência artificial, priorizando qualidade, produtividade, manutenção e evolução tecnológica.

O responsável pelo projeto é Christian Rodrigues dos Santos.

## 2. Diretrizes gerais

Todo agente de desenvolvimento que atuar neste repositório deverá:

- Respeitar os requisitos funcionais e não funcionais.
- Respeitar as regras de negócio estabelecidas.
- Consultar a documentação antes de implementar funcionalidades.
- Analisar a estrutura existente antes de criar ou modificar arquivos.
- Priorizar soluções simples, eficientes e de fácil manutenção.
- Evitar complexidade desnecessária e engenharia excessiva.
- Preservar funcionalidades existentes.
- Reutilizar funções e componentes sempre que possível.
- Trabalhar de forma incremental.
- Não implementar funcionalidades fora do escopo solicitado.
- Comunicar inconsistências, riscos e limitações identificadas.
- Não apresentar funcionalidades não testadas como concluídas.

## 3. Stack tecnológica

### Tecnologias autorizadas na primeira versão

- HTML5.
- CSS3.
- JavaScript puro (Vanilla JavaScript).
- LocalStorage.
- JSON.
- Git e GitHub.
- APIs nativas do navegador.

### Bibliotecas externas

Bibliotecas externas poderão ser utilizadas quando houver necessidade técnica justificada.

Antes de adicionar uma biblioteca:

1. Verificar se existe uma solução nativa adequada.
2. Explicar a finalidade da dependência.
3. Avaliar seu impacto na manutenção e no desempenho.
4. Solicitar autorização ao responsável pelo projeto.

Chart.js e bibliotecas de geração de PDF são possíveis dependências futuras, mas não estão automaticamente autorizadas.

### Tecnologias reservadas para versões futuras

- Node.js.
- PostgreSQL.
- React.
- TypeScript.
- Docker.
- GitHub Actions.
- AWS.

Não introduzir essas tecnologias na versão inicial sem autorização explícita.

## 4. Arquitetura

O sistema deverá utilizar uma arquitetura modular de front-end, com separação de responsabilidades entre:

### Camada de apresentação

Responsável por:

- Estrutura HTML.
- Estilização CSS.
- Manipulação do DOM.
- Eventos e interações.
- Renderização de informações.
- Feedback visual ao usuário.

### Camada de lógica de negócio

Responsável por:

- Validação de dados.
- Gerenciamento de entidades.
- Operações CRUD.
- Cálculos financeiros.
- Aplicação das regras de negócio.
- Processamento de informações.

### Camada de persistência

Responsável por:

- Carregamento de dados.
- Salvamento de dados.
- Serialização e desserialização JSON.
- Validação de dados importados.
- Backup e restauração.
- Tratamento de falhas de armazenamento.

A lógica de negócio não deverá depender diretamente do DOM.

O acesso ao LocalStorage deverá ser centralizado em um módulo de persistência.

Evitar dependências circulares entre módulos.

## 5. Estrutura de diretórios

Utilizar a seguinte estrutura como referência, criando arquivos somente quando necessários:

```text
economiza-ai/
├── assets/
│   └── images/
├── css/
│   ├── variables.css
│   ├── global.css
│   ├── components.css
│   ├── dashboard.css
│   └── responsive.css
├── js/
│   ├── app.js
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

A estrutura poderá evoluir mediante necessidade técnica justificada.

## 6. Padrões de desenvolvimento

### HTML

- Utilizar HTML semântico.
- Priorizar elementos nativos.
- Utilizar labels associados aos campos de formulário.
- Manter uma hierarquia correta de títulos.
- Evitar atributos de eventos JavaScript diretamente no HTML.
- Garantir acessibilidade por teclado.
- Utilizar atributos ARIA somente quando necessários.

### CSS

- Utilizar variáveis CSS para padronização visual.
- Priorizar Flexbox e CSS Grid.
- Criar componentes reutilizáveis.
- Evitar estilos inline.
- Evitar duplicação de estilos.
- Evitar o uso desnecessário de `!important`.
- Garantir responsividade em desktop, tablet e celular.
- Manter consistência com o Design System.

### JavaScript

- Utilizar JavaScript moderno e módulos ES quando apropriado.
- Utilizar `const` por padrão e `let` quando houver reatribuição.
- Evitar `var`.
- Utilizar igualdade estrita (`===` e `!==`).
- Utilizar funções com responsabilidades bem definidas.
- Utilizar nomes descritivos.
- Evitar variáveis globais desnecessárias.
- Evitar duplicação de lógica.
- Utilizar `addEventListener()` para tratamento de eventos.
- Tratar erros de maneira adequada.
- Evitar números e strings mágicas.
- Adicionar comentários para explicar decisões relevantes, não operações óbvias.
- Não utilizar padrões avançados sem necessidade concreta.

## 7. Convenções de nomenclatura

Utilizar:

- `camelCase` para variáveis, funções e propriedades.
- `PascalCase` para classes, quando necessárias.
- `UPPER_SNAKE_CASE` para constantes de configuração.
- `kebab-case` para nomes de arquivos e classes CSS.

Exemplos:

```javascript
const valorCentavos = 15000;

const STORAGE_KEY = "economizaai_data";

function calcularSaldo() {
    // Implementação
}
```

Os nomes de arquivos e módulos deverão preferencialmente seguir o inglês.

As propriedades das entidades deverão respeitar os nomes definidos no modelo de dados.

Manter consistência com as convenções já existentes no repositório.

Os textos apresentados ao usuário deverão estar em português brasileiro.

## 8. Modelagem de dados

As entidades principais do sistema são:

- Transação.
- Categoria.
- Meta financeira.
- Orçamento.
- Conta a pagar.
- Configuração.

Cada entidade deverá respeitar os atributos e relacionamentos definidos em `docs/data-model.md`, quando disponível.

Não adicionar, remover ou alterar atributos existentes sem avaliar o impacto sobre:

- Regras de negócio.
- Persistência.
- Compatibilidade dos dados.
- Funcionalidades existentes.
- Documentação.

Utilizar identificadores únicos do tipo String, preferencialmente gerados com `crypto.randomUUID()` em ambientes compatíveis.

## 9. Regras financeiras obrigatórias

### Valores monetários

- Armazenar valores monetários em centavos inteiros.
- Validar valores antes de realizar cálculos.
- Garantir que valores monetários armazenados sejam inteiros seguros.
- Não armazenar símbolos monetários junto aos valores.
- Utilizar `Intl.NumberFormat()` para apresentação em reais.
- Tratar corretamente entradas monetárias no formato brasileiro.

Exemplo:

```javascript
const valorCentavos = 25090;
```

O valor acima representa R$ 250,90.

### Transações

- Toda transação deverá possuir identificador, descrição, valor, tipo, categoria e data.
- O valor deverá ser positivo.
- O tipo deverá ser receita ou despesa.
- A categoria deverá ser compatível com o tipo da transação.
- Não permitir datas futuras em transações.
- Calcular o saldo global e o saldo acumulado do dashboard conforme a RN06 de `docs/business-rules.md`. Permitir saldos negativos.
- Recalcular os indicadores após alterações.
- Solicitar confirmação antes de excluir registros.

### Categorias

- Permitir categorias predefinidas e personalizadas.
- Impedir nomes vazios.
- Impedir categorias duplicadas do mesmo tipo.
- Preservar a integridade dos relacionamentos.
- Não excluir categorias vinculadas sem tratamento adequado.

### Metas financeiras

- O valor-alvo deverá ser positivo.
- O valor acumulado não poderá ser negativo.
- O progresso será atualizado manualmente.
- O percentual deverá ser calculado dinamicamente.
- Uma meta será considerada atingida quando o valor acumulado alcançar ou superar o valor-alvo.
- O progresso de uma meta não deverá alterar automaticamente o saldo financeiro.

### Orçamentos

- Permitir orçamento mensal geral.
- Permitir orçamento mensal por categoria de despesa.
- O valor do limite deverá ser positivo.
- Impedir orçamentos duplicados para o mesmo período e escopo.
- Calcular o consumo com base nas despesas realizadas.
- Notificar quando um limite for atingido ou ultrapassado.
- Não impedir o cadastro de despesas quando um limite for ultrapassado.

### Contas a pagar

- Permitir datas de vencimento futuras.
- Contas pendentes não deverão alterar o saldo financeiro.
- Registrar uma despesa ao confirmar um pagamento.
- Impedir pagamentos duplicados.
- Vincular a conta à transação correspondente.
- Salvar a conta e sua transação de pagamento em conjunto.
- Calcular dinamicamente a situação de vencimento.
- Permitir desfazer um pagamento de maneira consistente.
- Impedir alterações diretas que comprometam transações vinculadas.
- Notificar sobre contas pendentes com vencimento nos próximos sete dias.

## 10. Persistência de dados

Utilizar inicialmente a chave:

```text
economizaai_data
```

Estrutura geral:

```json
{
    "versaoSchema": 1,
    "transacoes": [],
    "categorias": [],
    "metas": [],
    "orcamentos": [],
    "contasPagar": [],
    "configuracao": {
        "id": "configuracao-001",
        "nomeUsuario": "Usuário",
        "tema": "claro"
    }
}
```

Diretrizes:

- Centralizar operações de leitura e escrita.
- Utilizar JSON para armazenamento.
- Tratar falhas de leitura e escrita.
- Validar os dados recuperados.
- Preservar os dados existentes em caso de erro.
- Validar backups antes de substituir informações.
- Solicitar confirmação antes de restaurar ou excluir dados.
- Não sobrescrever automaticamente dados inválidos ou corrompidos.
- Manter compatibilidade com versões anteriores sempre que possível.
- Não armazenar informações calculadas que possam ser obtidas dinamicamente.

O LocalStorage deverá ser tratado como uma solução temporária de persistência, permitindo futura substituição por uma API REST.

## 11. Identidade visual

O [Design System](docs/design-system.md) é a fonte oficial da identidade visual, incluindo paleta de cores, tipografia e componentes. Usar o protótipo do Figma como referência complementar.

Diretrizes:

- Preservar a identidade visual do EconomizaAi.
- Utilizar componentes consistentes.
- Priorizar uma interface moderna e minimalista.
- Garantir contraste e legibilidade.
- Não utilizar somente cores para transmitir informações.
- Implementar estados vazios, mensagens de erro e confirmações.
- Não modificar o layout global sem necessidade.
- Não alterar a identidade visual sem autorização.

Caso o protótipo e a documentação apresentem divergências, comunicar o problema antes de realizar alterações significativas.

## 12. Segurança e privacidade

- Não armazenar senhas ou credenciais no LocalStorage.
- Não solicitar informações bancárias reais.
- Não incluir tokens, chaves de API ou segredos no repositório.
- Não utilizar dados pessoais reais em demonstrações.
- Validar entradas fornecidas pelo usuário.
- Evitar a inserção de conteúdo não confiável utilizando `innerHTML`.
- Priorizar `textContent` e APIs seguras de manipulação do DOM.
- Validar arquivos JSON importados.
- Não realizar requisições externas não autorizadas.
- Não implementar autenticação simulada como se fosse autenticação real.

O EconomizaAi V1 possui finalidade educacional e de portfólio.

O LocalStorage não deverá ser apresentado como armazenamento seguro para informações financeiras sensíveis.

## 13. Testes e qualidade

Antes de considerar uma funcionalidade concluída:

- Verificar os requisitos relacionados.
- Validar os dados de entrada.
- Testar entradas válidas e inválidas.
- Testar valores monetários e cálculos.
- Verificar casos extremos.
- Testar estados vazios.
- Verificar a persistência após recarregar a página.
- Verificar mensagens de erro.
- Verificar responsividade.
- Verificar acessibilidade básica.
- Verificar possíveis regressões.
- Verificar erros no console do navegador.

Sempre que possível, criar testes automatizados utilizando ferramentas compatíveis com a stack autorizada.

Não introduzir frameworks de testes sem justificativa e autorização.

Caso não seja possível executar algum teste, informar explicitamente essa limitação.

## 14. Fluxo de trabalho

Para cada tarefa solicitada:

1. Compreender o objetivo.
2. Consultar os arquivos e a documentação relevantes.
3. Identificar requisitos e regras de negócio relacionados.
4. Avaliar possíveis impactos.
5. Definir uma abordagem simples.
6. Implementar somente o escopo solicitado.
7. Revisar o código produzido.
8. Executar os testes disponíveis.
9. Corrigir problemas identificados.
10. Apresentar um resumo das alterações.

Para alterações pequenas e bem definidas, executar diretamente.

Para alterações estruturais, destrutivas ou que envolvam novas dependências, apresentar a proposta e aguardar autorização.

Não modificar arquivos não relacionados à tarefa.

Não desfazer alterações realizadas pelo responsável pelo projeto.

## 15. Versionamento

Utilizar Conventional Commits.

| Prefixo | Finalidade |
|---|---|
| feat | Nova funcionalidade |
| fix | Correção de erro |
| docs | Documentação |
| style | Formatação sem alteração de comportamento |
| refactor | Refatoração |
| test | Testes |
| chore | Manutenção e configuração |
| perf | Melhoria de desempenho |
| ci | Integração contínua |

Exemplos:

```text
feat: implement transaction registration
fix: correct balance calculation
docs: add data model documentation
refactor: simplify storage module
test: validate financial calculations
```

Priorizar alterações pequenas e independentes.

Não executar commits, pushes, merges ou operações destrutivas sem autorização explícita.

Não utilizar force push sem autorização.

Preservar o histórico do projeto.

## 16. Roadmap

O desenvolvimento deverá respeitar a seguinte sequência:

### V0.1 — Núcleo financeiro

Respeitar o escopo incremental de `docs/roadmap.md` (RF01–RF09 e RF16), sem antecipar módulos futuros.

- Dashboard.
- Cadastro de receitas e despesas.
- Edição e exclusão de transações.
- Inicialização das 14 categorias predefinidas conforme `docs/data-model.md`.
- Cálculo de saldo.
- Histórico financeiro.
- Filtros por período e categoria.
- Persistência local.

### V0.2 — Planejamento financeiro

- Gráficos.
- Metas financeiras.
- Orçamentos.
- Categorias personalizadas.
- Pesquisa de transações.
- Filtros complementares.

### V0.3 — Contas e notificações

- Contas a pagar.
- Registro de pagamentos.
- Controle de vencimentos.
- Notificações internas.

### V0.4 — Relatórios e backup

- Exportação PDF.
- Exportação CSV.
- Importação e exportação JSON.

### V0.5 — Personalização

- Tema claro e escuro.
- Perfil local.
- Restauração do sistema.

### V1.0 — Lançamento

- Testes.
- Correções.
- Refatoração.
- Acessibilidade.
- Documentação.
- Publicação.

Não antecipar funcionalidades de versões futuras sem autorização.

## 17. Documentação

Consultar os seguintes arquivos quando disponíveis:

- `README.md`
- `docs/requirements.md`
- `docs/business-rules.md`
- `docs/data-model.md`
- `docs/architecture.md`
- `docs/design-system.md`
- `docs/roadmap.md`
- `docs/test-plan.md`

Manter a documentação consistente com o comportamento real da aplicação.

Não inventar requisitos ausentes.

Caso existam conflitos entre documentos, solicitar esclarecimento ao responsável pelo projeto.

Atualizar a documentação relevante quando houver alterações autorizadas na arquitetura, nos requisitos ou nas regras de negócio.

## 18. Comunicação com o desenvolvedor

Ao finalizar uma tarefa, apresentar:

1. Resumo da implementação.
2. Arquivos criados ou modificados.
3. Principais decisões técnicas.
4. Requisitos atendidos.
5. Testes executados e seus resultados.
6. Limitações ou problemas identificados.
7. Sugestão de mensagem de commit.

Utilizar explicações objetivas e didáticas em português brasileiro.

Não fornecer explicações excessivamente longas quando não forem necessárias.

Priorizar a compreensão das decisões técnicas pelo responsável pelo projeto.

Não exigir exercícios isolados como condição para avançar no desenvolvimento.

O objetivo é desenvolver um produto funcional, utilizando ferramentas modernas para aumentar a produtividade sem comprometer a qualidade.

## 19. Definição de pronto (Definition of Done)

Uma tarefa somente deverá ser considerada concluída quando:

- [ ] O escopo solicitado foi implementado.
- [ ] Os requisitos relacionados foram atendidos.
- [ ] As regras de negócio foram respeitadas.
- [ ] O código segue os padrões do projeto.
- [ ] As funcionalidades existentes foram preservadas.
- [ ] Os dados permanecem consistentes.
- [ ] Os testes aplicáveis foram executados.
- [ ] Os resultados e limitações foram comunicados.
- [ ] A documentação relevante está atualizada.
- [ ] A implementação está preparada para revisão e versionamento.

---

Este documento deverá evoluir junto com o EconomizaAi.

Priorizar simplicidade, produtividade, qualidade, manutenção e evolução contínua.
