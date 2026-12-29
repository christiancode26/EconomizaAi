import { dataLocal, dataValida } from '../utils.js';

export function categoriaCompativel(categorias, categoriaId, tipo) {
  return categorias.some(c => c.id === categoriaId && c.tipo === tipo);
}

export function validarTransacao({ descricao, valorCentavos, tipo, categoriaId, data }, categorias) {
  const erros = {};
  if (!['receita', 'despesa'].includes(tipo)) erros.tipo = 'Escolha receita ou despesa.';
  if (typeof descricao !== 'string' || !descricao.trim()) erros.descricao = 'Informe uma descrição.';
  if (!Number.isSafeInteger(valorCentavos) || valorCentavos <= 0) {
    erros.valor = 'Informe um valor positivo até R$ 90.071.992.547.409,91, como 10,50.';
  }
  if (!categoriaCompativel(categorias, categoriaId, tipo)) {
    erros.categoriaId = 'Escolha uma categoria do tipo selecionado.';
  }
  if (!dataValida(data) || data.startsWith('0000')) erros.data = 'Informe uma data válida.';
  else if (data > dataLocal()) erros.data = 'A data não pode ser futura.';
  return erros;
}

export function gerarId(transacoes, gerador = globalThis.crypto) {
  const ids = new Set(transacoes.map(t => t.id));
  try {
    const uuid = gerador?.randomUUID?.();
    if (uuid && !ids.has(uuid)) return uuid;
  } catch {
    // Ambientes restritos podem bloquear a geração de UUID.
  }
  const prefixo = 'transacao-' + Date.now();
  let indice = 0;
  while (ids.has(prefixo + '-' + indice)) indice++;
  return prefixo + '-' + indice;
}

function montarRegistro(entrada, estado, id) {
  const erros = validarTransacao(entrada, estado.categorias);
  if (Object.keys(erros).length) return { ok: false, erros };

  const { descricao, valorCentavos, tipo, data, categoriaId } = entrada;
  return {
    ok: true,
    transacao: {
      id: id ?? gerarId(estado.transacoes),
      descricao: descricao.trim(),
      valorCentavos, tipo, data, categoriaId,
    },
  };
}

export function criarTransacao(entrada, estado) {
  return montarRegistro(entrada, estado);
}

export function prepararCadastro(estado, entrada) {
  const resultado = criarTransacao(entrada, estado);
  if (!resultado.ok) return resultado;
  return {
    ok: true,
    dados: { ...estado, transacoes: [...estado.transacoes, resultado.transacao] },
  };
}

export function vinculadaAPagamento(estado, id) {
  return estado.contasPagar.some(conta => conta.transacaoId === id);
}

export function localizarTransacao(estado, id) {
  return estado.transacoes.find(registro => registro.id === id);
}

export function verificarOperacao(estado, id) {
  const transacao = localizarTransacao(estado, id);
  if (!transacao) return { ok: false, erro: 'Transação não encontrada.' };
  if (vinculadaAPagamento(estado, id)) {
    return { ok: false, erro: 'Esta transação está vinculada a um pagamento. Gerencie o pagamento em Contas a pagar.' };
  }
  return { ok: true, transacao };
}

export function prepararEdicao(estado, id, entrada) {
  const alvo = verificarOperacao(estado, id);
  if (!alvo.ok) return alvo;
  const resultado = montarRegistro(entrada, estado, alvo.transacao.id);
  if (!resultado.ok) return resultado;

  const transacoes = estado.transacoes.map(t => t.id === id ? resultado.transacao : t);
  return { ok: true, dados: { ...estado, transacoes } };
}

export function prepararExclusao(estado, id, confirmada) {
  const alvo = verificarOperacao(estado, id);
  if (!alvo.ok) return alvo;
  if (confirmada !== true) return { ok: false, cancelada: true };

  const transacoes = estado.transacoes.filter(t => t.id !== id);
  return { ok: true, dados: { ...estado, transacoes } };
}

export function ordenarTransacoes(transacoes) {
  // O cadastro acrescenta ao final. A ordenação estável mantém os empates na ordem inversa.
  return [...transacoes].reverse().sort((a, b) => {
    if (a.data === b.data) return 0;
    return a.data > b.data ? -1 : 1;
  });
}

export function filtrarTransacoes(transacoes, { dataInicial = '', dataFinal = '', categoriaId = '' } = {}) {
  for (const [campo, data] of Object.entries({ dataInicial, dataFinal })) {
    if (data !== '' && (!dataValida(data) || data.startsWith('0000'))) {
      const limite = campo === 'dataInicial' ? 'inicial' : 'final';
      return { ok: false, campo, erro: 'Informe uma data ' + limite + ' válida.' };
    }
  }
  if (dataInicial && dataFinal && dataInicial > dataFinal) {
    return { ok: false, campo: 'dataInicial', erro: 'A data inicial não pode ser posterior à data final.' };
  }

  const registros = transacoes.filter(t =>
    (!dataInicial || t.data >= dataInicial) &&
    (!dataFinal || t.data <= dataFinal) &&
    (!categoriaId || t.categoriaId === categoriaId)
  );
  return { ok: true, dados: ordenarTransacoes(registros) };
}
