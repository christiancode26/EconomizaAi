# Modelagem de Dados — EconomizaAi

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | EconomizaAi |
| Documento | Especificação do Modelo de Dados |
| Versão do documento | 1.0 |
| Versão-alvo do sistema | V1.0 |
| Responsável | Christian Rodrigues dos Santos |
| Status | Especificado — aguardando implementação e validação |
| Persistência inicial | LocalStorage |
| Banco de dados futuro | PostgreSQL |

## 2. Introdução

Este documento estabelece a estrutura lógica dos dados utilizados pelo EconomizaAi, definindo entidades, atributos, tipos de dados, relacionamentos, restrições e mecanismos de persistência.

Embora a primeira versão utilize LocalStorage, a modelagem será baseada em princípios de bancos de dados relacionais, visando garantir consistência, organização, integridade e facilidade de evolução tecnológica.

Este documento complementa:

- `docs/requirements.md`
- `docs/business-rules.md`
- `AGENTS.md`

## 3. Objetivos da modelagem

- Organizar os dados financeiros de maneira estruturada.
- Evitar duplicação desnecessária de informações.
- Garantir integridade entre entidades.
- Padronizar os tipos de dados.
- Facilitar operações CRUD.
- Garantir precisão nos cálculos financeiros.
- Facilitar backup e restauração.
- Permitir evolução para um banco de dados relacional.
- Orientar agentes de desenvolvimento durante a implementação.

## 4. Convenções de modelagem

### 4.1. Identificadores

Todas as entidades deverão possuir identificadores únicos do tipo String.

Preferencialmente, utilizar UUIDs gerados por `crypto.randomUUID()` em ambientes compatíveis.

Os identificadores deverão permanecer inalterados durante o ciclo de vida dos registros.

### 4.2. Chaves

| Identificação | Significado |
|---|---|
| PK | Primary Key — chave primária |
| FK | Foreign Key — chave estrangeira |
| UNIQUE | Restrição de unicidade |
| NULL | Campo que pode não possuir valor |

Na primeira versão, essas restrições deverão ser garantidas pela lógica de negócio, pois o LocalStorage não possui mecanismos nativos de integridade referencial.

### 4.3. Tipos de dados

| Tipo lógico | JavaScript | PostgreSQL futuro |
|---|---|---|
| Identificador UUID | String | UUID |
| Texto | String | TEXT ou VARCHAR |
| Valor monetário | Number inteiro seguro | BIGINT |
| Número inteiro | Number | INTEGER |
| Booleano | Boolean | BOOLEAN |
| Data | String ISO | DATE |
| Valor ausente | null | NULL |

A correspondência com PostgreSQL representa uma referência para evolução futura, não uma implementação obrigatória da V1.0.

### 4.4. Valores monetários

Todos os valores monetários deverão ser armazenados em centavos inteiros seguros.

| Valor financeiro | Valor armazenado |
|---|---:|
| R$ 0,01 | 1 |
| R$ 10,50 | 1050 |
| R$ 250,99 | 25099 |
| R$ 1.500,00 | 150000 |

Os atributos monetários deverão possuir o sufixo `Centavos`.

Não armazenar símbolos monetários, separadores de milhares ou valores formatados.

A validação deverá garantir que os valores e os resultados das operações monetárias permaneçam dentro dos limites de representação segura do JavaScript.

### 4.5. Datas

As datas deverão ser armazenadas no formato:

```text
YYYY-MM-DD
```

Exemplo:

```text
2026-12-28
```

A apresentação ao usuário deverá seguir o padrão brasileiro:

```text
28/12/2026
```

As comparações deverão considerar a data local do usuário.

Datas inexistentes deverão ser rejeitadas.

### 4.6. Valores enumerados

Tipos financeiros permitidos:

```text
receita
despesa
```

Temas permitidos:

```text
claro
escuro
```

Valores diferentes dos definidos deverão ser rejeitados.

## 5. Entidades

