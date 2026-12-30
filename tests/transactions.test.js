import {
  prepararCadastro, gerarId, prepararEdicao, prepararExclusao, localizarTransacao,
  filtrarTransacoes, ordenarTransacoes,
} from '../js/modules/transactions.js';
import { converterCentavos, formatarCentavos, formatarEntrada, dataLocal } from '../js/utils.js';
import { carregarDados, criarEstadoInicial, salvarDados } from '../js/storage.js';

const resultados = document.querySelector('#resultados');
let aprovados = 0;

function verificar(condicao) {
  if (!condicao) throw new Error('Resultado inesperado');
}

async function teste(nome, executar) {
  const item = document.createElement('li');
  try {
    await executar();
    item.textContent = 'Passou — ' + nome;
    aprovados++;
  } catch (erro) {
    item.textContent = 'Falhou — ' + nome + ' — ' + erro.message;
  }
  resultados.append(item);
}

const receita = {
  descricao: '  Exemplo  ', tipo: 'receita', valorCentavos: 100000,
  categoriaId: 'cat-receita-salario', data: dataLocal(),
};
const despesa = {
  descricao: 'Mercado', tipo: 'despesa', valorCentavos: 20000,
  categoriaId: 'cat-despesa-alimentacao', data: '2024-02-29',
};

await teste('Receita hoje, descrição aparada e modelo exato', () => {
  const estado = criarEstadoInicial();
  const [registro] = prepararCadastro(estado, { ...receita, extra: true }).dados.transacoes;
  verificar(registro.descricao === 'Exemplo' && registro.valorCentavos === 100000);
  verificar(typeof registro.id === 'string' && registro.id && Object.keys(registro).length === 6);
  verificar(estado.transacoes.length === 0);
});

await teste('Despesa sem saldo e data bissexta', () => {
  const [registro] = prepararCadastro(criarEstadoInicial(), despesa).dados.transacoes;
  verificar(registro.tipo === 'despesa' && registro.valorCentavos === 20000);
});

await teste('IDs distintos, inclusive com colisão ou UUID indisponível', () => {
  const primeiro = prepararCadastro(criarEstadoInicial(), receita).dados;
  const registros = prepararCadastro(primeiro, receita).dados.transacoes;
  verificar(registros[0].id !== registros[1].id && primeiro.transacoes.length === 1);
  for (const fonte of [null, { randomUUID: () => registros[0].id }, { randomUUID() { throw Error(); } }]) {
    const id = gerarId(registros, fonte);
    verificar(typeof id === 'string' && !registros.some(t => t.id === id));
  }
});

const amanha = new Date();
amanha.setDate(amanha.getDate() + 1);
for (const [nome, dados, campo] of [
  ['Descrição vazia', { descricao: '  ' }, 'descricao'],
  ['Zero', { valorCentavos: 0 }, 'valor'],
  ['Negativo', { valorCentavos: -1 }, 'valor'],
  ['Centavos fracionários', { valorCentavos: 1.2 }, 'valor'],
  ['Inteiro inseguro', { valorCentavos: Number.MAX_SAFE_INTEGER + 1 }, 'valor'],
  ['Tipo inválido', { tipo: 'outro' }, 'tipo'],
  ['Categoria inexistente', { categoriaId: 'teste' }, 'categoriaId'],
  ['Categoria incompatível', { categoriaId: despesa.categoriaId }, 'categoriaId'],
  ['Data inexistente', { data: '2023-02-29' }, 'data'],
  ['Data malformada', { data: '2024-2-01' }, 'data'],
  ['Amanhã', { data: dataLocal(amanha) }, 'data'],
]) {
  await teste(nome + ' sem alteração do estado', () => {
    const estado = criarEstadoInicial();
    const original = JSON.stringify(estado);
    const resultado = prepararCadastro(estado, { ...receita, ...dados });
    verificar(!resultado.ok && resultado.erros[campo] && JSON.stringify(estado) === original);
  });
}

