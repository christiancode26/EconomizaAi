import { prepararCadastro } from './modules/transactions.js';
import { converterCentavos, dataLocal, formatarCentavos } from './utils.js';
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
    item.append(texto, valor);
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

  abrir.addEventListener('click', () => {
    sucesso.textContent = '';
    campos.data.max = dataLocal();
    if (!alterado) {
      form.reset();
      campos.data.value = campos.data.max;
      atualizarCategorias();
      mostrarErros({});
      alerta.textContent = '';
    }
    modal.showModal();
  });

  campos.tipo.addEventListener('change', atualizarCategorias);
  form.addEventListener('input', () => { alterado = true; });

  function cancelar(event) {
    event.preventDefault();
    if (alterado && !window.confirm('Descartar os dados preenchidos?')) return;
    alterado = false;
    modal.close();
  }

  modal.addEventListener('cancel', cancelar);
  form.querySelector('[type="button"]').addEventListener('click', cancelar);
  modal.addEventListener('close', () => {
    if (!secao.hidden) abrir.focus();
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (!estado || !modal.open || salvar.disabled) return;
    alerta.textContent = '';
    const entrada = Object.fromEntries(new FormData(form));
    entrada.valorCentavos = converterCentavos(entrada.valor);
    const resultado = prepararCadastro(estado, entrada);
    mostrarErros(resultado.erros ?? {});
    if (!resultado.ok) return;

    salvar.disabled = true;
    const gravacao = salvarDados(resultado.dados);
    salvar.disabled = false;
    if (!gravacao.ok) {
      alerta.textContent = gravacao.erro;
      alerta.scrollIntoView({ block: 'nearest' });
      return;
    }
    estado = gravacao.dados;
    alterado = false;
    modal.close();
    renderizarRegistros(estado);
    sucesso.textContent = 'Transação salva com sucesso.';
  });

  return visivel => {
    secao.hidden = !visivel || !estado;
    if (!visivel) {
      sucesso.textContent = '';
      if (modal.open) modal.close();
    }
  };
}