O modelo inicial será composto pelas seguintes entidades:

| Entidade | Responsabilidade |
|---|---|
| Transacao | Representar movimentações financeiras. |
| Categoria | Classificar receitas e despesas. |
| Meta | Representar objetivos financeiros. |
| Orcamento | Representar limites mensais de gastos. |
| ContaPagar | Representar compromissos financeiros. |
| Configuracao | Armazenar preferências locais. |

## 6. Dicionário de dados

### 6.1. Entidade Transacao

Representa uma entrada ou saída financeira efetivamente registrada.

**Coleção:** `transacoes`

| Atributo | Tipo | Obrigatório | Restrição | Descrição |
|---|---|---|---|---|
| id | String | Sim | PK | Identificador único. |
| descricao | String | Sim | Não vazio | Descrição da movimentação. |
| valorCentavos | Number | Sim | Inteiro positivo seguro | Valor financeiro. |
| tipo | String | Sim | receita ou despesa | Tipo da movimentação. |
| data | String | Sim | Data válida e não futura | Data da transação. |
| categoriaId | String | Sim | FK | Identificador da categoria. |

#### Exemplo

```json
{
    "id": "a1b2c3d4-0001-4000-8000-000000000001",
    "descricao": "Salário mensal",
    "valorCentavos": 250000,
    "tipo": "receita",
    "data": "2026-12-01",
    "categoriaId": "cat-receita-salario"
}
```

#### Restrições

- O identificador deverá ser único.
- A descrição não poderá ser vazia.
- O valor deverá ser positivo.
- A data não poderá ser futura.
- A categoria deverá existir.
- O tipo deverá ser compatível com a categoria.
- Transações vinculadas a pagamentos deverão ser gerenciadas pelo módulo de contas a pagar.

#### Requisitos relacionados

RF01, RF02, RF03, RF04, RF05, RF06, RF07, RF09, RF18 e RF19.

#### Regras relacionadas

RN01–RN11 e RN40.

### 6.2. Entidade Categoria

Representa uma classificação utilizada para organizar informações financeiras.

**Coleção:** `categorias`

| Atributo | Tipo | Obrigatório | Restrição | Descrição |
|---|---|---|---|---|
| id | String | Sim | PK | Identificador único. |
| nome | String | Sim | Não vazio | Nome da categoria. |
| tipo | String | Sim | receita ou despesa | Tipo financeiro. |
| cor | String | Sim | Cor hexadecimal válida | Identificação visual. |
| predefinida | Boolean | Sim | true ou false | Indica se pertence às categorias iniciais. |

#### Exemplo

```json
{
    "id": "cat-despesa-alimentacao",
    "nome": "Alimentação",
    "tipo": "despesa",
    "cor": "#D5A24C",
    "predefinida": true
}
```

#### Restrições

- O identificador deverá ser único.
- O nome não poderá ser vazio.
- Não permitir nomes duplicados dentro do mesmo tipo financeiro.
- Desconsiderar espaços externos e diferenças entre maiúsculas e minúsculas na comparação de nomes.
- Categorias predefinidas deverão ser protegidas contra edição e exclusão.
- Categorias vinculadas a outras entidades não poderão ser excluídas diretamente.
- Alterações de tipo não poderão invalidar relacionamentos existentes.
- A cor deverá possuir formato hexadecimal de seis dígitos.

#### Requisitos relacionados

RF05 e RF17.

#### Regras relacionadas

RN05 e RN12–RN15.

### 6.3. Entidade Meta

Representa um objetivo financeiro acompanhado manualmente pelo usuário.

**Coleção:** `metas`

| Atributo | Tipo | Obrigatório | Restrição | Descrição |
|---|---|---|---|---|
| id | String | Sim | PK | Identificador único. |
| nome | String | Sim | Não vazio | Nome da meta. |
| valorAlvoCentavos | Number | Sim | Inteiro positivo seguro | Valor desejado. |
| valorAcumuladoCentavos | Number | Sim | Inteiro não negativo seguro | Valor acumulado. |
| dataLimite | String ou null | Não | Data válida | Prazo opcional. |