await teste('Dia local próximo da meia-noite', () => {
  verificar(dataLocal(new Date(2024, 0, 1, 23, 59)) === '2024-01-01');
});

await teste('Conversão brasileira exata', () => {
  for (const [texto, valor] of [['0,01', 1], ['10,50', 1050], ['150,99', 15099],
    ['1.500,00', 150000], ['1,2', 120], ['29', 2900], ['0,29', 29]]) {
    verificar(converterCentavos(texto) === valor);
  }
});

await teste('Rejeitar formatos inválidos e precisão excessiva', () => {
  for (const texto of ['', ' ', '0,00', '-1', '1,234', '1.00', '1.0000', '1234.567',
    '1,000.00', '1e2', '1,', ',01', '1..000', '1 000', null]) {
    verificar(converterCentavos(texto) === null);
  }
});

await teste('Limite seguro e apresentação sem arredondamento', () => {
  verificar(converterCentavos('90.071.992.547.409,91') === Number.MAX_SAFE_INTEGER);
  verificar(converterCentavos('90.071.992.547.409,92') === null);
  verificar(formatarCentavos(Number.MAX_SAFE_INTEGER).endsWith('90.071.992.547.409,91'));
  verificar(formatarCentavos(Number.MAX_SAFE_INTEGER - 1).endsWith('90.071.992.547.409,90'));
  verificar(formatarCentavos(1).endsWith('0,01'));
});

await teste('Recarregar e preservar a primeira gravação após falha na segunda', async () => {
  let documento = null;
  const local = { getItem: () => documento, setItem: (_, valor) => { documento = valor; } };
  const primeiro = prepararCadastro(criarEstadoInicial(), receita).dados;
  verificar((await salvarDados(primeiro, local)).ok);
  const anterior = (await carregarDados(local)).dados;
  verificar(JSON.stringify(anterior) === JSON.stringify(primeiro));
  local.setItem = () => { throw new DOMException('', 'QuotaExceededError'); };
  verificar(!(await salvarDados(prepararCadastro(anterior, despesa).dados, local, anterior)).ok);
  verificar(anterior.transacoes.length === 1 && documento === JSON.stringify(anterior));
});

function criarCenario() {
  const estado = criarEstadoInicial();
  estado.transacoes = [{ ...despesa, id: 'a' }, { ...receita, descricao: 'Exemplo', id: 'b' }];
  return estado;
}

await teste('Editar os cinco campos mantendo ID, quantidade, posição e demais registros', () => {
  const estado = criarCenario();
  const antes = JSON.stringify(estado);
  const novo = prepararEdicao(estado, 'a', { ...receita, id: 'outro' }).dados;
  verificar(novo.transacoes.length === 2 && novo.transacoes[0].id === 'a');
  const t = localizarTransacao(novo, 'a');
  verificar(t.descricao === 'Exemplo' && t.valorCentavos === receita.valorCentavos);
  verificar(t.data === receita.data && t.tipo === 'receita' && t.categoriaId === receita.categoriaId);
  verificar(novo.transacoes[1] === estado.transacoes[1] && JSON.stringify(estado) === antes);
});

await teste('Trocar receita por despesa', () => {
  const novo = prepararEdicao(criarCenario(), 'b', despesa).dados;
  verificar(localizarTransacao(novo, 'b').tipo === 'despesa');
});

await teste('Preencher e salvar novamente sem perda de centavos', () => {
  for (const valor of [1, 29, 1050, Number.MAX_SAFE_INTEGER - 1, Number.MAX_SAFE_INTEGER]) {
    const valorCentavos = converterCentavos(formatarEntrada(valor));
    const novo = prepararEdicao(criarCenario(), 'a', { ...despesa, valorCentavos }).dados;
    verificar(novo.transacoes[0].valorCentavos === valor);
  }
});

