# Roadmap de Desenvolvimento — EconomizaAi

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | EconomizaAi |
| Documento | Roadmap de Desenvolvimento |
| Versão do documento | 1.0 |
| Versão-alvo inicial | V1.0 |
| Responsável | Christian Rodrigues dos Santos |
| Metodologia | Desenvolvimento incremental assistido por IA |
| Status | Planejado |

## 2. Introdução

Este documento estabelece o planejamento das entregas do EconomizaAi, organizando o desenvolvimento em versões incrementais com objetivos, requisitos, tarefas e critérios de conclusão definidos.

O desenvolvimento deverá priorizar produtividade, qualidade, manutenção, aprendizado profissional e evolução tecnológica sustentável.

O roadmap deverá permanecer consistente com:

- `README.md`
- `AGENTS.md`
- `docs/requirements.md`
- `docs/business-rules.md`
- `docs/data-model.md`
- `docs/architecture.md`
- `docs/design-system.md`
- `docs/test-plan.md`

## 3. Estratégia de desenvolvimento

O EconomizaAi será desenvolvido de forma incremental.

Cada versão deverá acrescentar funcionalidades ao sistema, preservando as funcionalidades anteriormente implementadas.

As entregas deverão seguir os seguintes princípios:

- Trabalhar com tarefas pequenas e bem definidas.
- Priorizar funcionalidades de maior importância.
- Respeitar dependências entre módulos.
- Utilizar agentes de IA para aumentar a produtividade.
- Revisar o código gerado.
- Executar testes antes de concluir tarefas.
- Preservar a consistência dos dados.
- Evitar antecipação de funcionalidades.
- Manter a documentação atualizada.
- Versionar publicamente a evolução do projeto.

## 4. Visão geral das entregas

| Versão | Entrega | Requisitos | Status |
|---|---|---|---|
| Setup | Preparação do projeto | Documentação e ambiente | Em andamento |
| V0.1 | Núcleo financeiro | RF01–RF09, RF16 | Concluída tecnicamente e publicada como v0.1.0 |
| V0.2 | Planejamento financeiro | RF10–RF12, RF17–RF19 | Planejada |
| V0.3 | Contas e notificações | RF22–RF26 | Planejada |
| V0.4 | Relatórios e backup | RF13, RF14, RF20 | Planejada |
| V0.5 | Personalização | RF15, RF21, RF27 | Planejada |
| V1.0 | Lançamento oficial | Todos os requisitos | Planejada |

Os requisitos não funcionais deverão ser aplicados transversalmente durante todas as entregas.

## 5. Setup — Preparação do projeto

### Objetivo

Estabelecer a documentação, as ferramentas e a estrutura necessárias para iniciar o desenvolvimento.

### Atividades

- [x] Definir a proposta do sistema.
- [x] Definir tecnologias iniciais.
- [x] Elaborar requisitos funcionais e não funcionais.
- [x] Elaborar regras de negócio.
- [x] Elaborar modelagem de dados.
- [x] Elaborar arquitetura.
- [x] Desenvolver o protótipo no Figma.
- [x] Realizar inspeção visual inicial do protótipo.
- [x] Criar o repositório GitHub.
- [x] Configurar descrição e Topics.
- [x] Criar README.md.
- [x] Criar AGENTS.md.
- [x] Documentar requisitos.
- [x] Documentar regras de negócio.
- [x] Documentar modelagem.
- [x] Documentar arquitetura.
- [x] Documentar Design System.
- [x] Adicionar roadmap ao repositório.
- [x] Documentar plano de testes.
- [x] Disponibilizar arquivo oficial do logotipo.
- [x] Atualizar referências visuais no AGENTS.md.
- [x] Clonar o repositório localmente.
- [ ] Configurar o ambiente de desenvolvimento.
- [x] Instalar o Codex e realizar a configuração inicial.
- [ ] Organizar o backlog inicial.

### Critérios de conclusão

- Documentação técnica disponível no repositório.
- Repositório clonado e acessível.
- Ambiente de desenvolvimento funcional.
- Agente de programação orientado pelo AGENTS.md.
- Backlog inicial organizado.
- Referências visuais disponíveis.

## 6. V0.1 — Núcleo financeiro

### Objetivo

Entregar a primeira versão funcional do EconomizaAi, permitindo cadastrar, organizar, consultar e persistir movimentações financeiras.

### Requisitos relacionados