#### Exemplo

```json
{
    "id": "a1b2c3d4-0002-4000-8000-000000000002",
    "nome": "Reserva de emergência",
    "valorAlvoCentavos": 500000,
    "valorAcumuladoCentavos": 150000,
    "dataLimite": "2027-12-31"
}
```

#### Restrições

- O valor-alvo deverá ser positivo.
- O valor acumulado não poderá ser negativo.
- O valor acumulado poderá superar o valor-alvo.
- A atualização do progresso será manual.
- O progresso deverá ser calculado dinamicamente.
- A meta não deverá alterar o saldo financeiro.
- A data-limite poderá ser nula.

#### Requisitos relacionados

RF11.

#### Regras relacionadas

RN11 e RN16–RN20.

### 6.4. Entidade Orcamento

Representa um limite de gastos estabelecido para determinado mês e ano.

**Coleção:** `orcamentos`

| Atributo | Tipo | Obrigatório | Restrição | Descrição |
|---|---|---|---|---|
| id | String | Sim | PK | Identificador único. |
| categoriaId | String ou null | Não | FK | Categoria de despesa associada. |
| valorLimiteCentavos | Number | Sim | Inteiro positivo seguro | Limite financeiro. |
| mes | Number | Sim | Inteiro de 1 a 12 | Mês de referência. |
| ano | Number | Sim | Inteiro de 1 a 9999 | Ano de referência. |

#### Exemplo de orçamento geral

```json
{
    "id": "a1b2c3d4-0003-4000-8000-000000000003",
    "categoriaId": null,
    "valorLimiteCentavos": 200000,
    "mes": 12,
    "ano": 2026
}
```

#### Exemplo de orçamento por categoria

```json
{
    "id": "a1b2c3d4-0004-4000-8000-000000000004",
    "categoriaId": "cat-despesa-alimentacao",
    "valorLimiteCentavos": 60000,
    "mes": 12,
    "ano": 2026
}
```

#### Restrições

- O limite deverá ser positivo.
- O mês deverá estar entre 1 e 12.
- O ano deverá ser válido.
- Quando preenchida, a categoria deverá existir e ser do tipo despesa.
- Uma categoria nula representa um orçamento geral.
- Permitir somente um orçamento geral por mês e ano.
- Permitir somente um orçamento por categoria, mês e ano.
- O consumo deverá ser calculado dinamicamente.
- O orçamento não deverá impedir novas despesas.

#### Requisitos relacionados

RF12 e RF26.

#### Regras relacionadas

RN11 e RN21–RN26.

### 6.5. Entidade ContaPagar

Representa um compromisso financeiro que poderá ser registrado como pago.

**Coleção:** `contasPagar`

| Atributo | Tipo | Obrigatório | Restrição | Descrição |
|---|---|---|---|---|
| id | String | Sim | PK | Identificador único. |
| descricao | String | Sim | Não vazio | Descrição da conta. |
| valorCentavos | Number | Sim | Inteiro positivo seguro | Valor da conta. |
| dataVencimento | String | Sim | Data válida | Data de vencimento. |
| categoriaId | String | Sim | FK | Categoria de despesa. |
| transacaoId | String ou null | Não | FK, UNIQUE quando preenchido | Transação de pagamento. |

#### Exemplo de conta pendente

```json
{
    "id": "a1b2c3d4-0005-4000-8000-000000000005",
    "descricao": "Conta de internet",
    "valorCentavos": 12000,
    "dataVencimento": "2027-01-10",
    "categoriaId": "cat-despesa-moradia",
    "transacaoId": null
}
```

#### Exemplo de conta paga

```json
{
    "id": "a1b2c3d4-0005-4000-8000-000000000005",
    "descricao": "Conta de internet",
    "valorCentavos": 12000,
    "dataVencimento": "2027-01-10",
    "categoriaId": "cat-despesa-moradia",
    "transacaoId": "a1b2c3d4-0006-4000-8000-000000000006"
}
```

