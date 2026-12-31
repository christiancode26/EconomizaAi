# EconomizaAi v0.1.0 — Núcleo financeiro

**[Acessar o EconomizaAi no GitHub Pages](https://christiancode26.github.io/EconomizaAi/)**

A V0.1 foi concluída tecnicamente e publicada no GitHub Pages. A [primeira release do EconomizaAi no GitHub](https://github.com/christiancode26/EconomizaAi/releases/tag/v0.1.0) corresponde à tag `v0.1.0`.

A primeira versão funcional do EconomizaAi permite registrar receitas e despesas e acompanhar como cada lançamento afeta o saldo. O histórico e o dashboard usam a mesma base de dados, com filtros independentes.

## Funcionalidades

- Cadastro, edição e exclusão confirmada de transações em 14 categorias predefinidas.
- Histórico em ordem decrescente com filtros combináveis por período e categoria.
- Dashboard com saldo global, saldo acumulado até o mês selecionado, receitas, despesas, resultado mensal e até cinco transações recentes.
- Interface responsiva em português brasileiro, com valores em reais e o monograma oficial EA.

## Arquitetura e integridade

A aplicação estática usa HTML5, CSS, JavaScript com ES Modules e navegação por hash. O LocalStorage mantém o documento JSON no esquema v1. Os cálculos usam centavos inteiros e somas intermediárias com BigInt.

A validação de datas rejeita o ano zero de forma consistente. Web Locks coordena as gravações entre abas e impede que uma cópia desatualizada substitua lançamentos mais recentes. Em caso de conflito, o formulário permanece preenchido. Anote as alterações antes de recarregar e confira os registros antes de tentar novamente.

## Validação

Em produção, o responsável validou o dashboard, a identidade visual, o cadastro, a edição, a exclusão e a filtragem de transações. Também confirmou a atualização dos indicadores e a persistência dos dados após recarregar a página.

No ambiente local, as cinco suítes passaram no Chrome e no Edge, com **155 de 155 testes em cada navegador**. A validação local incluiu fechamentos mensais, concorrência em abas reais, reabertura do navegador e simulação de hospedagem em subdiretório. Consulte o [plano de testes](test-plan.md) para conferir a cobertura de cada ambiente.

## Limitações e próximos passos

Use dados fictícios. Os registros ficam no perfil e na origem do navegador, sem backup automático ou sincronização remota. A aplicação exige Web Locks em contexto seguro. Firefox, Safari, dispositivos físicos e leitores de tela permanecem sem validação nesta etapa.

A V0.2 prevê gráficos, metas, orçamentos, categorias personalizadas e pesquisa por descrição. Consulte o [roadmap](roadmap.md) para as demais entregas.
