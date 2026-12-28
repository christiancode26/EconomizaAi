# Regras de Negócio — EconomizaAi

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | EconomizaAi |
| Documento | Especificação de Regras de Negócio |
| Versão do documento | 1.0 |
| Versão-alvo do sistema | V1.0 |
| Responsável | Christian Rodrigues dos Santos |
| Status | Especificado — aguardando implementação e validação |

## 2. Introdução

Este documento estabelece as regras de negócio do EconomizaAi, definindo as condições, restrições, cálculos e comportamentos que deverão ser respeitados durante o desenvolvimento e a utilização do sistema.

As regras deverão ser aplicadas independentemente da interface, tecnologia de armazenamento ou arquitetura utilizada.

Este documento complementa a especificação de requisitos disponível em `docs/requirements.md` e deverá ser consultado antes da implementação ou alteração de funcionalidades.

## 3. Convenção de identificação

Cada regra de negócio será identificada pelo prefixo RN, seguido de um número sequencial.

Exemplo: RN01.

Os identificadores deverão ser preservados durante a evolução do projeto, garantindo rastreabilidade entre requisitos, implementações e testes.

## 4. Regras de transações financeiras

### RN01 — Identificação única

Toda transação financeira deverá possuir um identificador único, gerado no momento de seu cadastro.

O identificador deverá permanecer inalterado durante todo o ciclo de vida da transação.

**Requisitos relacionados:** RF01, RF02, RF03, RF04.

### RN02 — Informações obrigatórias

Toda transação deverá possuir:

- Identificador.
- Descrição.
- Valor monetário.
- Tipo.
- Categoria.
- Data.

A descrição não poderá ser vazia ou composta exclusivamente por espaços.

**Requisitos relacionados:** RF01, RF02, RF03.

### RN03 — Valor monetário positivo

O valor de uma transação deverá ser maior que zero.

Não serão permitidos valores negativos, iguais a zero ou inválidos.

O impacto financeiro será determinado pelo tipo da transação, e não pelo sinal do valor armazenado.

**Requisitos relacionados:** RF01, RF02, RF03.

### RN04 — Tipos de transação

Uma transação deverá pertencer exclusivamente a um dos seguintes tipos:

- Receita.
- Despesa.

Receitas representam entradas financeiras.

Despesas representam saídas financeiras.

**Requisitos relacionados:** RF01, RF02, RF19.

### RN05 — Compatibilidade de categoria

Toda transação deverá estar associada a uma categoria existente e compatível com seu tipo.

Uma receita não poderá utilizar uma categoria de despesa.

Uma despesa não poderá utilizar uma categoria de receita.

**Requisitos relacionados:** RF05, RF17.

### RN06 — Cálculo do saldo financeiro

O saldo global corresponde à diferença entre todas as receitas e despesas registradas, independentemente do período selecionado.

O saldo acumulado no dashboard corresponde à diferença entre todas as receitas e despesas registradas até o último dia do mês e ano selecionados, inclusive. O cálculo inclui todos os períodos anteriores e exclui transações posteriores ao fechamento do mês.

Ao alterar o mês ou o ano, recalcular o saldo acumulado e os indicadores mensais sem alterar o saldo global.

Contas a pagar pendentes, metas financeiras e limites de gastos não deverão alterar diretamente o saldo.

**Requisitos relacionados:** RF06, RF16.

### RN07 — Atualização dos indicadores

Os indicadores financeiros deverão ser recalculados após operações que alterem os dados utilizados em seus cálculos.

Essas operações incluem:

- Cadastro de transações.
- Edição de transações.
- Exclusão de transações.
- Registro de pagamentos.
- Cancelamento de pagamentos.
- Importação de backup.
- Restauração do sistema.

**Requisitos relacionados:** RF03, RF04, RF06, RF10, RF16, RF20, RF21, RF24.

### RN08 — Confirmação de exclusão

A exclusão de uma transação deverá exigir confirmação explícita do usuário.

Caso a operação seja cancelada, nenhuma informação deverá ser modificada.

Transações vinculadas a contas pagas deverão respeitar a RN40.

**Requisitos relacionados:** RF04.

### RN09 — Permissão de saldo negativo

O sistema deverá permitir que o saldo financeiro assuma valores negativos.