- RF01 — Cadastrar receitas.
- RF02 — Cadastrar despesas.
- RF03 — Editar transações.
- RF04 — Excluir transações.
- RF05 — Categorizar transações.
- RF06 — Calcular saldo automaticamente.
- RF07 — Consultar histórico financeiro.
- RF08 — Armazenar dados localmente.
- RF09 — Filtrar por período e categoria.
- RF16 — Consultar dashboard financeiro.

### Backlog de implementação

| Tarefa | Descrição |
|---|---|
| T01 | Criar estrutura inicial de diretórios e arquivos. |
| T02 | Implementar tokens visuais e estilos globais. |
| T03 | Implementar layout global e navegação. |
| T04 | Implementar módulo de persistência. |
| T05 | Inicializar as 14 categorias predefinidas conforme `data-model.md`. |
| T06 | Implementar cadastro de receitas e despesas. |
| T07 | Implementar edição e exclusão de transações. |
| T08 | Implementar cálculos financeiros. |
| T09 | Implementar histórico e filtros. |
| T10 | Integrar indicadores do dashboard aos dados. |
| T11 | Executar testes e corrigir falhas. |
| T12 | Atualizar documentação e publicar release. |

### Situação da v0.1.0

T01–T11 integradas, com 155 testes aprovados por navegador em Chrome e Edge no ambiente local. A T12 inclui o monograma oficial, quatro capturas da aplicação, documentação e [notas de lançamento](release-notes-v0.1.0.md).

