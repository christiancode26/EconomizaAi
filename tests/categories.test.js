import { obterCategoriasPredefinidas, prepararCategorias } from '../js/modules/categories.js';
import { carregarDados, criarEstadoInicial, salvarDados, validarDados } from '../js/storage.js';

// Referência independente do módulo, conforme a seção 9 do modelo de dados.
const esperadas = [
  ['cat-receita-salario', 'Salário', 'receita', '#087C60'],
  ['cat-receita-freelance', 'Freelance', 'receita', '#0D9488'],
  ['cat-receita-rendimentos', 'Rendimentos', 'receita', '#2563EB'],
  ['cat-receita-presentes', 'Presentes', 'receita', '#9333EA'],
  ['cat-receita-outras', 'Outras receitas', 'receita', '#64748B'],
  ['cat-despesa-alimentacao', 'Alimentação', 'despesa', '#D5A24C'],
  ['cat-despesa-moradia', 'Moradia', 'despesa', '#2563EB'],
  ['cat-despesa-transporte', 'Transporte', 'despesa', '#0891B2'],
  ['cat-despesa-educacao', 'Educação', 'despesa', '#7C3AED'],
  ['cat-despesa-saude', 'Saúde', 'despesa', '#B94B50'],
  ['cat-despesa-lazer', 'Lazer', 'despesa', '#DB2777'],
  ['cat-despesa-compras', 'Compras', 'despesa', '#EA580C'],
  ['cat-despesa-assinaturas', 'Assinaturas', 'despesa', '#4F46E5'],
  ['cat-despesa-outras', 'Outras despesas', 'despesa', '#64748B'],
];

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

function simular(conteudo = null) {
  return {
    conteudo,
    escritas: 0,
    getItem() { return this.conteudo; },
    setItem(chave, valor) {
      verificar(chave === 'economizaai_data');
      this.escritas++;
      this.conteudo = valor;
    },
  };
}

function conferirCatalogo(categorias) {
  verificar(categorias.filter(c => c.predefinida).length === 14);
  for (const [id, nome, tipo, cor] of esperadas) {
    const registro = categorias.find(c => c.id === id);
    verificar(registro?.nome === nome && registro.tipo === tipo &&
      registro.cor === cor && registro.predefinida === true);
  }
}

function personalizada() {
  return { id: 'teste', nome: 'Exemplo', tipo: 'despesa', cor: '#123456', predefinida: false };
}

await teste('Catálogo oficial completo e exato', () => {
  const categorias = obterCategoriasPredefinidas();
  verificar(categorias.length === 14);
  verificar(categorias.filter(c => c.tipo === 'receita').length === 5);
  verificar(categorias.filter(c => c.tipo === 'despesa').length === 9);
  conferirCatalogo(categorias);
});

await teste('Objetos independentes entre estados e catálogo', () => {
  const primeiro = criarEstadoInicial();
  const segundo = criarEstadoInicial();
  primeiro.categorias[0].nome = 'Alterado';
  conferirCatalogo(segundo.categorias);
  conferirCatalogo(obterCategoriasPredefinidas());
});

await teste('CT057 — Primeiro acesso e recargas sem duplicação ou nova gravação', async () => {
  const local = simular();
  for (let i = 0; i < 4; i++) {
    const leitura = await carregarDados(local);
    verificar(leitura.ok && leitura.dados.categorias.length === 14);
    conferirCatalogo(leitura.dados.categorias);
  }
  verificar(local.escritas === 1);
});

await teste('Estado da T04 com categorias vazias e perfil personalizado', async () => {
  const antigo = criarEstadoInicial();
  antigo.categorias = [];
  antigo.configuracao.nomeUsuario = 'Perfil fictício';
  antigo.configuracao.tema = 'escuro';
  const local = simular(JSON.stringify(antigo));
  const leitura = await carregarDados(local);
  verificar(leitura.ok && local.escritas === 1);
  conferirCatalogo(leitura.dados.categorias);
  verificar(JSON.stringify({ ...leitura.dados, categorias: [] }) === JSON.stringify(antigo));
});

