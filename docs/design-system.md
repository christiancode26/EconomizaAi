# Design System — EconomizaAi

## 1. Identificação do documento

| Informação | Descrição |
|---|---|
| Projeto | EconomizaAi |
| Documento | Especificação de Design System |
| Versão do documento | 1.0 |
| Versão-alvo do sistema | V1.0 |
| Responsável | Christian Rodrigues dos Santos |
| Status | Referência visual — aguardando implementação e testes |
| Ferramenta de prototipação | Figma Make |

## 2. Introdução

Este documento estabelece os padrões visuais, componentes e diretrizes de experiência do usuário do EconomizaAi.

O objetivo é garantir consistência visual, responsividade, acessibilidade, reutilização de componentes e fidelidade ao protótipo desenvolvido no Figma.

## 3. Referências visuais

- [Protótipo publicado](https://clone-cedar-25933516.figma.site/)
- [Projeto no Figma Make](https://www.figma.com/make/x7lTkjTWmJawuNDfZQUtgM/Dashboard-Financeiro-EconomizaAi)

A interface deverá preservar a identidade visual do protótipo.

Em caso de divergência funcional, deverão prevalecer os requisitos, as regras de negócio e a modelagem de dados estabelecidos na documentação técnica.

O código gerado pelo Figma Make deverá servir como referência, não como implementação obrigatória.

A aplicação deverá respeitar a stack tecnológica autorizada no AGENTS.md.

## 4. Princípios de design

- Simplicidade.
- Modernidade.
- Consistência visual.
- Clareza das informações financeiras.
- Acessibilidade.
- Responsividade.
- Facilidade de utilização.
- Feedback visual.
- Prevenção de erros.
- Reutilização de componentes.

Evitar elementos decorativos excessivos e informações que não contribuam para a experiência do usuário.

## 5. Identidade visual

### 5.1. Nome

EconomizaAi.

### 5.2. Logotipo

A identidade visual deverá utilizar o monograma circular personalizado com as iniciais EA, desenvolvido como referência para o projeto.

O logotipo deverá:

- Preservar suas proporções originais.
- Manter legibilidade em diferentes tamanhos.
- Possuir contraste adequado.
- Ser utilizado no menu lateral.
- Possuir uma versão adequada para favicon.
- Ser compatível com os temas claro e escuro.

Na V0.1, o [monograma oficial EA](../assets/images/logo-economizaai.png) substitui o símbolo do protótipo. O mesmo PNG quadrado de 1254 × 1254 px é usado no favicon e no menu lateral, sem alteração no desenho. No menu, o símbolo ocupa 40 × 40 px e fica centralizado verticalmente ao lado de EconomizaAi, com o espaçamento `--space-sm`. O nome preserva a tipografia e o destaque de “Ai”. A imagem usa `alt=""` porque o texto adjacente já identifica a aplicação.

### 5.3. Paleta de cores — tema claro

| Token CSS | Cor | Finalidade |
|---|---|---|
| --color-primary | #087655 | Ações principais |
| --color-sidebar | #0D1C30 | Menu lateral |
| --color-banner | #11243B | Banner principal |
| --color-nav-active | #1A3A3D | Fundo do item ativo |
| --color-accent | #A2F0D0 | Destaques de navegação |
| --color-nav-text | #C2CEDE | Texto do menu |
| --color-background | #F4F7F6 | Fundo da aplicação |
| --color-surface | #FFFFFF | Superfícies |
| --color-text | #111E32 | Texto principal |
| --color-text-muted | #526174 | Texto secundário |
| --color-border | #E3EAE8 | Bordas de componentes |
| --color-input-border | #C7D4D0 | Bordas de formulários |

### 5.4. Paleta de cores — tema escuro

| Token CSS | Cor | Finalidade |
|---|---|---|
| --color-primary | #087655 | Ações principais |
| --color-background | #101B2A | Fundo da aplicação |
| --color-surface | #19283A | Superfícies |
| --color-text | #EDF4FA | Texto principal |
| --color-text-muted | #BAC9D7 | Texto secundário |
| --color-border | #304458 | Bordas de componentes |
| --color-input-border | #5B7084 | Bordas de formulários |

O menu lateral deverá manter sua identidade azul-marinho em ambos os temas.

### 5.5. Cores semânticas

| Finalidade | Cor inicial de referência |
|---|---|
| Sucesso | #087655 |
| Erro | #B94B50 |
| Alerta | #D5A24C |
| Informação | #2563EB |

Os valores semânticos deverão ser ajustados quando necessário para garantir contraste adequado em ambos os temas.

As cores não deverão ser utilizadas como único mecanismo de comunicação de estados ou informações.

As cores das categorias deverão respeitar o modelo de dados definido em `docs/data-model.md`.

### 5.6. Contraste de campos e alertas no tema claro

As decisões da T02 preservam todos os tokens da paleta oficial e seguem os critérios de contraste da WCAG 2.2 AA.

- **Campos de formulário (critério 1.4.11).** Quando o contorno for necessário para identificar o campo, utilizar `#526174` se a borda padrão não atingir 3:1 em relação ao fundo adjacente. Sobre branco, `#C7D4D0` oferece apenas 1,53:1, enquanto `#526174` alcança 6,32:1.
- **Indicadores de alerta (critério 1.4.3).** Utilizar `#D5A24C` como fundo e `#111E32` no texto que identifica o alerta. Essa combinação oferece contraste de 7,25:1, acima do mínimo de 4,5:1 para texto comum. O amarelo como texto sobre branco alcançaria apenas 2,31:1.

## 6. Tipografia

### 6.1. Família tipográfica

Fonte principal: Inter.

Fontes alternativas: Arial e sans-serif.

### 6.2. Hierarquia

| Elemento | Tamanho de referência | Peso |
|---|---|---|
| Título do banner | 40px | 800 |
| Título de página | 30px | 800 |
| Título de seção | 19px | 800 |
| Indicadores financeiros | 25px a 27px | 800 |
| Texto padrão | 14px | 400 |
| Labels | 14px | 500 |
| Botões | 14px | 600 |
| Menu de navegação | 14px | 600 |
| Legendas | 12px | 400 |

Os tamanhos poderão ser adaptados em telas menores.

Valores financeiros deverão utilizar números tabulares quando disponíveis na família tipográfica, facilitando o alinhamento e a comparação de valores.

## 7. Tokens de espaçamento

| Token sugerido | Valor |
|---|---|
| --space-xs | 4px |
| --space-sm | 8px |
| --space-md | 12px |
| --space-base | 16px |
| --space-lg | 20px |
| --space-xl | 24px |
| --space-2xl | 32px |
| --space-3xl | 40px |

Utilizar espaçamentos consistentes entre elementos relacionados.

Evitar valores arbitrários quando um token existente for suficiente.

## 8. Bordas e elevação

| Elemento | Arredondamento |
|---|---|
| Botões | 12px |
| Campos de formulário | 12px |
| Cards | 16px |
| Modais | 16px |
| Banner principal | 20px |
| Avatares | Circular |

Os cards deverão possuir bordas discretas e sombras suaves.

Sombra de referência:

```css
box-shadow: 0 2px 5px rgba(16, 37, 59, 0.03);
```

Evitar sombras intensas e efeitos visuais desnecessários.

## 9. Estrutura global da aplicação

### 9.1. Menu lateral

Características:

- Largura de referência de 234px em desktop.
- Fundo azul-marinho.
- Logotipo e nome do sistema.
- Ícones acompanhados de labels.
- Destaque visual da seção ativa.
- Possibilidade de recolhimento.
- Adaptação para dispositivos móveis.

Itens de navegação:

1. Visão geral.
2. Transações.
3. Contas a pagar.
4. Categorias.
5. Metas financeiras.
6. Orçamentos.
7. Relatórios.
8. Configurações.

### 9.2. Cabeçalho

Altura de referência: 70px.

Deverá apresentar:

- Controle de abertura e recolhimento do menu.
- Identificação da seção atual.
- Acesso às notificações.
- Nome do perfil local.
- Avatar ou iniciais do usuário.

O perfil não deverá ser apresentado como autenticação real.

### 9.3. Área de conteúdo

- Largura máxima de referência de 1500px.
- Espaçamento lateral de 32px em desktop.
- Espaçamento adaptado para telas menores.
- Organização por seções e componentes.
- Uso de CSS Grid e Flexbox.

## 10. Componentes reutilizáveis

### 10.1. Botões

Variantes:

- Primário.
- Secundário.
- Destrutivo.
- Ícone.

Diretrizes:

- Altura mínima de referência de 44px.
- Arredondamento de 12px.
- Labels objetivos.
- Estado de foco visível.
- Estado desabilitado identificável.
- Feedback visual durante a interação.
- Nome acessível para botões compostos apenas por ícones.

Ações destrutivas deverão exigir confirmação quando aplicável.

### 10.2. Campos de formulário

Componentes:

- Campo de texto.
- Campo monetário.
- Campo de data.
- Seletor.
- Botões de opção.
- Campo de pesquisa.

Diretrizes:

- Altura mínima de 44px.
- Arredondamento de 12px.
- Padding horizontal de 12px.
- Label associado ao campo.
- Mensagem de erro próxima ao campo inválido.
- Indicação de obrigatoriedade quando necessária.
- Placeholder apenas como informação complementar.
- Preservação dos valores digitados quando ocorrer erro de validação.

Valores monetários deverão ser apresentados em reais e convertidos para centavos na lógica de negócio.

### 10.3. Cards

Utilizar cards como componentes reutilizáveis para:

- Indicadores financeiros.
- Gráficos.
- Metas.
- Orçamentos.
- Relatórios.
- Configurações.

Características:

- Fundo definido pelo token de superfície.
- Bordas suaves.
- Arredondamento de 16px.
- Padding de 16px a 20px.
- Espaçamento consistente.
- Hierarquia clara de informações.

### 10.4. Modais

Utilizar modais para operações de cadastro, edição e confirmação que não necessitem de uma página independente.

Estrutura:

- Título.
- Botão de fechamento.
- Conteúdo.
- Campos de formulário, quando necessários.
- Ações principais e secundárias.

Diretrizes:

- Escurecer o conteúdo de fundo.
- Permitir fechamento por teclado quando apropriado.
- Manter foco dentro do modal.
- Restaurar o foco ao elemento de origem após fechar.
- Evitar perda silenciosa de informações.
- Adaptar dimensões a dispositivos móveis.

### 10.5. Indicadores de situação

Estados previstos:

- Pendente.
- Paga.
- Vencida.
- Próximo do vencimento.
- Meta em andamento.
- Meta atingida.
- Dentro do limite.
- Limite atingido.
- Limite ultrapassado.

Utilizar textos, ícones e cores conjuntamente.

### 10.6. Barras de progresso

Utilizar para metas e orçamentos.

Deverão apresentar:

- Valor atual.
- Valor-alvo ou limite.
- Percentual calculado.
- Informação complementar sobre o valor restante.
- Estado correspondente.

A representação gráfica poderá ser limitada a 100%, preservando o percentual real em texto.

## 11. Especificação das interfaces

### 11.1. Dashboard

Componentes:

- Banner de boas-vindas.
- Seletor de mês e ano.
- Botão Nova transação.
- Card de saldo acumulado.
- Card de receitas mensais.
- Card de despesas mensais.
- Card de resultado mensal.
- Gráfico de fluxo financeiro.
- Gráfico de despesas por categoria.
- Lista de transações recentes.
- Lista de próximas contas.

Conforme a RN06, o card de saldo acumulado inclui todas as receitas menos todas as despesas até o último dia do mês e ano selecionados, inclusive. Os três indicadores mensais consideram apenas o mês e ano selecionados.

Funcionalidades complementares deverão ser introduzidas conforme o roadmap.

### 11.2. Transações

Componentes:

- Listagem de movimentações.
- Pesquisa.
- Filtro por tipo.
- Filtro por categoria.
- Filtro por intervalo de datas.
- Botão de limpeza dos filtros.
- Cadastro de transação.
- Edição.
- Exclusão mediante confirmação.

Campos de cadastro:

- Descrição.
- Tipo.
- Valor.
- Categoria.
- Data.

O seletor de categorias deverá apresentar apenas categorias compatíveis com o tipo selecionado.

### 11.3. Contas a pagar

Componentes:

- Listagem de contas.
- Total em aberto.
- Filtro por situação.
- Cadastro de conta.
- Edição e exclusão de contas pendentes.
- Registro de pagamento.
- Cancelamento de pagamento.
- Indicadores de vencimento.

As operações deverão respeitar as regras RN31 a RN38 e RN40.

### 11.4. Categorias

Organizar as categorias por:

- Tipo financeiro.
- Origem predefinida ou personalizada.

O formulário de criação deverá possuir:

- Nome.
- Tipo financeiro.
- Cor.

Categorias personalizadas deverão possuir ações de edição e exclusão, respeitando as restrições de integridade.

### 11.5. Metas financeiras

Cada card deverá apresentar:

- Nome da meta.
- Valor-alvo.
- Valor acumulado.
- Percentual de progresso.
- Valor restante.
- Prazo opcional.
- Ação de atualização manual.
- Edição.
- Exclusão mediante confirmação.

A atualização de uma meta não deverá alterar automaticamente o saldo financeiro.

### 11.6. Orçamentos

Componentes:

- Seletor de mês e ano.
- Cadastro de orçamento.
- Orçamento mensal geral.
- Orçamentos por categoria.
- Indicador percentual.
- Valor consumido.
- Valor restante.
- Edição e exclusão.
- Avisos de limite.

O aviso obrigatório deverá ser apresentado quando um limite for atingido ou ultrapassado.

O protótipo apresenta aviso preventivo a partir de 80% de consumo. A decisão sobre esse aviso está pendente para a V0.2.

### 11.7. Relatórios

Componentes:

- Seleção do período.
- Resumo financeiro.
- Indicadores de receitas e despesas.
- Gráfico por categoria.
- Listagem de transações.
- Exportação PDF.
- Exportação CSV.

A exportação PDF poderá utilizar inicialmente os recursos nativos de impressão do navegador, desde que o resultado atenda aos critérios de aceitação.

Bibliotecas adicionais deverão ser previamente autorizadas.

### 11.8. Configurações

Componentes:

- Personalização do nome do perfil.
- Alternância entre tema claro e escuro.
- Exportação de backup JSON.
- Importação de backup JSON.
- Restauração do estado inicial.

A restauração deverá respeitar a RN29, sem confundir os dados iniciais da aplicação com os dados fictícios do protótipo.

### 11.9. Notificações

A central de notificações deverá apresentar:

- Contas vencidas.
- Próximos vencimentos.
- Limites de gastos atingidos ou ultrapassados.
- Atalhos para os módulos relacionados.

Os avisos deverão ser calculados dinamicamente com base nos dados financeiros.

## 12. Visualização de dados

### 12.1. Fluxo financeiro

Utilizar um gráfico de linhas ou área para comparar receitas e despesas.

Diretrizes:

- Receitas representadas por linha contínua.
- Despesas representadas por linha diferenciada.
- Legendas identificáveis.
- Valores formatados em BRL.
- Identificação dos períodos.
- Alternativa textual acessível.

### 12.2. Despesas por categoria

Utilizar gráfico de rosca acompanhado de:

- Total de despesas.
- Nome das categorias.
- Percentual correspondente.
- Legendas.
- Identificação visual consistente.

Os gráficos deverão utilizar dados calculados pela aplicação, evitando valores estáticos na versão funcional.

Não adicionar bibliotecas de visualização sem autorização.

## 13. Responsividade

Utilizar abordagem mobile-first sempre que possível.

Breakpoints de referência propostos:

| Largura | Comportamento |
|---|---|
| A partir de 320px | Layout mobile com elementos empilhados |
| A partir de 640px | Indicadores em duas colunas |
| A partir de 768px | Layout intermediário para tablets |
| A partir de 1024px | Menu lateral disponível em desktop |
| A partir de 1280px | Dashboard com quatro indicadores e gráficos lado a lado |

Os breakpoints deverão ser ajustados conforme a necessidade real do conteúdo e testados em diferentes resoluções.

Em dispositivos móveis:

- Utilizar menu expansível.
- Respeitar espaços adequados para toque.
- Permitir leitura dos valores financeiros.
- Reorganizar formulários.
- Evitar rolagem horizontal indevida.
- Empilhar cards quando necessário.

## 14. Acessibilidade

Buscar conformidade com os critérios aplicáveis da WCAG 2.2 nível AA.

Diretrizes:

- Utilizar HTML semântico.
- Garantir navegação por teclado.
- Manter indicadores de foco visíveis.
- Associar labels aos campos.
- Fornecer nomes acessíveis a botões de ícone.
- Garantir contraste de textos e componentes.
- Não depender exclusivamente de cores.
- Oferecer informações textuais equivalentes aos gráficos.
- Comunicar erros de formulário de maneira compreensível.
- Respeitar preferências de redução de movimento.
- Garantir ordem de navegação coerente.

A conformidade deverá ser verificada durante a implementação e os testes.

## 15. Estados de interface

Os componentes deverão considerar, quando aplicável:

- Estado padrão.
- Hover.
- Foco.
- Ativo.
- Desabilitado.
- Erro.
- Sucesso.
- Estado vazio.
- Processamento.
- Confirmação.

Estados vazios deverão orientar o usuário sobre a próxima ação disponível.

Exemplo: quando não houver transações cadastradas, apresentar uma mensagem explicativa e uma ação para cadastrar a primeira transação.

## 16. Organização do CSS

| Arquivo | Responsabilidade |
|---|---|
| css/variables.css | Tokens de design, cores, temas e espaçamentos |
| css/global.css | Estilos globais e tipografia |
| css/components.css | Componentes reutilizáveis |
| css/dashboard.css | Estilos específicos do dashboard |
| css/responsive.css | Adaptações responsivas complementares |

Novos arquivos poderão ser introduzidos conforme o crescimento da aplicação.

Utilizar:

- CSS Custom Properties.
- CSS Grid.
- Flexbox.
- Classes reutilizáveis.
- Nomenclatura consistente.
- Media queries.

Não introduzir Tailwind CSS, Bootstrap ou outros frameworks de estilização sem autorização.

## 17. Tema claro e escuro

A alternância de tema deverá ocorrer por meio da atualização dos tokens visuais.

Sugestão de implementação:

- Utilizar variáveis CSS como fonte principal das cores.
- Definir o tema claro como padrão.
- Utilizar um atributo `data-theme` para identificar o tema ativo.
- Atualizar os tokens conforme o tema.
- Persistir a preferência por meio da camada de persistência.

Não duplicar toda a folha de estilos para implementar o tema escuro.

## 18. Divergências identificadas no protótipo

| Item | Ajuste necessário |
|---|---|
| Logotipo | Utilizar o monograma EA personalizado. |
| Categorias | Separar categorias de receitas e despesas. |
| Formulário de categoria | Acrescentar tipo financeiro e cor. |
| Contas a pagar | Disponibilizar cadastro, edição e exclusão conforme os requisitos. |
| Metas | Disponibilizar exclusão mediante confirmação. |
| Restauração | Respeitar o estado inicial definido na RN29. |
| Datas | Garantir apresentação adequada ao português brasileiro. |
| Aviso preventivo de orçamento | Decisão pendente para a V0.2 sobre o aviso a partir de 80%. |

Esses ajustes deverão ser realizados durante as respectivas entregas do roadmap.

Não é necessário reproduzir erros ou limitações do protótipo na aplicação funcional.

## 19. Diretrizes para agentes de desenvolvimento

- Consultar o protótipo antes de implementar interfaces.
- Preservar a identidade visual existente.
- Respeitar os tokens definidos neste documento.
- Reutilizar componentes.
- Evitar estilos inconsistentes.
- Não introduzir frameworks não autorizados.
- Priorizar HTML semântico.
- Considerar os temas claro e escuro.
- Garantir responsividade.
- Respeitar os requisitos e regras de negócio.
- Não antecipar funcionalidades de versões futuras.
- Comunicar divergências e alterações importantes.
- Não apresentar a validação visual como comprovação de funcionamento.

## 20. Limitações da validação visual

A versão publicada do protótipo foi inspecionada em desktop.

Foram verificadas a navegação principal, a composição das telas, a abertura de formulários, a central de notificações e a alternância visual de tema.

As cores principais e dimensões foram identificadas por meio dos estilos calculados pelo navegador.

Permanecem pendentes:

- Testes completos em dispositivos móveis.
- Verificação sistemática de contraste.
- Testes completos de acessibilidade.
- Validação de operações financeiras e persistência dos módulos futuros.
- Testes de exportação e importação.

O núcleo financeiro, a persistência e a integração do logotipo foram verificados na V0.1. As seções 18.8 a 18.11 do [plano de testes](test-plan.md) registram a cobertura e as limitações.

Os tokens complementares, os breakpoints propostos e as cores semânticas deverão ser confirmados durante o desenvolvimento.

## 21. Histórico de revisões

| Versão | Descrição |
|---|---|
| 1.0 | Consolidação inicial do Design System com base na inspeção do protótipo publicado. |
| 1.1 | Registro das decisões de contraste da T02 para contornos de campos e indicadores de alerta no tema claro, com preservação da paleta oficial. |
| 1.2 | Integração do monograma oficial no menu e no favicon na preparação da v0.1.0. |

---

Este documento constitui a referência visual do EconomizaAi V1.0.

Priorizar consistência, simplicidade, acessibilidade, responsividade e fidelidade à identidade visual do projeto.
