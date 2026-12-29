import { prepararCadastro, gerarId } from '../js/modules/transactions.js';
import { converterCentavos, formatarCentavos, dataLocal } from '../js/utils.js';
import { carregarDados, criarEstadoInicial, salvarDados } from '../js/storage.js';

const resultados = document.querySelector('#resultados');
let aprovados = 0;

function verificar(condicao) {
  if (!condicao) throw new Error('Resultado inesperado');
}

function teste(nome, executar) {
  const item = document.createElement('li');
  try {
    executar();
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

teste('Receita hoje, descrição aparada e modelo exato', () => {
  const estado = criarEstadoInicial();
  const [registro] = prepararCadastro(estado, { ...receita, extra: true }).dados.transacoes;
  verificar(registro.descricao === 'Exemplo' && registro.valorCentavos === 100000);
  verificar(typeof registro.id === 'string' && registro.id && Object.keys(registro).length === 6);
  verificar(estado.transacoes.length === 0);
});

teste('Despesa sem saldo e data bissexta', () => {
  const [registro] = prepararCadastro(criarEstadoInicial(), despesa).dados.transacoes;
  verificar(registro.tipo === 'despesa' && registro.valorCentavos === 20000);
});

teste('IDs distintos, inclusive com colisão ou UUID indisponível', () => {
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
  teste(nome + ' sem alteração do estado', () => {
    const estado = criarEstadoInicial();
    const original = JSON.stringify(estado);
    const resultado = prepararCadastro(estado, { ...receita, ...dados });
    verificar(!resultado.ok && resultado.erros[campo] && JSON.stringify(estado) === original);
  });
}

teste('Dia local próximo da meia-noite', () => {
  verificar(dataLocal(new Date(2024, 0, 1, 23, 59)) === '2024-01-01');
});

teste('Conversão brasileira exata', () => {
  for (const [texto, valor] of [['0,01', 1], ['10,50', 1050], ['150,99', 15099],
    ['1.500,00', 150000], ['1,2', 120], ['29', 2900], ['0,29', 29]]) {
    verificar(converterCentavos(texto) === valor);
  }
});

teste('Rejeitar formatos inválidos e precisão excessiva', () => {
  for (const texto of ['', ' ', '0,00', '-1', '1,234', '1.00', '1.0000', '1234.567',
    '1,000.00', '1e2', '1,', ',01', '1..000', '1 000', null]) {
    verificar(converterCentavos(texto) === null);
  }
});

teste('Limite seguro e apresentação sem arredondamento', () => {
  verificar(converterCentavos('90.071.992.547.409,91') === Number.MAX_SAFE_INTEGER);
  verificar(converterCentavos('90.071.992.547.409,92') === null);
  verificar(formatarCentavos(Number.MAX_SAFE_INTEGER).endsWith('90.071.992.547.409,91'));
  verificar(formatarCentavos(Number.MAX_SAFE_INTEGER - 1).endsWith('90.071.992.547.409,90'));
  verificar(formatarCentavos(1).endsWith('0,01'));
});

teste('Recarregar e preservar a primeira gravação após falha na segunda', () => {
  let documento = null;
  const local = { getItem: () => documento, setItem: (_, valor) => { documento = valor; } };
  const primeiro = prepararCadastro(criarEstadoInicial(), receita).dados;
  verificar(salvarDados(primeiro, local).ok);
  const anterior = carregarDados(local).dados;
  verificar(JSON.stringify(anterior) === JSON.stringify(primeiro));
  local.setItem = () => { throw new DOMException('', 'QuotaExceededError'); };
  verificar(!salvarDados(prepararCadastro(anterior, despesa).dados, local).ok);
  verificar(anterior.transacoes.length === 1 && documento === JSON.stringify(anterior));
});

document.querySelector('#resumo').textContent =
  aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