await teste('Catálogo parcial preserva ordem, personalizadas, vínculos e demais coleções', async () => {
  const dados = criarEstadoInicial();
  dados.categorias = [personalizada(), dados.categorias[3]];
  dados.transacoes.push({ id: 't', descricao: 'Teste', tipo: 'despesa', categoriaId: 'teste',
    data: '2024-02-01', valorCentavos: 100 });
  dados.contasPagar.push({ id: 'p', descricao: 'Teste', categoriaId: 'teste', transacaoId: 't',
    dataVencimento: '2024-02-01', valorCentavos: 100 });
  dados.metas.push({ id: 'm', nome: 'Teste', valorAlvoCentavos: 500, valorAcumuladoCentavos: 0 });
  dados.orcamentos.push({ id: 'o', mes: 2, ano: 2024, categoriaId: 'teste', valorLimiteCentavos: 200 });
  const original = JSON.stringify(dados);
  const local = simular(original);
  const preparado = prepararCategorias(dados);
  verificar(JSON.stringify(dados) === original && preparado.categorias.length === 15);
  const leitura = await carregarDados(local);
  verificar(leitura.ok && JSON.stringify(leitura.dados) === local.conteudo);
  conferirCatalogo(leitura.dados.categorias);
  const categorias = leitura.dados.categorias.slice(0, 2);
  verificar(JSON.stringify({ ...leitura.dados, categorias }) === original);
  verificar((await carregarDados(local)).ok && local.escritas === 1);
});

await teste('Nome igual em tipos diferentes é permitido', () => {
  const dados = criarEstadoInicial();
  dados.categorias.push({ ...personalizada(), nome: 'Salário' });
  verificar(validarDados(dados).ok);
});

const conflitos = {
  'ID duplicado': lista => lista.push({ ...lista[0] }),
  'ID reservado em categoria personalizada': lista => { lista[0].predefinida = false; },
  'nome oficial alterado': lista => { lista[0].nome = 'Outro'; },
  'cor oficial alterada': lista => { lista[0].cor = '#000000'; },
  'tipo oficial alterado': lista => { lista[0].tipo = 'despesa'; },
  'categoria oficial desconhecida': lista => lista.push({ ...personalizada(), predefinida: true }),
  'nome vazio': lista => lista.push({ ...personalizada(), nome: '  ' }),
  'nome reservado mesmo sem a oficial': lista => {
    lista.shift();
    lista.push({ ...personalizada(), nome: '  SALÁRIO ', tipo: 'receita' });
  },
  'nomes personalizados duplicados': lista => {
    lista.push(personalizada(), { ...personalizada(), id: 'outra', nome: ' exEMPLO ' });
  },
};

for (const [nome, alterar] of Object.entries(conflitos)) {
  await teste('Preservar documento com ' + nome, async () => {
    const dados = criarEstadoInicial();
    alterar(dados.categorias);
    const original = JSON.stringify(dados);
    const local = simular(original);
    verificar(!validarDados(dados).ok && !(await carregarDados(local)).ok);
    verificar(!(await salvarDados(criarEstadoInicial(), local)).ok);
    verificar(local.conteudo === original && local.escritas === 0);
  });
}

await teste('Falha de gravação mantém o estado parcial sem confirmar a alteração', async () => {
  const dados = criarEstadoInicial();
  dados.categorias.pop();
  const original = JSON.stringify(dados);
  const local = simular(original);
  local.setItem = () => { throw new DOMException('', 'QuotaExceededError'); };
  const resultado = await carregarDados(local);
  verificar(!resultado.ok && !resultado.dados && resultado.erro.includes('espaço'));
  verificar(local.conteudo === original);
});

await teste('Gravação direta não pode remover uma categoria oficial', async () => {
  const dados = criarEstadoInicial();
  const local = simular(JSON.stringify(dados));
  dados.categorias.pop();
  verificar(!(await salvarDados(dados, local, criarEstadoInicial())).ok && local.escritas === 0);
});

await teste('JSON corrompido e versão incompatível permanecem intactos', async () => {
  for (const original of ['{', JSON.stringify({ ...criarEstadoInicial(), versaoSchema: 2 })]) {
    const local = simular(original);
    verificar(!(await carregarDados(local)).ok && local.conteudo === original && local.escritas === 0);
  }
});

document.querySelector('#resumo').textContent =
  aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
