# Especificação de Requisitos — EconomizaAi

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | EconomizaAi |
| Documento | Especificação de Requisitos de Software |
| Versão do documento | 1.0 |
| Versão-alvo do sistema | V1.0 |
| Responsável | Christian Rodrigues dos Santos |
| Status | Especificado — aguardando implementação e validação |

## 2. Introdução

Este documento apresenta os requisitos funcionais e não funcionais do EconomizaAi, estabelecendo o escopo, as funcionalidades, as restrições e os critérios de aceitação da primeira versão do sistema.

O documento deverá servir como referência para o desenvolvimento, a revisão de código, os testes, a manutenção e a implementação assistida por inteligência artificial.

## 3. Objetivo do sistema

O EconomizaAi tem como objetivo disponibilizar uma aplicação web de gerenciamento financeiro pessoal, permitindo que o usuário controle suas receitas, despesas, compromissos financeiros, metas de economia e limites de gastos.

O sistema deverá apresentar informações financeiras de maneira organizada, intuitiva, acessível e visualmente clara.

Sua arquitetura deverá permitir evolução incremental para uma aplicação Full-Stack.

## 4. Público-alvo

Pessoas que desejam:

- Organizar suas finanças pessoais.
- Acompanhar receitas e despesas.
- Controlar gastos mensais.
- Planejar objetivos financeiros.
- Gerenciar compromissos financeiros.
- Visualizar informações financeiras consolidadas.

## 5. Escopo do sistema

### 5.1. Funcionalidades incluídas

- Dashboard financeiro.
- Gerenciamento de transações.
- Gerenciamento de categorias.
- Histórico financeiro.
- Gráficos e indicadores.
- Metas financeiras.
- Orçamentos mensais.
- Contas a pagar.
- Notificações internas.
- Relatórios financeiros.
- Backup e restauração.
- Personalização da interface.
- Persistência local de dados.

### 5.2. Funcionalidades fora do escopo da V1.0

- Autenticação real de usuários.
- Gerenciamento de múltiplos usuários.
- Integração com instituições financeiras.
- Open Finance.
- Realização de pagamentos bancários.
- Sincronização entre dispositivos.
- Armazenamento remoto.
- Aplicativo móvel nativo.
- Recomendações financeiras por inteligência artificial.
- Integração com APIs financeiras externas.

Essas funcionalidades poderão ser avaliadas em versões futuras.

## 6. Classificação de prioridades

| Prioridade | Descrição |
|---|---|
| Alta | Funcionalidade essencial para o funcionamento do núcleo financeiro. |
| Média | Funcionalidade complementar relevante para a experiência do usuário. |
| Baixa | Funcionalidade de personalização ou conveniência. |

## 7. Requisitos funcionais

### 7.1. Gerenciamento financeiro

| ID | Requisito | Descrição | Prioridade |
|---|---|---|---|
| RF01 | Cadastrar receitas | Permitir o registro de entradas financeiras com descrição, valor, categoria e data. | Alta |
| RF02 | Cadastrar despesas | Permitir o registro de saídas financeiras com descrição, valor, categoria e data. | Alta |
| RF03 | Editar transações | Permitir a alteração de informações de transações existentes, respeitando as regras de negócio. | Alta |
| RF04 | Excluir transações | Permitir a exclusão de transações mediante confirmação. | Alta |
| RF05 | Categorizar transações | Permitir a associação de receitas e despesas a categorias compatíveis. | Alta |
| RF06 | Calcular saldo automaticamente | Calcular o saldo global de todas as transações e o saldo acumulado do dashboard conforme a RN06. | Alta |
| RF07 | Consultar histórico financeiro | Disponibilizar uma listagem das transações realizadas. | Alta |
| RF08 | Armazenar dados localmente | Persistir as informações financeiras utilizando LocalStorage. | Alta |
| RF09 | Filtrar transações | Permitir a filtragem do histórico por período e categoria. | Alta |

### 7.2. Visualização e planejamento financeiro

