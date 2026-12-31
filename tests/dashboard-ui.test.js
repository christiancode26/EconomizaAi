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
  // O quadro fica em tests/, mas as imagens são relativas ao index.html.
  for (const imagem of modelo.images) {
    imagem.src = new URL(imagem.getAttribute('src'), resposta.url).href;
  }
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

  async function aguardar(condicao) {
    const limite = Date.now() + 4000;
    while (!condicao()) {
      verificar(Date.now() < limite, 'Tempo esgotado ao aguardar a aplica??o');
      await new Promise(resolve => setTimeout(resolve, 10));
    }
  }

  async function enviar(seletor) {
    clicar(seletor);
    await aguardar(() => !campo(seletor).disabled);
  }

  async function carregar(conteudo = null, semBloqueio = false) {
    documento = conteudo;
    await new Promise(resolve => {
      quadro.onload = resolve;
      quadro.src = 'dashboard-ui.html?fixture=' + (++carga) + '#/dashboard';
    });
    const doc = quadro.contentDocument;
    Object.defineProperty(quadro.contentWindow, 'localStorage', { value: memoria });
    if (semBloqueio) Object.defineProperty(quadro.contentWindow.navigator, 'locks', { value: undefined });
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
    await aguardar(() => campo('#sidebar [aria-current]'));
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

  async function cadastrar(data, valor, tipo = 'receita', descricao = 'Exemplo') {
    clicar('#dashboard-new');
    informar('#tipo', tipo, 'change');
    informar('#descricao', descricao);
    informar('#valor', valor);
    campo('#categoriaId').selectedIndex = 1;
    informar('#data', data);
    await enviar('#registration [type="submit"]');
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
    await cadastrar('2024-11-30', '1.000,00');
    await cadastrar('2024-12-01', '500,00');
    await cadastrar('2024-12-31', '200,00', 'despesa');
    await cadastrar('2025-01-01', '900,00');
    await cadastrar('2025-01-02', '100,00', 'despesa');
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
    await cadastrar('2025-01-01', '1000');
    conferir(1000, 1000, 1000, 0, 1000);
    await cadastrar('2025-01-02', '200', 'despesa');
    conferir(800, 800, 1000, 200, 800);
    verificar(quadro.contentDocument.activeElement === campo('#dashboard-new') && texto('#dashboard-saved'));
    await navegar('#dashboard a');
    verificar(campo('#records').children.length === 2 && !campo('#transactions').hidden);
  });

  await teste('CT003 e CT004 — Edição e exclusão no histórico atualizam os indicadores', async () => {
    await carregar();
    periodo(1, 2025);
    await cadastrar('2025-01-02', '200', 'despesa');
    await navegar('#dashboard a');
    clicar('#records .button-secondary');
    informar('#valor', '300');
    await enviar('#registration [type="submit"]');
    conferir(-300, -300, 0, 300, -300);
    verificar(texto('#records').includes('300,00') && JSON.parse(documento).transacoes[0].valorCentavos === 30000);
    clicar('#records .button-danger');
    await enviar('#deletion .button-danger');
    conferir(0, 0, 0, 0, 0);
    verificar(!campo('#records').children.length && !JSON.parse(documento).transacoes.length);
  });

  await teste('CT051 — Saldo negativo, mês vazio e recarga do documento', async () => {
    await carregar();
    periodo(1, 2025);
    await cadastrar('2025-01-01', '200', 'despesa');
    conferir(-200, -200, 0, 200, -200);
    await carregar(documento);
    periodo(2, 2025);
    conferir(-200, -200, 0, 0, 0);
    verificar(!campo('#recent-empty').hidden);
  });

  await teste('CT076 — Falha de gravação mantém formulário e indicadores anteriores', async () => {
    await carregar();
    periodo(1, 2025);
    await cadastrar('2025-01-01', '20');
    const antes = documento;
    falhar = true;
    clicar('#dashboard-new');
    informar('#descricao', 'Falha');
    informar('#valor', '500');
    campo('#categoriaId').selectedIndex = 1;
    informar('#data', '2025-01-01');
    await enviar('#registration [type="submit"]');
    verificar(documento === antes && campo('#registration').open && campo('#valor').value === '500');
    verificar(texto('#registration [role="alert"]') && !texto('#dashboard-saved'));
    conferir(20, 20, 20, 0, 20);
  });

  await teste('Cinco recentes em ordem, filtros independentes e navegação', async () => {
    await carregar();
    periodo(1, 2025);
    for (const dia of [2, 4, 1, 6, 3, 5]) await cadastrar('2025-01-0' + dia, '10', 'receita', 'Item ' + dia);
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
    await cadastrar('2025-01-01', '90071992547409,91');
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
    await cadastrar('2025-01-02', '0,01');
    verificar(texto('#dashboard-error') && texto('#saldoGlobalCentavos') === 'Indisponível');
    verificar(texto('#receitasMensaisCentavos') === 'Indisponível' && texto('#despesasMensaisCentavos') === 'R$ 0,00');
  });

  await teste('Documento corrompido preservado com navegação disponível', async () => {
    await carregar('{');
    verificar(documento === '{' && texto('#storage-error') && campo('#dashboard-new').disabled);
    verificar(texto('#saldoGlobalCentavos') === 'Indisponível');
    await navegar('#sidebar a[href="#/settings"]');
  });

  await teste('CT013 — Combinar período e categoria, esvaziar e limpar o histórico', async () => {
    await carregar();
    periodo(1, 2025);
    await cadastrar('2024-12-31', '20');
    await cadastrar('2025-01-01', '10');
    await cadastrar('2025-01-01', '5', 'despesa');
    await navegar('#dashboard a');
    informar('#filter-category', JSON.parse(documento).transacoes.find(t => t.tipo === 'receita').categoriaId, 'change');
    informar('#start-date', '2025-01-01');
    informar('#end-date', '2025-01-01');
    clicar('#filters button');
    verificar(campo('#records').children.length === 1 && texto('#records').includes('10,00'));
    informar('#start-date', '2025-01-02');
    informar('#end-date', '2025-01-02');
    clicar('#filters button');
    verificar(!campo('#records').children.length && !campo('#empty').hidden);
    clicar('#clear-filters');
    verificar(campo('#records').children.length === 3 && campo('#empty').hidden);
    verificar(!campo('#start-date').value && !campo('#end-date').value && !campo('#filter-category').value);
    verificar(quadro.contentDocument.activeElement === campo('#start-date'));
    conferir(25, 25, 10, 5, 5);
  });

  await teste('Campos obrigatórios, envio repetido e descrição literal', async () => {
    await carregar();
    periodo(1, 2025);
    const inicial = documento;
    clicar('#dashboard-new');
    const form = campo('#registration form');
    form.requestSubmit();
    verificar(documento === inicial && campo('#registration').open);
    verificar(quadro.contentDocument.activeElement === campo('#descricao'));
    for (const id of ['descricao', 'valor', 'categoriaId']) {
      const controle = campo('#' + id);
      verificar(controle.getAttribute('aria-invalid') === 'true' && texto('#' + id + '-error'));
      verificar(controle.getAttribute('aria-describedby').includes(id + '-error'));
    }
    const descricao = '<img src=x onerror="window.injetado=true">';
    informar('#descricao', descricao);
    informar('#valor', '10');
    informar('#data', '2025-01-01');
    campo('#categoriaId').selectedIndex = 1;
    form.requestSubmit();
    verificar(campo('#registration [type="submit"]').disabled);
    form.requestSubmit();
    await aguardar(() => !campo('#registration [type="submit"]').disabled);
    verificar(JSON.parse(documento).transacoes.length === 1);
    conferir(10, 10, 10, 0, 10);
    for (const lista of ['#recent', '#records']) {
      verificar(texto(lista).includes(descricao) && !campo(lista + ' img'));
    }
  });

  await teste('Falhas de edição e exclusão preservam o último estado salvo', async () => {
    await carregar();
    periodo(1, 2025);
    await cadastrar('2025-01-01', '10');
    await navegar('#dashboard a');
    const anterior = documento;
    const id = JSON.parse(anterior).transacoes[0].id;
    clicar('#records .button-secondary');
    informar('#valor', '20');
    falhar = true;
    await enviar('#registration [type="submit"]');
    verificar(campo('#registration').open && texto('#registration [role="alert"]'));
    verificar(documento === anterior && texto('#records').includes('10,00'));
    conferir(10, 10, 10, 0, 10);
    falhar = false;
    await enviar('#registration [type="submit"]');
    verificar(JSON.parse(documento).transacoes[0].id === id);
    const editado = documento;
    clicar('#records .button-danger');
    falhar = true;
    await enviar('#deletion .button-danger');
    verificar(campo('#deletion').open && texto('#deletion [role="alert"]'));
    clicar('#deletion .button-secondary');
    verificar(!campo('#deletion').open && documento === editado && texto('#records').includes('20,00'));
    conferir(20, 20, 20, 0, 20);
    falhar = false;
    await cadastrar('2025-01-02', '5');
    conferir(25, 25, 25, 0, 25);
  });

  await teste('Envio pendente bloqueia duplicação e só atualiza a interface após a escrita', async () => {
    await carregar();
    periodo(1, 2025);
    const inicial = documento;
    clicar('#dashboard-new');
    informar('#descricao', 'Única');
    informar('#valor', '15');
    informar('#data', '2025-01-01');
    campo('#categoriaId').selectedIndex = 1;
    const form = campo('#registration form');
    const locks = quadro.contentWindow.navigator.locks;
    const solicitar = locks.request.bind(locks);
    let pedidos = 0;
    locks.request = (...args) => {
      pedidos++;
      return solicitar(...args);
    };
    await navigator.locks.request('economizaai_data', async () => {
      form.requestSubmit();
      form.requestSubmit();
      verificar(pedidos === 1);
      verificar(documento === inicial && campo('#registration').open && campo('#valor').disabled);
      verificar(!campo('#records').children.length);
      conferir(0, 0, 0, 0, 0);
    });
    await aguardar(() => !campo('#registration').open);
    verificar(JSON.parse(documento).transacoes.length === 1 && campo('#records').children.length === 1);
    conferir(15, 15, 15, 0, 15);
  });

  await teste('Sem Web Locks a aplicação explica o bloqueio e não inicializa a chave', async () => {
    await carregar(null, true);
    verificar(documento === null && texto('#storage-error').includes('Web Locks'));
    verificar(campo('#dashboard-new').disabled && campo('#new-transaction').disabled);
    await navegar('#sidebar a[href="#/transactions"]');
    verificar(campo('#transactions').hidden);
  });

  await teste('Conflito mantém o rascunho e permite repetir após recarga', async () => {
    await carregar();
    periodo(1, 2025);
    await cadastrar('2025-01-01', '10', 'receita', 'Original');
    const externo = JSON.parse(documento);
    externo.transacoes.push({ ...externo.transacoes[0], id: 'outra-aba', descricao: 'Externa' });
    const confirmado = JSON.stringify(externo);
    clicar('#dashboard-new');
    informar('#descricao', 'Pendente');
    informar('#valor', '5');
    informar('#data', '2025-01-02');
    campo('#categoriaId').selectedIndex = 1;
    documento = confirmado;
    await enviar('#registration [type="submit"]');
    verificar(documento === confirmado && campo('#registration').open);
    verificar(campo('#descricao').value === 'Pendente' && campo('#valor').value === '5');
    verificar(texto('#registration [role="alert"]').includes('recarregar'));
    verificar(campo('#records').children.length === 1);
    conferir(10, 10, 10, 0, 10);
    await carregar(documento);
    periodo(1, 2025);
    conferir(20, 20, 20, 0, 20);
    await cadastrar('2025-01-02', '5', 'receita', 'Pendente');
    verificar(campo('#records').children.length === 3 && texto('#records').includes('Externa'));
    conferir(25, 25, 25, 0, 25);
  });

  quadro.remove();
  document.querySelector('#resumo').textContent =
    aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
}