for (const [campo, alteracao] of [
  ['categoriaId', { tipo: 'receita' }],
  ['descricao', { descricao: '   ' }],
  ['valor', { valorCentavos: 0 }],
  ['tipo', { tipo: 'outro' }],
  ['data', { data: dataLocal(amanha) }],
]) {
  await teste('Rejeitar edição inválida de ' + campo, () => {
    const estado = criarCenario();
    const antes = JSON.stringify(estado);
    const resultado = prepararEdicao(estado, 'a', { ...despesa, ...alteracao });
    verificar(!resultado.ok && resultado.erros[campo] && JSON.stringify(estado) === antes);
  });
}

await teste('Excluir somente o ID confirmado preservando o estado anterior', () => {
  const estado = criarCenario();
  const antes = JSON.stringify(estado);
  const novo = prepararExclusao(estado, 'a', true).dados;
  verificar(novo.transacoes.length === 1 && novo.transacoes[0] === estado.transacoes[1]);
  verificar(JSON.stringify(estado) === antes);
});

await teste('Cancelamento ou ausência de confirmação não autoriza gravação', async () => {
  const estado = criarCenario();
  const antes = JSON.stringify(estado);
  let escritas = 0;
  const local = { getItem: () => antes, setItem: () => { escritas++; } };
  for (const resposta of [false, undefined, 'true']) {
    const resultado = prepararExclusao(estado, 'a', resposta);
    if (resultado.ok) await salvarDados(resultado.dados, local, estado);
    verificar(resultado.cancelada && !resultado.dados);
  }
  verificar(escritas === 0 && JSON.stringify(estado) === antes);
});

for (const [nome, preparar] of [
  ['edição', (estado, id) => prepararEdicao(estado, id, receita)],
  ['exclusão', (estado, id) => prepararExclusao(estado, id, true)],
]) {
  await teste('ID inexistente impede ' + nome, () => {
    const estado = criarCenario();
    const antes = JSON.stringify(estado);
    const resultado = preparar(estado, 'ausente');
    verificar(!resultado.ok && resultado.erro && JSON.stringify(estado) === antes);
  });

  await teste('Pagamento vinculado impede ' + nome, () => {
    const estado = criarCenario();
    estado.contasPagar.push({
      id: 'conta', descricao: 'Teste', categoriaId: despesa.categoriaId,
      dataVencimento: despesa.data, valorCentavos: despesa.valorCentavos, transacaoId: 'a',
    });
    const antes = JSON.stringify(estado);
    const resultado = preparar(estado, 'a');
    verificar(!resultado.ok && resultado.erro.includes('Contas a pagar'));
    verificar(JSON.stringify(estado) === antes && preparar(estado, 'b').ok);
  });

  await teste('Falha de escrita e recarga após nova tentativa de ' + nome, async () => {
    const estado = criarCenario();
    const antes = JSON.stringify(estado);
    let documento = antes;
    const local = { getItem: () => documento, setItem() { throw Error(); } };
    const novo = preparar(estado, 'a').dados;
    verificar(!(await salvarDados(novo, local, estado)).ok && documento === antes && JSON.stringify(estado) === antes);
    local.setItem = (_, valor) => { documento = valor; };
    verificar((await salvarDados(novo, local, estado)).ok);
    verificar(JSON.stringify((await carregarDados(local)).dados) === JSON.stringify(novo));
  });
}

const historico = Object.freeze([
  { ...receita, id: 'a', data: '2024-03-01' },
  { ...despesa, id: 'b', data: '2024-02-29' },
  { ...despesa, id: 'c', data: '2023-12-31' },
  { ...receita, id: 'd', data: '2024-02-29' },
  { ...despesa, id: 'e', data: '2024-03-31' },
].map(Object.freeze));

function conferirHistorico(lista, filtros, esperado) {
  const consulta = filtrarTransacoes(lista, filtros);
  verificar(consulta.ok);
  verificar(consulta.dados.map(t => t.id).join(',') === esperado);
  verificar(consulta.dados.every(t => lista.includes(t)));
}

const periodo = { dataInicial: '2024-02-29', dataFinal: '2024-03-01' };
const mercado = { categoriaId: despesa.categoriaId };

