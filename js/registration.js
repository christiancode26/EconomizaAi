import {
  filtrarTransacoes, prepararCadastro, prepararEdicao, prepararExclusao, verificarOperacao,
} from './modules/transactions.js';
import { converterCentavos, dataLocal, formatarCentavos, formatarEntrada } from './utils.js';

function renderizarRegistros({ transacoes, categorias }, registros) {
  const lista = document.querySelector('#records');
  const nomes = new Map(categorias.map(c => [c.id, c.nome]));
  lista.replaceChildren();
  const quantidade = registros.length;
  document.querySelector('#result-count').textContent = quantidade === 1
    ? '1 transação encontrada' : quantidade + ' transações encontradas';
  const vazio = document.querySelector('#empty');
  vazio.hidden = quantidade > 0;
  vazio.textContent = transacoes.length === 0
    ? 'Nenhuma transação cadastrada.'
    : 'Nenhuma transação corresponde aos filtros. Use “Limpar filtros” para ver todas.';
  for (const registro of registros) {
    const item = document.createElement('li');
    const texto = document.createElement('div');
    texto.textContent = registro.descricao;
    const detalhe = document.createElement('small');
    detalhe.textContent = nomes.get(registro.categoriaId) + ' · ' + registro.data.split('-').reverse().join('/');
    texto.append(detalhe);
    const valor = document.createElement('strong');
    const receita = registro.tipo === 'receita';
    valor.className = receita ? 'status-success' : 'status-error';
    valor.textContent = (receita ? 'Receita + ' : 'Despesa − ') + formatarCentavos(registro.valorCentavos);
    const acoes = document.createElement('div');
    acoes.className = 'transaction-actions';
    item.dataset.id = registro.id;
    for (const acao of ['Editar', 'Excluir']) {
      const botao = document.createElement('button');
      botao.type = 'button';
      botao.className = acao === 'Editar' ? 'button button-secondary' : 'button button-danger';
      botao.dataset.acao = acao;
      botao.textContent = acao;
      botao.setAttribute('aria-label', acao + ' ' + registro.descricao);
      acoes.append(botao);
    }
    item.append(texto, valor, acoes);
    lista.append(item);
  }
}