| ID | Requisito | Descrição | Prioridade |
|---|---|---|---|
| RF10 | Visualizar gráficos financeiros | Apresentar gráficos de receitas, despesas, evolução financeira e distribuição de gastos por categoria. | Média |
| RF11 | Gerenciar metas financeiras | Permitir cadastrar, editar, excluir e acompanhar metas de economia com progresso atualizado manualmente. | Média |
| RF12 | Definir limites de gastos | Permitir estabelecer limites mensais gerais e por categoria de despesa. | Média |
| RF13 | Exportar relatórios em PDF | Permitir a geração de relatórios financeiros em PDF conforme o período selecionado. | Média |
| RF14 | Exportar dados em CSV | Permitir a exportação das transações financeiras em formato CSV. | Média |
| RF15 | Alternar tema visual | Permitir a alternância entre os temas claro e escuro. | Baixa |
| RF16 | Consultar dashboard | Apresentar saldo acumulado, receitas, despesas e resultado mensais para o mês e ano selecionados, além das transações recentes. | Alta |

### 7.3. Gerenciamento complementar

| ID | Requisito | Descrição | Prioridade |
|---|---|---|---|
| RF17 | Gerenciar categorias personalizadas | Permitir cadastrar, editar e excluir categorias personalizadas, respeitando os relacionamentos existentes. | Média |
| RF18 | Pesquisar transações | Permitir localizar transações por meio de suas descrições. | Média |
| RF19 | Filtrar por tipo | Permitir filtrar transações por receita ou despesa. | Média |
| RF20 | Gerenciar backup JSON | Permitir exportar e importar os dados do sistema em formato JSON. | Média |
| RF21 | Restaurar estado inicial | Permitir restaurar o sistema ao estado inicial mediante confirmação explícita. | Baixa |

### 7.4. Contas a pagar e notificações

| ID | Requisito | Descrição | Prioridade |
|---|---|---|---|
| RF22 | Cadastrar contas a pagar | Permitir registrar compromissos financeiros com descrição, valor, categoria e data de vencimento. | Média |
| RF23 | Editar e excluir contas a pagar | Permitir alterar ou excluir contas pendentes, respeitando as regras de negócio. | Média |
| RF24 | Registrar pagamentos | Permitir marcar uma conta como paga, gerar a despesa correspondente e desfazer o pagamento quando necessário. | Média |
| RF25 | Consultar situação das contas | Apresentar contas pendentes, próximas do vencimento, vencidas e pagas. | Média |
| RF26 | Exibir notificações internas | Apresentar avisos relacionados a vencimentos de contas e limites de gastos. | Média |
| RF27 | Personalizar perfil local | Permitir alterar o nome apresentado no perfil local do usuário. | Baixa |

## 8. Requisitos não funcionais

| ID | Requisito | Descrição |
|---|---|---|
| RNF01 | Responsividade | A interface deverá adaptar-se a dispositivos desktop, tablet e celular. |
| RNF02 | Usabilidade e acessibilidade | A interface deverá ser intuitiva, legível, acessível por teclado e apresentar contraste adequado. |
| RNF03 | Validação de dados | O sistema deverá validar as informações fornecidas antes de realizar operações. |
| RNF04 | Modularização | O código deverá ser organizado em módulos com responsabilidades bem definidas. |
| RNF05 | Persistência | Os dados deverão permanecer disponíveis após o recarregamento ou fechamento da página, desde que o armazenamento local seja preservado. |
| RNF06 | Compatibilidade | O sistema deverá funcionar nas versões modernas dos principais navegadores web. |
| RNF07 | Documentação | O projeto deverá possuir documentação técnica organizada e disponibilizada no GitHub. |
| RNF08 | Tratamento de erros | O sistema deverá tratar falhas e apresentar mensagens compreensíveis ao usuário. |
| RNF09 | Privacidade e demonstração | O desenvolvimento, os testes e as demonstrações deverão utilizar dados fictícios, sem informações financeiras sensíveis. |
| RNF10 | Localização | A interface deverá utilizar português brasileiro, moeda BRL e formatação de datas adequada ao público brasileiro. |
| RNF11 | Versionamento | O código-fonte e a documentação deverão ser versionados utilizando Git e GitHub. |
| RNF12 | Desacoplamento da persistência | O acesso ao armazenamento deverá ser separado da lógica de negócio, facilitando a futura integração com uma API. |
| RNF13 | Precisão monetária | Os valores monetários deverão ser representados internamente em centavos inteiros seguros, evitando imprecisões em cálculos financeiros. |

## 9. Critérios de aceitação dos requisitos funcionais