O cadastro de despesas não deverá ser bloqueado quando o valor da despesa superar o saldo disponível.

**Requisitos relacionados:** RF02, RF06.

### RN10 — Restrição de datas futuras

Transações financeiras não poderão possuir datas posteriores à data atual.

A comparação deverá considerar a data local do usuário, sem depender do horário UTC.

A restrição não se aplica às datas de vencimento de contas a pagar.

**Requisitos relacionados:** RF01, RF02, RF03.

### RN11 — Precisão monetária

Todos os valores monetários deverão ser representados internamente em centavos inteiros seguros.

Exemplos:

| Valor apresentado | Valor armazenado |
|---|---:|
| R$ 0,01 | 1 |
| R$ 10,50 | 1050 |
| R$ 150,99 | 15099 |
| R$ 1.500,00 | 150000 |

Os cálculos deverão utilizar os valores inteiros armazenados.

A conversão para reais deverá ocorrer na apresentação ou exportação dos dados.

Entradas com precisão superior a duas casas decimais deverão ser rejeitadas, evitando arredondamentos silenciosos.

**Requisitos relacionados:** RF01, RF02, RF06, RNF13.

## 5. Regras de categorias

### RN12 — Origem das categorias

O sistema deverá disponibilizar categorias financeiras predefinidas e permitir a criação de categorias personalizadas.

Cada categoria deverá possuir um tipo financeiro associado.

**Requisitos relacionados:** RF05, RF17.

### RN13 — Validação de categorias

Toda categoria deverá possuir um identificador único, um nome válido e um tipo financeiro.

O nome não poderá ser vazio ou composto exclusivamente por espaços.

**Requisitos relacionados:** RF17.

### RN14 — Restrição de duplicidade

Não será permitido cadastrar categorias com o mesmo nome e tipo financeiro.

A comparação deverá desconsiderar diferenças entre letras maiúsculas e minúsculas e espaços no início ou no final do nome.

Categorias com o mesmo nome poderão existir quando pertencerem a tipos financeiros diferentes.

**Requisitos relacionados:** RF17.

### RN15 — Integridade das categorias

Uma categoria vinculada a transações, contas a pagar ou orçamentos não poderá ser excluída diretamente.

O sistema deverá informar ao usuário a existência dos vínculos.

A exclusão somente poderá ocorrer após a resolução das referências existentes.

Categorias predefinidas não poderão ser editadas ou excluídas pelo usuário.

**Requisitos relacionados:** RF05, RF12, RF17, RF22.

## 6. Regras de metas financeiras

### RN16 — Valor-alvo positivo

Toda meta financeira deverá possuir um valor-alvo maior que zero.

Valores inválidos, negativos ou iguais a zero deverão ser rejeitados.

**Requisitos relacionados:** RF11.

### RN17 — Atualização manual do progresso

O valor acumulado de uma meta deverá ser atualizado manualmente pelo usuário.

O sistema não deverá transferir automaticamente valores do saldo financeiro para uma meta.

**Requisitos relacionados:** RF11.

### RN18 — Validação do valor acumulado

O valor acumulado de uma meta deverá ser maior ou igual a zero.

O valor acumulado poderá superar o valor-alvo.

**Requisitos relacionados:** RF11.

### RN19 — Cálculo do progresso

O progresso percentual de uma meta deverá ser calculado conforme a fórmula:

```text
Progresso (%) = (Valor acumulado / Valor-alvo) × 100
```

Uma meta será considerada atingida quando seu valor acumulado for igual ou superior ao valor-alvo.

A barra visual de progresso poderá ser limitada a 100%, sem modificar o valor acumulado real.

**Requisitos relacionados:** RF11.

### RN20 — Independência do saldo

O cadastro, a edição, a exclusão e a atualização do progresso de metas financeiras não deverão alterar automaticamente o saldo financeiro.

As metas possuem finalidade de planejamento e acompanhamento.

**Requisitos relacionados:** RF06, RF11.

## 7. Regras de orçamentos

### RN21 — Valor do limite

Todo orçamento deverá possuir um limite monetário maior que zero.

Valores negativos, iguais a zero ou inválidos deverão ser rejeitados.

**Requisitos relacionados:** RF12.

