<p align="center"><img src="assets/images/logo-economizaai.png" width="104" height="104" alt=""></p>

# EconomizaAi

Aplicação de finanças pessoais para registrar receitas e despesas, consultar o histórico e acompanhar o saldo ao longo dos meses. O projeto de portfólio explora como manter os cálculos precisos e os dados consistentes em uma aplicação que roda inteiramente no navegador.

**[Abrir a demonstração pública do EconomizaAi](https://christiancode26.github.io/EconomizaAi/)**

**V0.1 concluída tecnicamente e publicada.** A aplicação está disponível no GitHub Pages, com os principais fluxos financeiros validados em produção. Consulte a [primeira release no GitHub (v0.1.0)](https://github.com/christiancode26/EconomizaAi/releases/tag/v0.1.0).

![Dashboard de novembro de 2025 com receitas, despesas, saldos e cinco lançamentos recentes](docs/screenshots/dashboard-desktop.png)

## O que funciona na V0.1

- **Lançamentos.** Cadastre receitas e despesas, edite registros e confirme exclusões. O formulário valida campos obrigatórios, datas, valores e a compatibilidade com as 14 categorias predefinidas.
- **Histórico.** Consulte os registros do mais recente ao mais antigo. Combine datas inicial e final com uma categoria ou limpe os filtros para voltar à lista completa.
- **Dashboard.** Selecione um mês e ano para ver receitas, despesas, resultado e até cinco lançamentos recentes. O saldo acumulado inclui os meses anteriores até o fechamento do período. O saldo global considera todos os registros. Os filtros do histórico são independentes.
- **Persistência.** Os dados permanecem no perfil do navegador após recarregar ou reabrir a aplicação. Quando outra aba altera a base, a tentativa de sobrescrevê-la é recusada.

## Telas da aplicação

As capturas mostram dados fictícios em uma sessão isolada. Dos nove lançamentos de novembro, o filtro de alimentação seleciona três.

![Histórico com intervalo de novembro e categoria Alimentação](docs/screenshots/historico-filtros.png)

| Cadastro de despesa | Dashboard móvel |
|---|---|
| [![Formulário preenchido com uma despesa de educação](docs/screenshots/cadastro-transacao.png)](docs/screenshots/cadastro-transacao.png) | [<img src="docs/screenshots/dashboard-mobile.png" width="230" alt="Indicadores mensais em uma coluna">](docs/screenshots/dashboard-mobile.png) |

## Executar localmente

Use Git, um navegador com Web Locks e um servidor HTTP estático. O exemplo usa Python 3 apenas para servir os arquivos. A aplicação dispensa compilação e instalação de pacotes.

```sh
git clone https://github.com/christiancode26/EconomizaAi.git
cd EconomizaAi
python -m http.server 8000 --bind 127.0.0.1
```

Abra [a aplicação local](http://127.0.0.1:8000/). Se necessário, substitua `python` por `python3` ou `py`. Use HTTP local para carregar os módulos JavaScript. Abrir o HTML diretamente por `file://` pode impedir o carregamento. Encerre o servidor com Ctrl+C.

Para experimentar o fluxo, cadastre uma receita e uma despesa no mesmo mês. Compare o resultado mensal com a diferença entre os valores. Em **Transações**, filtre pela categoria da despesa e volte à **Visão geral** para conferir que os indicadores continuam incluindo a receita.

/V
## Executar os testes

Com o servidor ativo, abra cada página abaixo e aguarde o resumo de aprovação. Recarregue a página para repetir. As suítes utilizam dados fictícios e armazenamento isolado. A integração monta a interface real em um quadro com armazenamento em memória.

| Suíte | Chrome | Edge |
|---|---:|---:|
| [Persistência](http://127.0.0.1:8000/tests/storage.html) | 38/38 | 38/38 |
| [Categorias](http://127.0.0.1:8000/tests/categories.html) | 18/18 | 18/18 |
| [Transações e histórico](http://127.0.0.1:8000/tests/transactions.html) | 57/57 | 57/57 |
| [Cálculos financeiros](http://127.0.0.1:8000/tests/dashboard.html) | 26/26 | 26/26 |
| [Integração do dashboard](http://127.0.0.1:8000/tests/dashboard-ui.html) | 16/16 | 16/16 |
| **Total por navegador** | **155/155** | **155/155** |

Resultados da preparação da v0.1.0 no Windows com Chrome 159.0.8154.113 e Edge 159.0.4402.78. O [plano de testes](docs/test-plan.md) registra os cenários financeiros, a validação com duas abas reais e os limites da cobertura.

## Arquitetura e tecnologias

A aplicação é uma SPA em HTML5, CSS e JavaScript puro com ES Modules. A navegação usa rotas como `#/dashboard` e `#/transactions`. Os cálculos usam centavos inteiros seguros e somas intermediárias com `BigInt`. A apresentação usa `Intl` para moeda brasileira.

| Caminho | Responsabilidade |
|---|---|
| `index.html`, `css/`, `assets/images/` | Estrutura semântica, estilos responsivos e monograma oficial |
| `js/app.js` | Inicialização, rotas e último estado confirmado |
| `js/registration.js`, `js/dashboard-view.js` | Formulários, histórico e apresentação dos indicadores |
| `js/modules/`, `js/utils.js` | Regras de transações, categorias, cálculos, datas e conversões |
| `js/storage.js` | Validação do documento JSON v1, LocalStorage e coordenação de gravações com Web Locks |
| `tests/`, `docs/` | Suítes executáveis, decisões técnicas, plano de testes e capturas |

A interface só confirma uma operação após a gravação. Dentro do bloqueio exclusivo, a persistência relê o documento e verifica se ele ainda corresponde à base usada pela aba.

## Privacidade e limitações

- Use dados fictícios. O LocalStorage não é um cofre para informações sensíveis. Não há autenticação, conexão bancária, backup automático ou sincronização com servidor.
- O armazenamento depende da origem e do perfil. A execução local e a demonstração no GitHub Pages têm bases independentes. Limpar os dados do site pode apagar os registros.
- Web Locks exige navegador compatível e contexto seguro, como HTTPS ou loopback local. Sem a API, as operações financeiras ficam indisponíveis.
- As abas não sincronizam em tempo real. Em caso de conflito, anote o preenchimento antes de recarregar, confira os dados e repita a operação se necessário. A recarga descarta o rascunho.
- Firefox, Safari, dispositivos físicos e leitores de tela ainda não foram validados nesta etapa.

## Desenvolvimento e documentação

O trabalho parte da engenharia de requisitos. Cada requisito funcional é ligado a regras de negócio, critérios de aceitação e cenários de teste. As [milestones](https://github.com/christiancode26/EconomizaAi/milestones) agrupam as [Issues](https://github.com/christiancode26/EconomizaAi/issues) por versão. As mudanças seguem em branches por tarefa e passam por [Pull Requests](https://github.com/christiancode26/EconomizaAi/pulls) para revisão.

O desenvolvimento assistido por IA segue as [orientações do projeto](AGENTS.md). O agente auxilia na implementação, revisão, testes e documentação. O responsável define o escopo, avalia os resultados e aprova a publicação.

- [Requisitos e critérios de aceitação](docs/requirements.md) · [Regras de negócio](docs/business-rules.md) · [Modelo de dados](docs/data-model.md)
- [Arquitetura](docs/architecture.md) · [Design System](docs/design-system.md) · [Plano de testes](docs/test-plan.md)
- [Roadmap](docs/roadmap.md) · [Notas de lançamento da v0.1.0](docs/release-notes-v0.1.0.md)

## Próximas versões

As demais rotas do menu reservam espaço para funcionalidades futuras. O planejamento inclui as seguintes entregas.

| Versão | Escopo planejado |
|---|---|
| V0.2 | Gráficos, metas, orçamentos, categorias personalizadas e pesquisa por descrição |
| V0.3 | Contas a pagar, pagamentos e notificações |
| V0.4 | Relatórios, exportação e backup |
| V0.5 | Temas e personalização do perfil |
| V1.0 | Revisão de qualidade, acessibilidade e lançamento oficial |

## Autor e licença

[Christian Rodrigues dos Santos](https://github.com/christiancode26) · Estudante de Ciência da Computação · [Licença MIT](LICENSE)