#### Transação correspondente ao pagamento

```json
{
    "id": "a1b2c3d4-0006-4000-8000-000000000006",
    "descricao": "Conta de internet",
    "valorCentavos": 12000,
    "tipo": "despesa",
    "data": "2027-01-10",
    "categoriaId": "cat-despesa-moradia"
}
```

Os exemplos de pagamento consideram uma operação realizada em 10/01/2027.

#### Restrições

- O valor deverá ser positivo.
- A descrição não poderá ser vazia.
- A categoria deverá existir e ser do tipo despesa.
- A data de vencimento poderá ser futura.
- Uma conta pendente deverá possuir `transacaoId` igual a null.
- Uma conta paga deverá possuir uma transação válida vinculada.
- Uma transação não poderá estar vinculada a mais de uma conta.
- A transação vinculada deverá ser do tipo despesa.
- A descrição, o valor e a categoria da transação deverão corresponder aos dados da conta.
- Contas pagas não poderão ser editadas ou excluídas diretamente.
- O pagamento deverá ser desfeito antes de alterações estruturais na conta.

#### Requisitos relacionados

RF22, RF23, RF24, RF25 e RF26.

#### Regras relacionadas

RN11, RN31–RN38 e RN40.

### 6.6. Entidade Configuracao

Representa as preferências locais do usuário.

**Objeto:** `configuracao`

| Atributo | Tipo | Obrigatório | Restrição | Descrição |
|---|---|---|---|---|
| id | String | Sim | PK | Identificador fixo na V1.0. |
| nomeUsuario | String | Sim | Não vazio | Nome apresentado na interface. |
| tema | String | Sim | claro ou escuro | Preferência visual. |

#### Exemplo

```json
{
    "id": "configuracao-001",
    "nomeUsuario": "Usuário",
    "tema": "claro"
}
```

#### Restrições

- Existirá somente um objeto de configuração.
- O identificador inicial deverá ser `configuracao-001`.
- O nome não poderá ser vazio.
- O tema deverá possuir um valor permitido.
- As preferências deverão permanecer após recarregar a aplicação.
- O perfil não representa uma conta autenticada.

#### Requisitos relacionados

RF15, RF21 e RF27.

#### Regras relacionadas

RN29, RN30 e RN39.

## 7. Relacionamentos e cardinalidades

### 7.1. Categoria e Transacao

Cardinalidade: 1:N.

- Uma categoria poderá classificar nenhuma ou várias transações.
- Cada transação deverá pertencer a exatamente uma categoria.

Chave estrangeira:

```text
Transacao.categoriaId → Categoria.id
```

### 7.2. Categoria e ContaPagar

Cardinalidade: 1:N.

- Uma categoria de despesa poderá classificar nenhuma ou várias contas.
- Cada conta deverá pertencer a exatamente uma categoria de despesa.

Chave estrangeira:

```text
ContaPagar.categoriaId → Categoria.id
```

### 7.3. Categoria e Orcamento

Cardinalidade: 0..1:N.

- Uma categoria de despesa poderá possuir nenhum ou vários orçamentos em períodos diferentes.
- Um orçamento poderá possuir uma categoria ou nenhuma categoria.
- A ausência de categoria representa um orçamento geral.

Chave estrangeira:

```text
Orcamento.categoriaId → Categoria.id
```

### 7.4. ContaPagar e Transacao

Cardinalidade: 0..1:0..1.

- Uma conta pendente não possui transação de pagamento.
- Uma conta paga possui exatamente uma transação vinculada.
- Uma transação comum poderá não possuir vínculo com contas.
- Uma transação de pagamento poderá estar vinculada a somente uma conta.

Chave estrangeira:

```text
ContaPagar.transacaoId → Transacao.id
```

## 8. Diagrama Entidade-Relacionamento