### RN22 — Orçamento mensal geral

O usuário poderá definir um limite geral de gastos para determinado mês e ano.

O consumo desse orçamento deverá considerar todas as despesas realizadas no período correspondente.

**Requisitos relacionados:** RF12.

### RN23 — Orçamento por categoria

O usuário poderá definir limites mensais específicos para categorias de despesa.

O consumo deverá considerar exclusivamente as despesas associadas à categoria e ao período correspondente.

Não será permitido criar orçamentos por categoria de receita.

**Requisitos relacionados:** RF12.

### RN24 — Unicidade dos orçamentos

O sistema deverá permitir:

- Um orçamento geral por mês e ano.
- Um orçamento por categoria de despesa para cada mês e ano.

Não deverão existir orçamentos duplicados para o mesmo período e escopo.

**Requisitos relacionados:** RF12.

### RN25 — Cálculo do consumo

O consumo de um orçamento deverá ser calculado com base nas despesas efetivamente registradas no período e escopo correspondentes.

```text
Consumo (%) = (Total de despesas / Valor do limite) × 100

Valor restante = Valor do limite - Total de despesas
```

O valor restante poderá ser negativo.

Contas a pagar pendentes não deverão ser contabilizadas como despesas realizadas.

**Requisitos relacionados:** RF12, RF24.

### RN26 — Limites informativos

Quando o consumo atingir ou ultrapassar o limite definido, o sistema deverá apresentar um aviso ao usuário.

O orçamento possui caráter informativo e não deverá impedir o cadastro de novas despesas.

**Requisitos relacionados:** RF02, RF12, RF26.

## 8. Regras de relatórios, backup e restauração

### RN27 — Consistência dos relatórios

Os relatórios financeiros deverão utilizar os dados efetivamente registrados no sistema.

As informações exportadas deverão respeitar o período e os filtros aplicáveis à operação.

Os totais apresentados deverão ser consistentes com os cálculos realizados pela aplicação.

**Requisitos relacionados:** RF09, RF13, RF14.

### RN28 — Validação de backup

Antes de importar um backup, o sistema deverá verificar:

- Se o arquivo contém JSON válido.
- Se a versão do esquema é compatível.
- Se a estrutura corresponde ao modelo de dados.
- Se os campos obrigatórios estão presentes.
- Se os valores e tipos são válidos.
- Se os identificadores são únicos.
- Se os relacionamentos entre entidades são válidos.
- Se as regras de negócio são respeitadas.

Arquivos inválidos deverão ser rejeitados.

A importação válida deverá exigir confirmação antes de substituir os dados existentes.

**Requisitos relacionados:** RF20.

### RN29 — Confirmação de restauração

A restauração do sistema ao estado inicial deverá exigir confirmação explícita.

Após confirmação, o sistema deverá:

- Remover transações.
- Remover metas financeiras.
- Remover orçamentos.
- Remover contas a pagar.
- Remover categorias personalizadas.
- Restaurar categorias predefinidas.
- Restaurar configurações iniciais.

Caso a operação seja cancelada, os dados deverão permanecer inalterados.

**Requisitos relacionados:** RF21.

### RN30 — Preservação dos dados

Falhas de validação, importação ou armazenamento não deverão provocar a exclusão automática dos dados existentes.

Operações que envolvam múltiplas entidades deverão ser validadas antes da persistência.

Caso o salvamento falhe, a aplicação não deverá apresentar a operação como concluída.

O sistema deverá informar o erro ao usuário e preservar o último estado salvo com sucesso, quando tecnicamente possível.

**Requisitos relacionados:** RF08, RF20, RF21, RNF05, RNF08.

## 9. Regras de contas a pagar

### RN31 — Informações obrigatórias

Toda conta a pagar deverá possuir:

- Identificador único.
- Descrição válida.
- Valor monetário positivo.
- Categoria de despesa existente.
- Data de vencimento válida.

**Requisitos relacionados:** RF22, RF23.

### RN32 — Data de vencimento

Contas a pagar poderão possuir datas de vencimento futuras, atuais ou anteriores à data atual.

A data de vencimento deverá ser uma data válida.

**Requisitos relacionados:** RF22, RF23, RF25.

### RN33 — Independência das contas pendentes