export function iniciarCadastro(aplicacao) {
  const secao = document.querySelector('#transactions');
  const abrir = document.querySelector('#new-transaction');
  const abrirDashboard = document.querySelector('#dashboard-new');
  const avisoDashboard = document.querySelector('#dashboard-saved');
  const modal = document.querySelector('#registration');
  const form = modal.querySelector('form');
  const campos = form.elements;
  const salvar = form.querySelector('[type="submit"]');
  const alerta = form.querySelector('[role="alert"]');
  const sucesso = document.querySelector('#saved');
  const lista = document.querySelector('#records');
  const erro = document.querySelector('#operation-error');
  const exclusao = document.querySelector('#deletion');
  const confirmar = exclusao.querySelector('.button-danger');
  let idAtual = null;
  let origem = abrir;
  let alterado = false;
  let gravando = false;

  function atualizarCategorias() {
    campos.categoriaId.replaceChildren(new Option('Selecione uma categoria', ''));
    for (const categoria of aplicacao.dados.categorias) {
      if (categoria.tipo === campos.tipo.value) {
        campos.categoriaId.add(new Option(categoria.nome, categoria.id));
      }
    }
  }

  function mostrarErros(erros) {
    for (const campo of form.querySelectorAll('[name]')) {
      const mensagem = erros[campo.name];
      campo.setAttribute('aria-invalid', String(Boolean(mensagem)));
      document.getElementById(campo.name + '-error').textContent = mensagem || '';
    }
    form.querySelector('[aria-invalid="true"]')?.focus();
  }

  const filtros = document.querySelector('#filters');
  const limpar = document.querySelector('#clear-filters');
  const erroFiltro = document.querySelector('#filter-error');
  let aplicados = {};

  function atualizarHistorico(criterios = aplicados) {
    const consulta = filtrarTransacoes(aplicacao.dados.transacoes, criterios);
    if (!consulta.ok) {
      const campo = filtros.elements[consulta.campo];
      campo.setAttribute('aria-invalid', 'true');
      erroFiltro.textContent = consulta.erro + ' A lista mantém os últimos filtros válidos.';
      campo.focus();
      return;
    }
    aplicados = criterios;
    renderizarRegistros(aplicacao.dados, consulta.dados);
  }

  function aplicarFiltros() {
    limparAvisos();
    erroFiltro.textContent = '';
    const criterios = Object.fromEntries(new FormData(filtros));
    for (const campo of filtros.querySelectorAll('input[type="date"]')) {
      campo.removeAttribute('aria-invalid');
      // O navegador também entrega texto vazio para uma data parcialmente preenchida.
      if (campo.validity.badInput) criterios[campo.name] = null;
    }
    atualizarHistorico(criterios);
  }

  filtros.addEventListener('submit', event => {
    event.preventDefault();
    aplicarFiltros();
  });

  limpar.addEventListener('click', () => {
    filtros.reset();
    aplicarFiltros();
    filtros.elements.dataInicial.focus();
  });

  if (aplicacao.dados) {
    abrir.disabled = abrirDashboard.disabled = false;
    for (const categoria of aplicacao.dados.categorias) {
      const tipo = categoria.tipo === 'receita' ? 'Receita' : 'Despesa';
      filtros.elements.categoriaId.add(new Option(categoria.nome + ' · ' + tipo, categoria.id));
    }
    atualizarHistorico();
  }

  function limparAvisos() {
    avisoDashboard.textContent = '';
    sucesso.textContent = '';
    erro.textContent = '';
  }

  function abrirFormulario(registro) {
    form.reset();
    idAtual = registro?.id ?? null;
    document.querySelector('#registration-title').textContent = registro ? 'Editar transação' : 'Nova transação';
    salvar.textContent = registro ? 'Salvar alterações' : 'Salvar';
    campos.data.max = dataLocal();
    campos.data.value = registro?.data ?? campos.data.max;
    if (registro) {
      campos.tipo.value = registro.tipo;
      campos.descricao.value = registro.descricao;
      campos.valor.value = formatarEntrada(registro.valorCentavos);
    }
    atualizarCategorias();
    campos.categoriaId.value = registro?.categoriaId ?? '';
    mostrarErros({});
    alerta.textContent = '';
    alterado = false;
    modal.showModal();
  }

  function novoCadastro(event) {
    if (gravando) return;
    if (alterado && !window.confirm('Descartar os dados preenchidos?')) return;
    limparAvisos();
    origem = event.currentTarget;
    abrirFormulario();
  }

  abrir.addEventListener('click', novoCadastro);
  abrirDashboard.addEventListener('click', novoCadastro);

  lista.addEventListener('click', event => {
    const botao = event.target.closest('button[data-acao]');
    if (!botao || gravando || modal.open || exclusao.open || !aplicacao.dados) return;
    limparAvisos();
    const alvo = verificarOperacao(aplicacao.dados, botao.closest('li').dataset.id);
    if (!alvo.ok) {
      erro.textContent = alvo.erro;
      erro.scrollIntoView({ block: 'nearest' });
      return;
    }
    if (alterado && !window.confirm('Descartar os dados preenchidos?')) return;
    alterado = false;
    origem = botao;
    const registro = alvo.transacao;
    if (botao.dataset.acao === 'Editar') {
      abrirFormulario(registro);
      return;
    }
    idAtual = registro.id;
    const data = registro.data.split('-').reverse().join('/');
    document.querySelector('#deletion-detail').textContent =
      registro.descricao + ' · ' + registro.tipo + ' · ' + formatarCentavos(registro.valorCentavos) + ' · ' + data;
    exclusao.querySelector('[role="alert"]').textContent = '';
    exclusao.showModal();
  });

  campos.tipo.addEventListener('change', atualizarCategorias);
  form.addEventListener('input', () => { alterado = true; });

  function cancelar(event) {
    event.preventDefault();
    if (gravando) return;
    if (modal.open && alterado && !window.confirm('Descartar os dados preenchidos?')) return;
    alterado = false;
    if (modal.open) modal.close();
    if (exclusao.open) exclusao.close();
    origem.focus();
  }

  modal.addEventListener('cancel', cancelar);
  form.querySelector('[type="button"]').addEventListener('click', cancelar);
  exclusao.addEventListener('cancel', cancelar);
  exclusao.querySelector('.button-secondary').addEventListener('click', cancelar);

  async function persistir(resultado, dialogo, mensagem) {
    const aviso = dialogo.querySelector('[role="alert"]');
    aviso.textContent = '';
    if (!resultado.ok) {
      aviso.textContent = resultado.erro ?? '';
      return;
    }
    gravando = true;
    const controles = dialogo.querySelectorAll('button:enabled, input:enabled, select:enabled');
    for (const controle of controles) controle.disabled = true;
    let gravacao;
    try {
      gravacao = await aplicacao.salvar(resultado.dados);
    } finally {
      for (const controle of controles) controle.disabled = false;
      gravando = false;
    }
    if (!gravacao.ok) {
      aviso.textContent = gravacao.erro;
      dialogo.querySelector('button[type="submit"], .button-danger')?.focus();
      aviso.scrollIntoView({ block: 'nearest' });
      return;
    }

    alterado = false;
    const indice = [...lista.children].indexOf(origem.closest('li'));
    dialogo.close();
    atualizarHistorico();
    if (origem === abrirDashboard) {
      if (abrirDashboard.closest('section').hidden) return;
      avisoDashboard.textContent = mensagem;
      abrirDashboard.focus();
      return;
    }
    if (secao.hidden) return;
    sucesso.textContent = mensagem;
    // A edição pode mover a linha ou retirá-la da consulta. O índice só orienta o foco.
    const linhas = [...lista.children];
    const linha = linhas.find(item => item.dataset.id === idAtual) ?? linhas[Math.min(indice, linhas.length - 1)];
    const alternativa = !linhas.length && aplicacao.dados.transacoes.length ? limpar : abrir;
    (linha?.querySelector('button') ?? alternativa).focus();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!aplicacao.dados || !modal.open || salvar.disabled) return;
    const entrada = Object.fromEntries(new FormData(form));
    entrada.valorCentavos = converterCentavos(entrada.valor);
    const edicao = idAtual !== null;
    const resultado = edicao ? prepararEdicao(aplicacao.dados, idAtual, entrada) : prepararCadastro(aplicacao.dados, entrada);
    mostrarErros(resultado.erros ?? {});
    persistir(resultado, modal, edicao ? 'Transação atualizada com sucesso.' : 'Transação salva com sucesso.');
  });

  confirmar.addEventListener('click', () => {
    if (!aplicacao.dados || !exclusao.open || confirmar.disabled) return;
    persistir(prepararExclusao(aplicacao.dados, idAtual, true), exclusao, 'Transação excluída com sucesso.');
  });

  return (visivel, visaoGeral) => {
    secao.hidden = !visivel || !aplicacao.dados;
    const naOrigem = origem === abrirDashboard ? visaoGeral : visivel;
    if (gravando) return;
    if (!naOrigem) {
      limparAvisos();
      if (modal.open) modal.close();
      if (exclusao.open) exclusao.close();
    } else if (alterado && !modal.open) {
      // Retomar o rascunho ao voltar pelo histórico de navegação.
      modal.showModal();
    }
  };
}