```mermaid
erDiagram
    CATEGORIA ||--o{ TRANSACAO : classifica
    CATEGORIA ||--o{ CONTA_PAGAR : classifica
    CATEGORIA o|--o{ ORCAMENTO : delimita
    CONTA_PAGAR o|--o| TRANSACAO : gera

    TRANSACAO {
        string id PK
        string descricao
        integer valorCentavos
        string tipo
        string data
        string categoriaId FK
    }

    CATEGORIA {
        string id PK
        string nome
        string tipo
        string cor
        boolean predefinida
    }

    META {
        string id PK
        string nome
        integer valorAlvoCentavos
        integer valorAcumuladoCentavos
        string dataLimite
    }

    ORCAMENTO {
        string id PK
        string categoriaId FK
        integer valorLimiteCentavos
        integer mes
        integer ano
    }

    CONTA_PAGAR {
        string id PK
        string descricao
        integer valorCentavos
        string dataVencimento
        string categoriaId FK
        string transacaoId FK
    }

    CONFIGURACAO {
        string id PK
        string nomeUsuario
        string tema
    }
```

## 9. Categorias predefinidas

As categorias predefinidas deverão ser disponibilizadas na inicialização do sistema.

### 9.1. Categorias de receita

| Identificador | Nome | Cor |
|---|---|---|
| cat-receita-salario | Salário | #087C60 |
| cat-receita-freelance | Freelance | #0D9488 |
| cat-receita-rendimentos | Rendimentos | #2563EB |
| cat-receita-presentes | Presentes | #9333EA |
| cat-receita-outras | Outras receitas | #64748B |

### 9.2. Categorias de despesa

| Identificador | Nome | Cor |
|---|---|---|
| cat-despesa-alimentacao | Alimentação | #D5A24C |
| cat-despesa-moradia | Moradia | #2563EB |
| cat-despesa-transporte | Transporte | #0891B2 |
| cat-despesa-educacao | Educação | #7C3AED |
| cat-despesa-saude | Saúde | #B94B50 |
| cat-despesa-lazer | Lazer | #DB2777 |
| cat-despesa-compras | Compras | #EA580C |
| cat-despesa-assinaturas | Assinaturas | #4F46E5 |
| cat-despesa-outras | Outras despesas | #64748B |

Todas as categorias iniciais deverão possuir `predefinida` igual a true.

Categorias criadas pelo usuário deverão possuir `predefinida` igual a false.

Os identificadores das categorias predefinidas deverão permanecer estáveis entre inicializações e restaurações.

## 10. Dados derivados

Informações que podem ser calculadas a partir dos registros existentes não deverão ser armazenadas de forma redundante.

| Informação | Origem |
|---|---|
| Saldo global | Todas as transações |
| Saldo acumulado no dashboard | Todas as transações até o último dia do mês e ano selecionados, inclusive |
| Receitas e despesas mensais | Transações do mês e ano selecionados, agrupadas por tipo |
| Total de receitas | Transações |
| Total de despesas | Transações |
| Resultado mensal | Receitas mensais menos despesas mensais |
| Gastos por categoria | Transações e categorias |
| Progresso das metas | Valor acumulado e valor-alvo |
| Consumo do orçamento | Orçamento e despesas |
| Limite restante | Orçamento e despesas |
| Situação da conta | Vencimento e transação vinculada |
| Data de pagamento | Data da transação vinculada |
| Notificações | Contas a pagar e orçamentos |
| Relatórios | Dados financeiros e filtros |

Essas informações deverão ser recalculadas quando necessário.

### 10.1. Situação das contas

A situação principal deverá ser determinada dinamicamente:

| Situação | Condição |
|---|---|
| Paga | Possui transação de pagamento válida. |
| Vencida | Não possui pagamento e o vencimento é anterior à data atual. |
| Pendente | Não possui pagamento e o vencimento é igual ou posterior à data atual. |

Uma conta pendente poderá receber a indicação adicional de próximo vencimento quando estiver dentro do intervalo definido na RN37.