| ID | Critério de aceitação |
|---|---|
| RF01 | Uma receita válida deverá ser registrada, aparecer no histórico e aumentar o saldo financeiro pelo valor correspondente. |
| RF02 | Uma despesa válida deverá ser registrada, aparecer no histórico e reduzir o saldo financeiro pelo valor correspondente. |
| RF03 | Uma transação editável deverá apresentar os dados atualizados no histórico, na persistência e nos indicadores financeiros. |
| RF04 | Após confirmação, uma transação que possa ser excluída deverá ser removida do histórico e os indicadores deverão ser recalculados. |
| RF05 | Cada transação deverá estar associada a uma categoria existente e compatível com seu tipo. |
| RF06 | O saldo global deverá incluir todas as receitas menos todas as despesas registradas, independentemente do período selecionado. Ambos os saldos poderão ser negativos. |
| RF07 | O histórico deverá apresentar as transações registradas com descrição, valor, categoria, tipo e data. |
| RF08 | Os dados salvos deverão permanecer disponíveis após recarregar a aplicação. |
| RF09 | Os filtros deverão apresentar somente as transações correspondentes ao período e à categoria selecionados, permitindo remover os filtros. |
| RF10 | Os gráficos deverão representar corretamente os dados financeiros do período correspondente e ser atualizados quando esses dados forem alterados. |
| RF11 | O usuário deverá conseguir gerenciar metas e atualizar manualmente o valor acumulado, visualizando o progresso sem alterar o saldo financeiro. |
| RF12 | O usuário deverá conseguir definir limites mensais gerais e por categoria, acompanhando o consumo e recebendo avisos quando forem atingidos ou ultrapassados. |
| RF13 | O sistema deverá gerar um arquivo PDF legível contendo informações financeiras correspondentes ao período selecionado. |
| RF14 | O sistema deverá gerar um arquivo CSV válido contendo as transações correspondentes aos filtros aplicáveis. |
| RF15 | O usuário deverá conseguir alternar entre os temas claro e escuro, mantendo sua preferência após recarregar a página. |
| RF16 | O dashboard deverá exibir as transações recentes e acumular receitas menos despesas até o último dia do mês e ano selecionados, incluindo períodos anteriores e excluindo os posteriores. Receitas e despesas mensais deverão somar apenas os lançamentos do mês e ano selecionados. O resultado mensal deverá ser a diferença entre essas receitas e despesas. |
| RF17 | O usuário deverá conseguir gerenciar categorias personalizadas sem gerar duplicidades ou referências inválidas. |
| RF18 | A pesquisa deverá retornar as transações cuja descrição corresponda ao termo informado, independentemente de letras maiúsculas ou minúsculas. |
| RF19 | O filtro por tipo deverá apresentar somente receitas, somente despesas ou todas as transações, conforme a seleção. |
| RF20 | O sistema deverá exportar um backup JSON e permitir restaurar backups válidos, rejeitando arquivos inválidos sem comprometer os dados existentes. |
| RF21 | Após confirmação, o sistema deverá remover os dados personalizados e restaurar as categorias e configurações iniciais. |
| RF22 | Uma conta válida deverá ser cadastrada e apresentada na listagem de contas pendentes, sem alterar o saldo. |
| RF23 | Contas pendentes deverão poder ser editadas e excluídas, preservando a integridade dos dados. |
| RF24 | O registro de pagamento deverá gerar exatamente uma despesa vinculada à conta. Ao desfazer o pagamento, a despesa deverá ser removida e a conta deverá retornar ao estado pendente. |
| RF25 | As contas deverão apresentar situação consistente com sua data de vencimento e seu estado de pagamento. |
| RF26 | As notificações deverão refletir os vencimentos de contas pendentes e os limites de gastos atingidos ou ultrapassados. |
| RF27 | O nome personalizado deverá aparecer no perfil local e permanecer disponível após recarregar a aplicação. |

## 10. Critérios de verificação dos requisitos não funcionais

