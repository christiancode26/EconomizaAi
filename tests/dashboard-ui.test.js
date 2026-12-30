// O quadro usa o HTML e os módulos da aplicação, com armazenamento exclusivo em memória.
if (!location.search.includes('fixture')) {
  executar().catch(erro => {
    document.querySelector('#resumo').textContent = 'Falha na preparação: ' + erro.message;
  });
}

async function executar() {
  const quadro = document.querySelector('iframe');
  const resultados = document.querySelector('#resultados');
  const resposta = await fetch('../index.html');
  const modelo = new DOMParser().parseFromString(await resposta.text(), 'text/html');
  const campo = seletor => quadro.contentDocument.querySelector(seletor);
  const clicar = seletor => campo(seletor).click();
  const texto = seletor => campo(seletor).textContent.replaceAll('\u00a0', ' ');
  let aprovados = 0;
  let carga = 0;
  let documento = null;
  let falhar = false;
  const memoria = {
    getItem() { return documento; },
    setItem(chave, valor) {
      if (falhar) throw new DOMException('', 'QuotaExceededError');
      documento = valor;
    },
  };

  function verificar(condicao, motivo = 'Resultado inesperado') {
    if (!condicao) throw Error(motivo);
  }

  async function teste(nome, acao) {
    const item = document.createElement('li');
    try {
      await acao();
      item.textContent = 'Passou — ' + nome;
      aprovados++;
    } catch (erro) {
      item.textContent = 'Falhou — ' + nome + ' — ' + erro.message;
    } finally {
      falhar = false;
      resultados.append(item);
    }
  }

  async function carregar(conteudo = null) {
    documento = conteudo;
    await new Promise(resolve => {
      quadro.onload = resolve;
      quadro.src = 'dashboard-ui.html?fixture=' + (++carga) + '#/dashboard';
    });
    const doc = quadro.contentDocument;
    Object.defineProperty(quadro.contentWindow, 'localStorage', { value: memoria });
    doc.body.replaceWith(doc.importNode(modelo.body, true));
    await Promise.all([...modelo.querySelectorAll('link[rel="stylesheet"]')].map(link =>
      new Promise((resolve, reject) => {
        const estilo = doc.createElement('link');
        estilo.rel = 'stylesheet';
        estilo.href = '../' + link.getAttribute('href');
        estilo.onload = resolve;
        estilo.onerror = reject;
        doc.head.append(estilo);
      })
    ));
    await new Promise((resolve, reject) => {
      const script = doc.createElement('script');
      script.type = 'module';
      script.src = '../js/app.js';
      script.onload = resolve;
      script.onerror = reject;
      doc.head.append(script);
    });
  }

  function informar(seletor, valor, evento = 'input') {
    const controle = campo(seletor);
    controle.value = valor;
    controle.dispatchEvent(new Event(evento, { bubbles: true }));
  }

  function periodo(mes, ano) {
    informar('#year', ano);
    informar('#month', mes, 'change');
  }

  function cadastrar(data, valor, tipo = 'receita', descricao = 'Exemplo') {
    clicar('#dashboard-new');
    informar('#tipo', tipo, 'change');
    informar('#descricao', descricao);
    informar('#valor', valor);
    campo('#categoriaId').selectedIndex = 1;
    informar('#data', data);
    clicar('#registration [type="submit"]');
    verificar(!campo('#registration').open, 'Cadastro não confirmado');
  }

  function conferir(global, acumulado, receitas, despesas, resultado) {
    const valores = { saldoGlobal: global, saldoAcumulado: acumulado, receitasMensais: receitas,
      despesasMensais: despesas, resultadoMensal: resultado };
    for (const [nome, valor] of Object.entries(valores)) {
      const esperado = (valor < 0 ? '-' : '') + 'R$ ' + Math.abs(valor).toLocaleString('pt-BR') + ',00';
      verificar(texto('#' + nome + 'Centavos') === esperado, nome + ' deveria ser ' + esperado);
    }
  }

  async function navegar(seletor) {
    const rota = campo(seletor).hash;
    if (quadro.contentWindow.location.hash !== rota) {
      await new Promise((resolve, reject) => {
        const prazo = setTimeout(() => reject(Error('Navegação para ' + rota)), 2000);
        quadro.contentWindow.addEventListener('hashchange', () => {
          clearTimeout(prazo);
          resolve();
        }, { once: true });
        clicar(seletor);
      });
    }
    verificar(campo('#sidebar [aria-current]').hash === rota, rota);
  }

  await teste('Estado vazio e mês local inicial', async () => {
    await carregar();
    const hoje = new Date();
    verificar(+campo('#month').value === hoje.getMonth() + 1 && +campo('#year').value === hoje.getFullYear());
    conferir(0, 0, 0, 0, 0);
    verificar(!campo('#recent-empty').hidden && !campo('#dashboard').hidden);
  });

  await teste('CT117, CT008 e CT025 — Cinco registros e três fechamentos pela interface', async () => {
    await carregar();
    periodo(1, 2025);
    cadastrar('2024-11-30', '1.000,00');
    cadastrar('2024-12-01', '500,00');
    cadastrar('2024-12-31', '200,00', 'despesa');
    cadastrar('2025-01-01', '900,00');
    cadastrar('2025-01-02', '100,00', 'despesa');
    verificar(campo('#month').value === '1' && campo('#year').value === '2025');
    conferir(2100, 2100, 900, 100, 800);
    verificar(campo('#recent').children.length === 2 && texto('#recent li').includes('02/01/2025'));
    periodo(12, 2024);
    conferir(2100, 1300, 500, 200, 300);
    verificar(campo('#recent').children.length === 2 && texto('#recent li').includes('31/12/2024'));
    periodo(11, 2024);
    conferir(2100, 1000, 1000, 0, 1000);
    verificar(campo('#recent').children.length === 1 && texto('#recent').includes('30/11/2024'));
  });

  await teste('CT001 e CT002 — Cadastro pelo dashboard, foco e histórico', async () => {
    await carregar();
    periodo(1, 2025);
    cadastrar('2025-01-01', '1000');
    conferir(1000, 1000, 1000, 0, 1000);
    cadastrar('2025-01-02', '200', 'despesa');
    conferir(800, 800, 1000, 200, 800);
    verificar(quadro.contentDocument.activeElement === campo('#dashboard-new') && texto('#dashboard-saved'));
    await navegar('#dashboard a');
    verificar(campo('#records').children.length === 2 && !campo('#transactions').hidden);
  });

  await teste('CT003 e CT004 — Edição e exclusão no histórico atualizam os indicadores', async () => {
    await carregar();
    periodo(1, 2025);
    cadastrar('2025-01-02', '200', 'despesa');
    await navegar('#dashboard a');
    clicar('#records .button-secondary');
    informar('#valor', '300');
    clicar('#registration [type="submit"]');
    conferir(-300, -300, 0, 300, -300);
    verificar(texto('#records').includes('300,00') && JSON.parse(documento).transacoes[0].valorCentavos === 30000);
    clicar('#records .button-danger');
    clicar('#deletion .button-danger');
    conferir(0, 0, 0, 0, 0);
    verificar(!campo('#records').children.length && !JSON.parse(documento).transacoes.length);
  });

  await teste('CT051 — Saldo negativo, mês vazio e recarga do documento', async () => {
    await carregar();
    periodo(1, 2025);
    cadastrar('2025-01-01', '200', 'despesa');
    conferir(-200, -200, 0, 200, -200);
    await carregar(documento);
    periodo(2, 2025);
    conferir(-200, -200, 0, 0, 0);
    verificar(!campo('#recent-empty').hidden);
  });

  await teste('CT076 — Falha de gravação mantém formulário e indicadores anteriores', async () => {
    await carregar();
    periodo(1, 2025);
    cadastrar('2025-01-01', '20');
    const antes = documento;
    falhar = true;
    clicar('#dashboard-new');
    informar('#descricao', 'Falha');
    informar('#valor', '500');
    campo('#categoriaId').selectedIndex = 1;
    informar('#data', '2025-01-01');
    clicar('#registration [type="submit"]');
    verificar(documento === antes && campo('#registration').open && campo('#valor').value === '500');
    verificar(texto('#registration [role="alert"]') && !texto('#dashboard-saved'));
    conferir(20, 20, 20, 0, 20);
  });

  await teste('Cinco recentes em ordem, filtros independentes e navegação', async () => {
    await carregar();
    periodo(1, 2025);
    for (const dia of [2, 4, 1, 6, 3, 5]) cadastrar('2025-01-0' + dia, '10', 'receita', 'Item ' + dia);
    await navegar('#dashboard a');
    informar('#start-date', '2025-01-06');
    clicar('#filters button');
    verificar(campo('#records').children.length === 1);
    for (const link of quadro.contentDocument.querySelectorAll('#sidebar a')) {
      await navegar('#sidebar a[href="' + link.hash + '"]');
    }
    await navegar('#sidebar a[href="#/dashboard"]');
    conferir(60, 60, 60, 0, 60);
    verificar(campo('#records').children.length === 1 && campo('#recent').children.length === 5);
    [...campo('#recent').children].forEach((linha, i) => verificar(linha.textContent.startsWith('Item ' + (6 - i))));
  });

  await teste('Ano inválido e recuperação do período', async () => {
    await carregar();
    periodo(1, 0);
    verificar(texto('#dashboard-error') && texto('#saldoAcumuladoCentavos') === 'Indisponível');
    periodo(1, 2025);
    conferir(0, 0, 0, 0, 0);
  });

  await teste('CT114 — Valores máximos sem cortes e estouro explícito', async () => {
    await carregar();
    periodo(1, 2025);
    cadastrar('2025-01-01', '90071992547409,91');
    verificar(texto('#saldoGlobalCentavos') === 'R$ 90.071.992.547.409,91');
    for (const largura of [320, 640, 1280]) {
      quadro.width = largura;
      await new Promise(resolve => requestAnimationFrame(resolve));
      const doc = quadro.contentDocument;
      verificar(doc.documentElement.scrollWidth <= largura, 'Rolagem em ' + largura);
      for (const item of doc.querySelectorAll('#dashboard strong')) {
        verificar(item.getBoundingClientRect().right <= largura && item.scrollWidth <= item.clientWidth, item.id);
      }
    }
    cadastrar('2025-01-02', '0,01');
    verificar(texto('#dashboard-error') && texto('#saldoGlobalCentavos') === 'Indisponível');
    verificar(texto('#receitasMensaisCentavos') === 'Indisponível' && texto('#despesasMensaisCentavos') === 'R$ 0,00');
  });

  await teste('Documento corrompido preservado com navegação disponível', async () => {
    await carregar('{');
    verificar(documento === '{' && texto('#storage-error') && campo('#dashboard-new').disabled);
    verificar(texto('#saldoGlobalCentavos') === 'Indisponível');
    await navegar('#sidebar a[href="#/settings"]');
  });

  quadro.remove();
  document.querySelector('#resumo').textContent =
    aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
}