### 10.2. Situação das metas

| Situação | Condição |
|---|---|
| Em andamento | Valor acumulado inferior ao valor-alvo. |
| Atingida | Valor acumulado igual ou superior ao valor-alvo. |

### 10.3. Situação dos orçamentos

| Situação | Condição |
|---|---|
| Dentro do limite | Despesas inferiores ao limite. |
| Limite atingido | Despesas iguais ao limite. |
| Limite ultrapassado | Despesas superiores ao limite. |

## 11. Estrutura de persistência

### 11.1. Chave de armazenamento

O sistema deverá utilizar inicialmente uma única chave no LocalStorage:

```text
economizaai_data
```

### 11.2. Estrutura geral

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

A estrutura acima representa o formato do documento persistido.

Durante a inicialização efetiva, a coleção `categorias` deverá ser preenchida com as categorias predefinidas da seção 9.

### 11.3. Estrutura dos campos principais

| Campo | Tipo | Descrição |
|---|---|---|
| versaoSchema | Number | Versão da estrutura de armazenamento. |
| transacoes | Array | Coleção de transações. |
| categorias | Array | Coleção de categorias. |
| metas | Array | Coleção de metas. |
| orcamentos | Array | Coleção de orçamentos. |
| contasPagar | Array | Coleção de contas. |
| configuracao | Object | Preferências locais. |

Todos os campos deverão estar presentes no documento persistido.

## 12. Inicialização do sistema

Quando não existir um estado previamente armazenado:

1. Criar a estrutura inicial.
2. Definir a versão do esquema.
3. Inicializar as coleções financeiras vazias.
4. Inserir as categorias predefinidas.
5. Criar o objeto de configuração padrão.
6. Validar a estrutura.
7. Persistir os dados iniciais.

Caso existam dados válidos, o sistema deverá carregá-los sem substituir seu conteúdo.

Caso existam dados inválidos ou corrompidos, o sistema deverá informar a falha e preservar o conteúdo armazenado, evitando uma restauração automática destrutiva.

## 13. Integridade dos dados

### 13.1. Integridade de entidades

Cada registro deverá possuir identificador único dentro de sua coleção.

Não deverão existir registros duplicados com o mesmo identificador.

### 13.2. Integridade referencial

Toda chave estrangeira preenchida deverá referenciar um registro existente na coleção correspondente.

Não deverão existir:

- Transações sem categorias válidas.
- Contas sem categorias válidas.
- Orçamentos associados a categorias inexistentes.
- Contas vinculadas a transações inexistentes.
- Múltiplas contas vinculadas à mesma transação.

### 13.3. Integridade financeira

As operações deverão respeitar:

- Valores monetários positivos quando exigidos.
- Valores inteiros seguros.
- Compatibilidade entre categorias e tipos financeiros.
- Restrições de datas.
- Unicidade dos orçamentos.
- Consistência entre pagamentos e transações.

### 13.4. Exclusão de registros

| Entidade | Comportamento |
|---|---|
| Transacao | Exclusão mediante confirmação, exceto quando vinculada a uma conta. |
| Categoria | Exclusão somente quando personalizada e sem vínculos. |
| Meta | Exclusão mediante confirmação. |
| Orcamento | Exclusão mediante confirmação. |
| ContaPagar | Exclusão somente quando pendente, mediante confirmação. |
| Configuracao | Não permitir exclusão direta. |

### 13.5. Operações relacionadas

O registro ou cancelamento de pagamentos deverá atualizar as coleções `transacoes` e `contasPagar` como uma única alteração lógica.

A operação deverá:

1. Preparar o novo estado.
2. Validar todas as alterações.
3. Serializar o documento completo.
4. Persistir o documento.
5. Atualizar o estado apresentado pela interface após o sucesso do salvamento.

Em caso de falha, o estado anterior deverá ser preservado, quando tecnicamente possível.

## 14. Backup e restauração