| ID | Método de verificação |
|---|---|
| RNF01 | Testar a interface em diferentes larguras de tela e verificar a ausência de cortes ou rolagem horizontal indevida. |
| RNF02 | Verificar navegação por teclado, foco visível, associação de labels, contraste e compreensão das informações sem depender exclusivamente de cores. |
| RNF03 | Testar campos vazios, valores inválidos, datas incorretas e referências inexistentes. |
| RNF04 | Revisar a organização dos arquivos, funções e responsabilidades dos módulos. |
| RNF05 | Salvar dados, recarregar a página e verificar sua recuperação. |
| RNF06 | Executar os principais fluxos em Chrome, Edge, Firefox e Safari, conforme disponibilidade. |
| RNF07 | Verificar a existência e a consistência dos documentos técnicos no repositório. |
| RNF08 | Simular falhas de armazenamento, importação inválida e operações incorretas. |
| RNF09 | Revisar os dados de demonstração e verificar a ausência de informações sensíveis e credenciais. |
| RNF10 | Verificar os textos da interface, a formatação monetária e a apresentação das datas. |
| RNF11 | Verificar o histórico de commits e o versionamento dos arquivos. |
| RNF12 | Confirmar que as operações de armazenamento estão centralizadas no módulo de persistência. |
| RNF13 | Testar operações monetárias com valores decimais, centavos e limites de representação numérica. |

## 11. Matriz de rastreabilidade por módulo

| Módulo | Requisitos funcionais relacionados |
|---|---|
| Dashboard | RF06, RF10, RF16 |
| Transações | RF01, RF02, RF03, RF04, RF05, RF07, RF09, RF18, RF19 |
| Categorias | RF05, RF17 |
| Metas financeiras | RF11 |
| Orçamentos | RF12 |
| Relatórios | RF13, RF14 |
| Contas a pagar | RF22, RF23, RF24, RF25 |
| Notificações | RF26 |
| Configurações | RF15, RF21, RF27 |
| Persistência e backup | RF08, RF20, RF21 |

Os requisitos não funcionais deverão ser aplicados transversalmente aos módulos pertinentes.

## 12. Distribuição dos requisitos por versão

| Versão | Entrega | Requisitos |
|---|---|---|
| V0.1 | Núcleo financeiro | RF01–RF09, RF16 |
| V0.2 | Planejamento financeiro | RF10–RF12, RF17–RF19 |
| V0.3 | Contas e notificações | RF22–RF26 |
| V0.4 | Relatórios e backup | RF13, RF14, RF20 |
| V0.5 | Personalização | RF15, RF21, RF27 |
| V1.0 | Lançamento oficial | Validação de todos os requisitos |

Os requisitos não funcionais deverão ser considerados desde o início do desenvolvimento.

## 13. Restrições técnicas

A primeira versão deverá utilizar:

- HTML5.
- CSS3.
- JavaScript puro.
- LocalStorage.
- JSON.
- APIs nativas do navegador.

A utilização de bibliotecas externas deverá ser tecnicamente justificada e previamente autorizada.

Não deverão ser introduzidos frameworks, servidores back-end ou bancos de dados relacionais sem autorização.

A aplicação deverá ser compatível com hospedagem estática.

## 14. Premissas e limitações

- A primeira versão será destinada a um único perfil local.
- Não haverá autenticação real.
- Os dados serão armazenados no navegador.
- Os dados poderão ser perdidos caso o armazenamento do navegador seja apagado.
- Não haverá sincronização automática entre dispositivos.
- As notificações serão internas à aplicação.
- Os pagamentos serão registros financeiros manuais, não operações bancárias reais.
- O sistema não deverá ser utilizado como armazenamento seguro de informações financeiras sensíveis.

## 15. Gerenciamento de mudanças

Qualquer alteração nos requisitos deverá considerar:

1. Identificação do requisito afetado.
2. Justificativa da alteração.
3. Impacto sobre as regras de negócio.
4. Impacto sobre a arquitetura e a modelagem.
5. Impacto sobre funcionalidades existentes.
6. Impacto sobre testes e documentação.
7. Aprovação do responsável pelo projeto.

Os identificadores dos requisitos deverão ser preservados para garantir rastreabilidade.

Novos requisitos deverão receber identificadores sequenciais.

## 16. Histórico de revisões

| Versão | Descrição |
|---|---|
| 1.0 | Consolidação inicial dos 27 requisitos funcionais e 13 requisitos não funcionais. |

---

Este documento constitui a referência de requisitos do EconomizaAi V1.0 e deverá permanecer consistente com as regras de negócio, a arquitetura, a modelagem de dados e o comportamento da aplicação.