O cadastro de uma conta a pagar não deverá gerar automaticamente uma despesa.

Enquanto estiver pendente, a conta não deverá alterar o saldo financeiro ou o consumo dos orçamentos.

**Requisitos relacionados:** RF06, RF12, RF22.

### RN34 — Registro de pagamento

Ao confirmar o pagamento de uma conta, o sistema deverá gerar uma transação do tipo despesa.

A transação deverá utilizar a descrição, o valor e a categoria da conta correspondente.

A data da transação deverá representar a data efetiva do pagamento, respeitando a RN10.

A conta deverá ser vinculada à transação gerada.

O registro representa uma operação financeira manual e não um pagamento bancário real.

**Requisitos relacionados:** RF02, RF24.

### RN35 — Prevenção de pagamentos duplicados

Uma conta a pagar poderá possuir somente uma transação de pagamento vinculada.

Uma conta já paga não poderá gerar uma nova despesa de pagamento sem que o pagamento anterior seja desfeito.

**Requisitos relacionados:** RF24.

### RN36 — Identificação de contas vencidas

Uma conta será considerada vencida quando:

- Não possuir pagamento registrado.
- Sua data de vencimento for anterior à data atual.

Uma conta com vencimento na data atual não deverá ser considerada vencida.

**Requisitos relacionados:** RF25, RF26.

### RN37 — Identificação de próximos vencimentos

Uma conta pendente será considerada próxima do vencimento quando sua data de vencimento estiver entre a data atual e os próximos sete dias, inclusive.

O sistema deverá disponibilizar avisos internos sobre essas contas.

**Requisitos relacionados:** RF25, RF26.

### RN38 — Situação das contas pagas

Uma conta que possua uma transação de pagamento válida vinculada deverá ser considerada paga.

Contas pagas não deverão gerar avisos de vencimento, mesmo quando sua data de vencimento já tiver sido ultrapassada.

**Requisitos relacionados:** RF24, RF25, RF26.

## 10. Regras de perfil local

### RN39 — Validação do nome do usuário

O nome apresentado no perfil local deverá possuir conteúdo válido.

Não serão permitidos nomes vazios ou compostos exclusivamente por espaços.

A alteração deverá ser persistida nas configurações locais.

O perfil não representa uma conta autenticada.

**Requisitos relacionados:** RF27.

## 11. Integridade de pagamentos

### RN40 — Gerenciamento de pagamentos vinculados

Uma conta paga não poderá ser editada ou excluída diretamente.

Para realizar essas operações, o usuário deverá desfazer previamente o pagamento.

Ao desfazer um pagamento, o sistema deverá:

1. Solicitar confirmação.
2. Remover a transação de despesa vinculada.
3. Remover o vínculo entre a conta e a transação.
4. Restaurar a situação pendente da conta.
5. Recalcular os indicadores financeiros.
6. Atualizar orçamentos e notificações.
7. Persistir as alterações em conjunto.

Transações geradas pelo pagamento de contas não poderão ser editadas ou excluídas diretamente pelo módulo de transações.

O gerenciamento deverá ocorrer pelo módulo de contas a pagar.

O registro e o cancelamento de pagamentos deverão preservar a consistência entre as entidades relacionadas.

**Requisitos relacionados:** RF03, RF04, RF06, RF23, RF24, RF25, RF26.

## 12. Cálculos financeiros de referência

### Saldo global

```text
Saldo global = Todas as receitas registradas - Todas as despesas registradas
```

### Saldo acumulado no dashboard

```text
Data de corte = Último dia do mês e ano selecionados
Saldo acumulado = Soma das receitas com data <= data de corte - Soma das despesas com data <= data de corte
```

### Receitas mensais

```text
Receitas mensais = Soma das receitas do mês e ano selecionados
```

### Despesas mensais

```text
Despesas mensais = Soma das despesas do mês e ano selecionados
```

### Resultado mensal

```text
Resultado mensal = Receitas mensais - Despesas mensais
```

### Progresso de metas

```text
Progresso (%) = (Valor acumulado / Valor-alvo) × 100
```

### Consumo do orçamento

```text
Consumo (%) = (Despesas realizadas / Valor do limite) × 100
```

### Limite restante