O backup JSON deverá representar a estrutura completa dos dados persistidos.

Antes de importar um backup, validar:

- Sintaxe JSON.
- Versão do esquema.
- Estrutura principal.
- Tipos dos atributos.
- Campos obrigatórios.
- Identificadores únicos.
- Valores monetários.
- Datas.
- Categorias predefinidas.
- Relacionamentos.
- Regras de negócio.

A substituição dos dados deverá ocorrer somente após validação completa e confirmação do usuário.

Um backup inválido não deverá modificar os dados existentes.

## 15. Versionamento do esquema

A propriedade `versaoSchema` identificará a versão da estrutura persistida.

A versão inicial será:

```json
{
    "versaoSchema": 1
}
```

Alterações incompatíveis na estrutura deverão ser acompanhadas de uma estratégia de migração.

As migrações deverão:

- Identificar a versão anterior.
- Validar os dados existentes.
- Converter os registros necessários.
- Preservar informações válidas.
- Validar o novo estado.
- Atualizar a versão somente após sucesso.
- Evitar perda silenciosa de informações.

Versões desconhecidas não deverão ser sobrescritas automaticamente.

A versão do esquema é independente da versão de lançamento da aplicação.

## 16. Evolução para PostgreSQL

Em uma versão futura, as entidades poderão ser convertidas em tabelas relacionais.

Possíveis correspondências:

| Entidade atual | Tabela futura |
|---|---|
| Transacao | transactions |
| Categoria | categories |
| Meta | goals |
| Orcamento | budgets |
| ContaPagar | bills |
| Configuracao | settings |

A migração poderá incorporar:

- Chaves primárias reais.
- Chaves estrangeiras.
- Restrições CHECK.
- Restrições UNIQUE.
- Índices.
- Transações de banco de dados.
- Migrações versionadas.
- Autenticação.
- Relacionamentos com usuários.
- Controle de acesso.

Identificadores fixos das categorias e configurações deverão ser convertidos ou mapeados caso a futura implementação utilize exclusivamente UUIDs.

A unicidade dos orçamentos gerais deverá receber tratamento específico para valores nulos no PostgreSQL.

A modelagem futura deverá ser revisada antes da implementação de múltiplos usuários.

Nenhuma dessas tecnologias deverá ser introduzida antecipadamente na V1.0.

## 17. Matriz de rastreabilidade

| Entidade | Requisitos principais | Regras principais |
|---|---|---|
| Transacao | RF01–RF07, RF09, RF18, RF19 | RN01–RN11, RN40 |
| Categoria | RF05, RF17 | RN12–RN15 |
| Meta | RF11 | RN16–RN20 |
| Orcamento | RF12, RF26 | RN21–RN26 |
| ContaPagar | RF22–RF26 | RN31–RN38, RN40 |
| Configuracao | RF15, RF21, RF27 | RN29, RN30, RN39 |

As regras de precisão monetária, persistência e integridade deverão ser aplicadas transversalmente às entidades pertinentes.

## 18. Diretrizes de implementação

- Centralizar o acesso ao LocalStorage.
- Separar armazenamento e lógica de negócio.
- Validar registros antes da persistência.
- Evitar duplicação de informações.
- Calcular indicadores dinamicamente.
- Preservar a integridade referencial.
- Utilizar dados fictícios em testes e demonstrações.
- Não armazenar credenciais ou informações bancárias sensíveis.
- Não adicionar atributos sem justificativa técnica.
- Atualizar a documentação quando houver mudanças autorizadas.
- Criar testes para operações de persistência e integridade.

## 19. Histórico de revisões

| Versão | Descrição |
|---|---|
| 1.0 | Modelagem inicial das seis entidades, relacionamentos, restrições e estrutura de persistência. |

---

Este documento constitui a referência oficial da estrutura de dados do EconomizaAi V1.0.

Todas as implementações deverão respeitar a modelagem estabelecida, garantindo consistência, integridade e capacidade de evolução.