A [V0.1 está disponível no GitHub Pages](https://christiancode26.github.io/EconomizaAi/). O responsável validou em produção o dashboard, a identidade visual, o cadastro, a edição, a exclusão, a filtragem, a atualização dos indicadores e a persistência após recarregamento. As seções 18.11 e 18.12 do [plano de testes](test-plan.md) registram a preparação local e a validação pública, respectivamente.

A publicação da [primeira release no GitHub](https://github.com/christiancode26/EconomizaAi/releases/tag/v0.1.0), com a tag `v0.1.0`, concluiu a T12 e encerrou a V0.1.

### Entregáveis

- Interface principal responsiva.
- Dashboard integrado aos dados.
- CRUD de transações.
- Categorias predefinidas.
- Histórico financeiro.
- Filtros por categoria e período.
- Persistência utilizando LocalStorage.

### Critérios de conclusão

- Receitas e despesas podem ser cadastradas corretamente.
- Transações válidas podem ser editadas e excluídas.
- Categorias são compatíveis com o tipo financeiro.
- Valores inválidos são rejeitados.
- Datas futuras de transações são rejeitadas.
- O saldo global considera todas as transações, e o acumulado no dashboard inclui apenas as transações até o último dia do mês e ano selecionados, inclusive. Ambos admitem valores negativos.
- Os filtros apresentam resultados consistentes.
- Os dados permanecem após recarregar a aplicação.
- O dashboard representa os dados cadastrados.
- Os testes aplicáveis foram realizados.

### Exclusões desta entrega

Não implementar antecipadamente:

- Gráficos financeiros completos.
- Metas financeiras.
- Orçamentos.
- Contas a pagar.
- Notificações.
- Relatórios.
- Backup completo.
- Personalização avançada.

A estrutura de navegação poderá prever módulos futuros, desde que não apresente funcionalidades indisponíveis como concluídas.

## 7. V0.2 — Planejamento financeiro

### Objetivo

Ampliar o núcleo financeiro com ferramentas de análise, planejamento e organização personalizada.

### Requisitos relacionados

- RF10 — Apresentar gráficos financeiros.
- RF11 — Gerenciar metas financeiras.
- RF12 — Definir limites de gastos.
- RF17 — Gerenciar categorias personalizadas.
- RF18 — Pesquisar transações.
- RF19 — Filtrar transações por tipo.

### Atividades

- [ ] Implementar pesquisa por descrição.
- [ ] Implementar filtro por tipo.
- [ ] Implementar gerenciamento de categorias personalizadas.
- [ ] Implementar proteção de categorias predefinidas.
- [ ] Implementar validação dos relacionamentos de categorias.
- [ ] Implementar cadastro, edição e exclusão de metas.
- [ ] Implementar atualização manual do progresso.
- [ ] Implementar cálculos de progresso.
- [ ] Implementar orçamentos gerais.
- [ ] Implementar orçamentos por categoria.
- [ ] Implementar cálculo de consumo dos orçamentos.
- [ ] Implementar gráfico de fluxo financeiro.
- [ ] Implementar gráfico de despesas por categoria.
- [ ] Testar integração com o núcleo financeiro.
- [ ] Atualizar documentação.
- [ ] Publicar release V0.2.

### Critérios de conclusão

- Categorias personalizadas são gerenciadas sem comprometer referências existentes.
- Metas podem ser acompanhadas manualmente.
- O progresso das metas não altera o saldo.
- Orçamentos representam corretamente as despesas registradas.
- Orçamentos duplicados são rejeitados.
- Limites atingidos ou ultrapassados são identificados.
- Os gráficos correspondem aos dados financeiros.
- Pesquisa e filtros complementares funcionam corretamente.
- As funcionalidades da V0.1 permanecem operacionais.

A utilização de bibliotecas de gráficos deverá ser previamente justificada e autorizada.

## 8. V0.3 — Contas a pagar e notificações

### Objetivo

Permitir o gerenciamento de compromissos financeiros e disponibilizar avisos internos sobre vencimentos e limites de gastos.

### Requisitos relacionados

- RF22 — Cadastrar contas a pagar.
- RF23 — Editar e excluir contas a pagar.
- RF24 — Registrar pagamentos.
- RF25 — Consultar situação das contas.
- RF26 — Exibir notificações internas.

### Atividades

- [ ] Implementar cadastro de contas a pagar.
- [ ] Implementar edição e exclusão de contas pendentes.
- [ ] Implementar classificação por situação.
- [ ] Implementar filtro de contas.
- [ ] Implementar registro de pagamento.
- [ ] Implementar geração de despesa vinculada.
- [ ] Implementar prevenção de pagamentos duplicados.
- [ ] Implementar cancelamento de pagamento.
- [ ] Implementar proteção de transações vinculadas.
- [ ] Implementar identificação de contas vencidas.
- [ ] Implementar identificação de próximos vencimentos.
- [ ] Implementar integração com os orçamentos.
- [ ] Implementar central de notificações.
- [ ] Integrar próximas contas ao dashboard.
- [ ] Testar consistência das operações relacionadas.
- [ ] Atualizar documentação.
- [ ] Publicar release V0.3.

### Critérios de conclusão

- Contas pendentes não alteram o saldo.
- Cada pagamento gera exatamente uma despesa vinculada.
- Pagamentos duplicados são impedidos.
- O cancelamento de pagamento remove corretamente a despesa vinculada.
- Contas pagas são protegidas contra alterações indevidas.
- A situação das contas é calculada corretamente.
- Os avisos refletem vencimentos e limites de gastos.
- Os dados permanecem consistentes após recarregar a aplicação.
- As funcionalidades anteriores permanecem operacionais.

## 9. V0.4 — Relatórios e backup

### Objetivo

Disponibilizar mecanismos para exportação, análise e recuperação dos dados financeiros.

### Requisitos relacionados

- RF13 — Exportar relatórios em PDF.
- RF14 — Exportar transações em CSV.
- RF20 — Gerenciar backup JSON.

### Atividades

- [ ] Implementar seleção de período dos relatórios.
- [ ] Implementar resumo financeiro por período.
- [ ] Implementar preparação dos dados de exportação.
- [ ] Implementar exportação PDF.
- [ ] Implementar exportação CSV.
- [ ] Implementar exportação de backup JSON.
- [ ] Implementar validação da estrutura do backup.
- [ ] Implementar validação de relacionamentos.
- [ ] Implementar validação de versão do esquema.
- [ ] Implementar importação mediante confirmação.
- [ ] Implementar tratamento de arquivos inválidos.
- [ ] Testar recuperação dos dados exportados.
- [ ] Verificar consistência dos totais nos relatórios.
- [ ] Atualizar documentação.
- [ ] Publicar release V0.4.

### Critérios de conclusão

- Os relatórios respeitam os filtros e períodos aplicáveis.
- Os valores exportados correspondem aos dados da aplicação.
- O PDF possui apresentação legível.
- O CSV contém dados válidos.
- O backup representa o estado completo persistido.
- Backups incompatíveis ou inválidos são rejeitados.
- Falhas de importação não comprometem os dados existentes.
- A restauração de um backup válido preserva a integridade das entidades.

## 10. V0.5 — Personalização

### Objetivo

Completar as funcionalidades de configuração e personalização da experiência do usuário.

### Requisitos relacionados

- RF15 — Alternar tema visual.
- RF21 — Restaurar estado inicial.
- RF27 — Personalizar perfil local.

### Atividades

- [ ] Implementar tema escuro.
- [ ] Implementar alternância de tema.
- [ ] Persistir preferência visual.
- [ ] Implementar personalização do nome do perfil.
- [ ] Integrar nome personalizado ao cabeçalho e dashboard.
- [ ] Implementar restauração ao estado inicial.
- [ ] Implementar confirmação para restauração.
- [ ] Verificar integridade após restaurar os dados.
- [ ] Revisar consistência visual dos módulos.
- [ ] Testar os dois temas.
- [ ] Atualizar documentação.
- [ ] Publicar release V0.5.

### Critérios de conclusão

- Os temas claro e escuro são aplicados corretamente.
- A preferência visual permanece após recarregar a aplicação.
- O nome do perfil pode ser atualizado e persistido.
- A restauração exige confirmação.
- O sistema retorna ao estado inicial definido na RN29.
- Os componentes possuem consistência visual nos dois temas.

## 11. V1.0 — Lançamento oficial

### Objetivo

Consolidar todas as funcionalidades planejadas e publicar uma versão funcional, documentada e revisada do EconomizaAi.

### Atividades

- [ ] Validar os 27 requisitos funcionais.
- [ ] Verificar os 13 requisitos não funcionais.
- [ ] Verificar as 40 regras de negócio.
- [ ] Executar testes unitários aplicáveis.
- [ ] Executar testes de integração.
- [ ] Executar testes de interface.
- [ ] Executar testes de regressão.
- [ ] Testar responsividade em diferentes resoluções.
- [ ] Verificar acessibilidade.
- [ ] Verificar contraste dos temas.
- [ ] Revisar cálculos financeiros.
- [ ] Revisar tratamento de erros.
- [ ] Revisar segurança e privacidade.
- [ ] Revisar organização e qualidade do código.
- [ ] Remover elementos provisórios desnecessários.
- [ ] Otimizar recursos estáticos.
- [ ] Atualizar README.md.
- [ ] Adicionar imagens reais da aplicação.
- [ ] Documentar instruções de execução.
- [ ] Documentar limitações conhecidas.
- [ ] Publicar no GitHub Pages.
- [ ] Validar a aplicação publicada.
- [ ] Criar tag v1.0.0.
- [ ] Publicar release oficial.

### Critérios de conclusão

- Todos os requisitos da V1.0 atendidos.
- Regras de negócio implementadas corretamente.
- Testes aplicáveis aprovados.
- Ausência de problemas conhecidos que impeçam os fluxos principais.
- Documentação consistente com a implementação.
- Aplicação acessível no endereço publicado.
- Código-fonte versionado.
- Limitações explicitamente documentadas.
- Entrega aprovada pelo responsável pelo projeto.

## 12. Gerenciamento do backlog

O backlog deverá ser organizado utilizando GitHub Issues.

Cada Issue deverá possuir:

- Título objetivo.
- Descrição da tarefa.
- Contexto.
- Requisitos relacionados.
- Regras de negócio relacionadas.
- Escopo.
- Critérios de aceitação.
- Dependências, quando existentes.
- Milestone correspondente.

### 12.1. Labels sugeridas

| Label | Finalidade |
|---|---|
| feature | Nova funcionalidade |
| bug | Correção de problema |
| documentation | Documentação |
| frontend | Interface e apresentação |
| business-logic | Lógica de negócio |
| storage | Persistência |
| enhancement | Melhoria de funcionalidade |
| testing | Testes |
| accessibility | Acessibilidade |
| refactor | Refatoração |
| setup | Configuração inicial |
| priority-high | Prioridade alta |
| priority-medium | Prioridade média |
| priority-low | Prioridade baixa |

### 12.2. Milestones sugeridas

- Setup.
- V0.1 — Núcleo financeiro.
- V0.2 — Planejamento financeiro.
- V0.3 — Contas e notificações.
- V0.4 — Relatórios e backup.
- V0.5 — Personalização.
- V1.0 — Lançamento oficial.

Não estabelecer prazos arbitrários antes de avaliar a disponibilidade e a complexidade das tarefas.

## 13. Fluxo de desenvolvimento assistido por IA

Para cada tarefa:

1. Selecionar uma Issue do backlog.
2. Identificar requisitos e regras de negócio relacionados.
3. Criar uma branch específica.
4. Consultar a documentação relevante.
5. Solicitar a implementação ao Codex.
6. Revisar os arquivos modificados.
7. Compreender as decisões técnicas.
8. Executar os testes aplicáveis.
9. Solicitar correções quando necessário.
10. Validar os critérios de aceitação.
11. Realizar commit.
12. Abrir Pull Request.
13. Revisar e integrar as alterações.
14. Encerrar a Issue.

O agente não deverá introduzir funcionalidades não solicitadas ou modificar decisões estabelecidas sem autorização.

### Modelo de solicitação ao agente

```text
Implemente a tarefa descrita na Issue correspondente.

Consulte o AGENTS.md e a documentação relacionada.

Respeite a arquitetura, os requisitos e as regras de negócio.

Implemente apenas o escopo solicitado.

Execute os testes aplicáveis e apresente:

- Resumo das alterações.
- Arquivos modificados.
- Decisões técnicas.
- Resultados dos testes.
- Limitações identificadas.
- Sugestão de mensagem de commit.

Não execute commits ou pushes sem autorização.
```

## 14. Estratégia de branches

Manter a branch `main` como referência estável do projeto.

Criar branches específicas para implementação de funcionalidades, correções e documentação.

Exemplos:

```text
feat/project-structure
feat/design-system
feat/transaction-registration
feat/financial-dashboard
fix/balance-calculation
docs/update-roadmap
test/transaction-validation
```

Não introduzir uma estrutura complexa de branches sem necessidade.

As alterações deverão ser revisadas antes da integração à branch principal.

## 15. Versionamento

Utilizar versionamento semântico como referência.

Formato:

```text
MAJOR.MINOR.PATCH
```

- MAJOR: mudanças incompatíveis relevantes.
- MINOR: novas funcionalidades.
- PATCH: correções compatíveis.

### Releases publicadas e planejadas

| Tag | Entrega |
|---|---|
| v0.1.0 | Núcleo financeiro (publicada) |
| v0.2.0 | Planejamento financeiro |
| v0.3.0 | Contas e notificações |
| v0.4.0 | Relatórios e backup |
| v0.5.0 | Personalização |
| v1.0.0 | Lançamento oficial |

Versões intermediárias poderão receber correções, como `v0.1.1`.

A propriedade `versaoSchema` utilizada no armazenamento é independente da versão da aplicação.

## 16. Definition of Done

Uma tarefa somente poderá ser considerada concluída quando:

- [ ] O escopo solicitado foi implementado.
- [ ] Os critérios de aceitação foram atendidos.
- [ ] As regras de negócio foram respeitadas.
- [ ] A arquitetura foi preservada.
- [ ] O Design System foi respeitado.
- [ ] Os dados permanecem consistentes.
- [ ] Os testes aplicáveis foram executados.
- [ ] As limitações foram documentadas.
- [ ] A implementação foi revisada.
- [ ] A documentação relevante está atualizada.
- [ ] As alterações foram aprovadas pelo responsável.

Uma funcionalidade não testada não deverá ser apresentada como plenamente validada.

## 17. Evolução tecnológica futura

### V2.0 — Back-end e banco de dados

Tecnologias previstas:

- Node.js.
- API REST.
- PostgreSQL.

Possíveis entregas:

- Desenvolvimento de API.
- Migração de dados.
- Persistência remota.
- Autenticação real.
- Gerenciamento de usuários.
- Validação no servidor.
- Controle de acesso.

### V3.0 — Modernização do front-end

Tecnologias previstas:

- React.
- TypeScript.

Possíveis entregas:

- Componentização.
- Tipagem estática.
- Integração com API.
- Reutilização de componentes.
- Evolução da arquitetura de apresentação.

### V4.0 — Engenharia e automação

Tecnologias previstas:

- Docker.
- GitHub Actions.
- Ferramentas de testes automatizados.

Possíveis entregas:

- Conteinerização.
- Padronização de ambientes.
- Integração contínua.
- Automação de testes.
- Automação de publicação.

### V5.0 — Computação em nuvem

Plataforma prevista:

- AWS.

Possíveis entregas:

- Hospedagem da aplicação em nuvem.
- Implantação da API.
- Banco de dados gerenciado.
- Monitoramento.
- Segurança.
- Automação de infraestrutura.
- Otimização de custos.

As tecnologias e funcionalidades futuras deverão ser reavaliadas antes de cada evolução.

Não introduzir tecnologias de versões futuras antecipadamente sem necessidade justificada.

## 18. Gerenciamento de mudanças

Alterações no roadmap deverão considerar:

- Necessidade identificada.
- Justificativa.
- Prioridade.
- Dependências.
- Impacto nos requisitos.
- Impacto nas regras de negócio.
- Impacto na arquitetura.
- Impacto nas entregas planejadas.
- Aprovação do responsável.

O roadmap deverá ser atualizado continuamente para refletir o progresso real do projeto.

## 19. Histórico de revisões

| Versão | Descrição |
|---|---|
| 1.0 | Definição inicial das entregas, backlog, fluxo de desenvolvimento e evolução tecnológica. |

---

O EconomizaAi deverá evoluir de forma incremental, priorizando entregas funcionais, qualidade de software, produtividade e manutenção sustentável.