for (const [nome, filtros, esperado] of [
  ['CT009 — Histórico completo', undefined, 'e,a,d,b,c'],
  ['CT011 — Somente início inclusivo', { dataInicial: periodo.dataInicial }, 'e,a,d,b'],
  ['CT011 — Somente fim inclusivo', { dataFinal: periodo.dataFinal }, 'a,d,b,c'],
  ['CT011 — Intervalo fechado', periodo, 'a,d,b'],
  ['Mesmo dia, cadastro mais recente primeiro', { ...periodo, dataFinal: periodo.dataInicial }, 'd,b'],
  ['CT012 — Categoria por ID', mercado, 'e,b,c'],
  ['Nome não substitui ID', { categoriaId: 'Alimentação' }, ''],
  ['CT013 — Categoria e período simultâneos', { ...mercado, ...periodo }, 'b'],
  ['Período sem resultados', { dataFinal: '2023-01-01' }, ''],
  ['Consulta futura permitida', { dataInicial: '9999-12-31' }, ''],
  ['Limites e categoria vazios', { dataInicial: '', dataFinal: '', categoriaId: '' }, 'e,a,d,b,c'],
]) {
  await teste(nome, () => conferirHistorico(historico, filtros, esperado));
}

await teste('Ordenação preserva coleção original e identidade dos registros', () => {
  const ordenados = ordenarTransacoes(historico);
  verificar(ordenados !== historico && ordenados[0] === historico[4]);
  verificar(ordenados[2] === historico[3] && ordenados[3] === historico[1]);
  verificar(historico.map(t => t.id).join('') === 'abcde');
});

await teste('CT013 — Limpar após combinar filtros recupera todo o histórico', () => {
  conferirHistorico(historico, { ...periodo, ...mercado }, 'b');
  conferirHistorico(historico, {}, 'e,a,d,b,c');
});

for (const [nome, filtros] of [
  ['Intervalo invertido', { dataInicial: '2024-01-01', dataFinal: '2023-12-31' }],
  ['Início inexistente', { dataInicial: '2023-02-29' }],
  ['Fim inexistente', { dataFinal: '2024-04-31' }],
  ['Ano zero', { dataInicial: '0000-01-01' }],
  ['Data incompleta', { dataFinal: null }],
  ['Formato inválido', { dataInicial: '01/03/2024' }],
]) {
  await teste(nome, () => {
    const consulta = filtrarTransacoes(historico, filtros);
    verificar(!consulta.ok && consulta.erro && consulta.campo && !consulta.dados);
  });
}

await teste('Cadastro sob filtro inclui somente registros correspondentes', () => {
  const inicial = criarEstadoInicial();
  const primeiro = prepararCadastro(inicial, despesa).dados;
  const segundo = prepararCadastro(primeiro, receita).dados;
  conferirHistorico(segundo.transacoes, mercado, primeiro.transacoes[0].id);
  verificar(segundo.transacoes.length === 2);
});

await teste('Editar pelo ID retira apenas a correspondência do filtro', () => {
  const estado = { ...criarEstadoInicial(), transacoes: historico };
  const filtros = { ...mercado, ...periodo };
  const [alvo] = filtrarTransacoes(historico, filtros).dados;
  const novo = prepararEdicao(estado, alvo.id, { ...despesa, data: '2024-01-01' }).dados;
  conferirHistorico(novo.transacoes, filtros, '');
  conferirHistorico(novo.transacoes, {}, 'e,a,d,b,c');
  verificar(localizarTransacao(novo, 'b').data === '2024-01-01' && novo.transacoes[0] === historico[0]);
});

await teste('Excluir pelo ID filtrado preserva registros ocultos', () => {
  const estado = { ...criarEstadoInicial(), transacoes: historico };
  const [alvo] = filtrarTransacoes(historico, mercado).dados;
  const novo = prepararExclusao(estado, alvo.id, true).dados;
  conferirHistorico(novo.transacoes, mercado, 'b,c');
  conferirHistorico(novo.transacoes, {}, 'a,d,b,c');
  verificar(!localizarTransacao(novo, 'e'));
});

document.querySelector('#resumo').textContent =
  aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
