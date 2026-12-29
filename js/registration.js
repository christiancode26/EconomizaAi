import {
  prepararCadastro, prepararEdicao, prepararExclusao, verificarOperacao,
} from './modules/transactions.js';
import { converterCentavos, dataLocal, formatarCentavos, formatarEntrada } from './utils.js';
import { salvarDados } from './storage.js';

function renderizarRegistros({ transacoes, categorias }) {
  const lista = document.querySelector('#records');
  const nomes = new Map(categorias.map(c => [c.id, c.nome]));
  lista.replaceChildren();
  document.querySelector('#empty').hidden = transacoes.length > 0;
  for (const registro of transacoes) {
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
    lista.prepend(item);
  }
}

export function iniciarCadastro(estado) {
  const secao = document.querySelector('#transactions');
  const abrir = document.querySelector('#new-transaction');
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

  function atualizarCategorias() {
    campos.categoriaId.replaceChildren(new Option('Selecione uma categoria', ''));
    for (const categoria of estado.categorias) {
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

  if (estado) {
    abrir.disabled = false;
    renderizarRegistros(estado);
  }

  function limparAvisos() {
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

  abrir.addEventListener('click', () => {
    limparAvisos();
    origem = abrir;
    abrirFormulario();
  });

  lista.addEventListener('click', event => {
    const botao = event.target.closest('button[data-acao]');
    if (!botao || modal.open || exclusao.open || !estado) return;
    limparAvisos();
    const alvo = verificarOperacao(estado, botao.closest('li').dataset.id);
    if (!alvo.ok) {
      erro.textContent = alvo.erro;
      erro.scrollIntoView({ block: 'nearest' });
      return;
    }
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

  function persistir(resultado, dialogo, botao, mensagem) {
    const aviso = dialogo.querySelector('[role="alert"]');
    aviso.textContent = '';
    if (!resultado.ok) {
      aviso.textContent = resultado.erro ?? '';
      return;
    }
    botao.disabled = true;
    const gravacao = salvarDados(resultado.dados);
    botao.disabled = false;
    if (!gravacao.ok) {
      aviso.textContent = gravacao.erro;
      aviso.scrollIntoView({ block: 'nearest' });
      return;
    }

    estado = gravacao.dados;
    alterado = false;
    const indice = [...lista.children].indexOf(origem.closest('li'));
    dialogo.close();
    renderizarRegistros(estado);
    sucesso.textContent = mensagem;
    // A renderização substitui os botões. Após excluir, focar um vizinho.
    const linha = lista.children[Math.min(indice, lista.children.length - 1)];
    (linha?.querySelector('button') ?? abrir).focus();
  }

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!estado || !modal.open || salvar.disabled) return;
    const entrada = Object.fromEntries(new FormData(form));
    entrada.valorCentavos = converterCentavos(entrada.valor);
    const edicao = idAtual !== null;
    const resultado = edicao ? prepararEdicao(estado, idAtual, entrada) : prepararCadastro(estado, entrada);
    mostrarErros(resultado.erros ?? {});
    persistir(resultado, modal, salvar, edicao ? 'Transação atualizada com sucesso.' : 'Transação salva com sucesso.');
  });

  confirmar.addEventListener('click', () => {
    if (!estado || !exclusao.open || confirmar.disabled) return;
    persistir(prepararExclusao(estado, idAtual, true), exclusao, confirmar, 'Transação excluída com sucesso.');
  });

  return visivel => {
    secao.hidden = !visivel || !estado;
    if (!visivel) {
      limparAvisos();
      if (modal.open) modal.close();
      if (exclusao.open) exclusao.close();
    } else if (alterado && !modal.open) {
      // Retomar o rascunho ao voltar pelo histórico de navegação.
      modal.showModal();
    }
  };
}