```text
Limite restante = Valor do limite - Despesas realizadas
```

Os valores monetários deverão ser calculados em centavos inteiros.

Os indicadores percentuais poderão ser arredondados para apresentação visual, sem alterar os valores monetários originais.

## 13. Exemplos de comportamento esperado

### Cenário 01 — Cadastro de transações

| Operação | Valor | Saldo |
|---|---:|---:|
| Estado inicial | — | R$ 0,00 |
| Cadastro de receita | R$ 2.000,00 | R$ 2.000,00 |
| Cadastro de despesa | R$ 500,00 | R$ 1.500,00 |
| Cadastro de despesa | R$ 100,00 | R$ 1.400,00 |

### Cenário 02 — Saldo negativo

| Operação | Valor |
|---|---:|
| Saldo inicial | R$ 100,00 |
| Nova despesa | R$ 150,00 |
| Saldo final | -R$ 50,00 |

Resultado esperado: a despesa deverá ser registrada normalmente.

### Cenário 03 — Meta financeira

| Informação | Valor |
|---|---:|
| Valor-alvo | R$ 5.000,00 |
| Valor acumulado | R$ 2.000,00 |
| Progresso | 40% |

Resultado esperado: o saldo financeiro deverá permanecer inalterado após a atualização da meta.

### Cenário 04 — Orçamento ultrapassado

| Informação | Valor |
|---|---:|
| Limite mensal | R$ 800,00 |
| Despesas realizadas | R$ 900,00 |
| Consumo | 112,5% |
| Limite restante | -R$ 100,00 |

Resultado esperado: apresentar um aviso de limite ultrapassado, sem bloquear novas despesas.

### Cenário 05 — Pagamento de conta

| Operação | Saldo |
|---|---:|
| Saldo inicial | R$ 1.000,00 |
| Cadastro de conta de R$ 200,00 | R$ 1.000,00 |
| Confirmação do pagamento | R$ 800,00 |
| Cancelamento do pagamento | R$ 1.000,00 |

Resultado esperado: a despesa deverá existir somente enquanto o pagamento estiver registrado.

## 14. Matriz de rastreabilidade

| Módulo | Regras relacionadas |
|---|---|
| Transações | RN01–RN11, RN40 |
| Dashboard | RN06, RN07, RN09, RN11, RN33 |
| Categorias | RN12–RN15 |
| Metas financeiras | RN11, RN16–RN20 |
| Orçamentos | RN11, RN21–RN26, RN33 |
| Relatórios | RN11, RN27 |
| Persistência e backup | RN28–RN30, RN40 |
| Contas a pagar | RN11, RN15, RN31–RN38, RN40 |
| Notificações | RN26, RN36–RN38 |
| Configurações | RN29, RN30, RN39 |

## 15. Diretrizes de implementação

- Centralizar as validações na lógica de negócio.
- Não depender exclusivamente das validações dos formulários HTML.
- Reutilizar funções responsáveis por cálculos financeiros.
- Não duplicar regras entre diferentes módulos.
- Validar operações antes de modificar o estado persistido.
- Não armazenar indicadores calculados quando puderem ser obtidos dinamicamente.
- Utilizar mensagens de erro compreensíveis.
- Garantir consistência entre os dados apresentados e armazenados.
- Consultar os requisitos e o modelo de dados antes de alterar regras existentes.
- Criar testes para os comportamentos definidos neste documento.

## 16. Gerenciamento de alterações

Alterações nas regras de negócio deverão ser justificadas, documentadas e aprovadas pelo responsável pelo projeto.

Toda alteração deverá considerar seus impactos sobre:

- Requisitos funcionais.
- Requisitos não funcionais.
- Modelagem de dados.
- Arquitetura.
- Funcionalidades existentes.
- Persistência.
- Testes.
- Documentação.

Novas regras deverão receber identificadores sequenciais.

Os identificadores existentes não deverão ser reutilizados para regras diferentes.

## 17. Histórico de revisões

| Versão | Descrição |
|---|---|
| 1.0 | Consolidação inicial das 40 regras de negócio do EconomizaAi. |

---

Este documento constitui a referência de comportamento e integridade financeira do EconomizaAi V1.0.

Todas as implementações deverão respeitar as regras aqui estabelecidas.
