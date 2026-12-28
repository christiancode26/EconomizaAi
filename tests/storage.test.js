import { criarEstadoInicial, validarDados, carregarDados, salvarDados } from '../js/storage.js';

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

function simular(conteudo = null) {
  return {
    conteudo,
    escritas: 0,
    getItem(chave) {
      verificar(chave === 'economizaai_data');
      return this.conteudo;
    },
    setItem(chave, valor) {
      verificar(chave === 'economizaai_data');
      this.escritas++;
      this.conteudo = valor;
    },
  };
}

function exemplo() {
  const dados = criarEstadoInicial();
  dados.configuracao.nomeUsuario = 'Perfil fictício';
  dados.categorias.push({
    id: 'c', nome: 'Exemplo', tipo: 'despesa', cor: '#087655', predefinida: false,
  });
  dados.transacoes.push({
    id: 't', descricao: 'Teste', valorCentavos: 125, tipo: 'despesa', categoriaId: 'c', data: '2024-02-29',
  });
  dados.metas.push({ id: 'm', nome: 'Teste', valorAlvoCentavos: 200, valorAcumuladoCentavos: 0 });
  dados.orcamentos.push({ id: 'o', mes: 2, ano: 2024, valorLimiteCentavos: 300, categoriaId: null });
  dados.contasPagar.push({
    id: 'p', descricao: 'Teste', valorCentavos: 125, dataVencimento: '2024-03-01',
    categoriaId: 'c', transacaoId: 't',
  });
  return dados;
}

const colecoes = ['transacoes', 'categorias', 'metas', 'orcamentos', 'contasPagar'];

teste('Estado inicial independente com categorias predefinidas', () => {
  const dados = criarEstadoInicial();
  verificar(dados.versaoSchema === 1 && validarDados(dados).ok);
  verificar(dados.configuracao.id === 'configuracao-001' &&
    dados.configuracao.nomeUsuario === 'Usuário' && dados.configuracao.tema === 'claro');
  for (const campo of colecoes) {
    const quantidade = campo === 'categorias' ? 14 : 0;
    verificar(dados[campo].length === quantidade && dados[campo] !== criarEstadoInicial()[campo]);
  }
});

teste('Inicialização única e leitura sem regravação', () => {
  const local = simular();
  verificar(carregarDados(local).ok && carregarDados(local).ok);
  verificar(local.escritas === 1 && local.conteudo === JSON.stringify(criarEstadoInicial()));
});

teste('Documento completo e recuperação de dados fictícios', () => {
  const local = simular();
  const dados = exemplo();
  verificar(salvarDados(dados, local).ok);
  const leitura = carregarDados(local);
  verificar(leitura.ok && JSON.stringify(leitura.dados) === JSON.stringify(dados));
  verificar(local.escritas === 1);
});

for (const campo of [...colecoes, 'configuracao', 'versaoSchema']) {
  teste('Ausência e tipo incorreto de ' + campo, () => {
    const dados = exemplo();
    delete dados[campo];
    verificar(!validarDados(dados).ok);
    dados[campo] = '1';
    verificar(!validarDados(dados).ok);
  });
}

for (const campo of colecoes) {
  teste('Identificador duplicado e registro incompleto em ' + campo, () => {
    const dados = exemplo();
    dados[campo].push({ ...dados[campo][0] });
    verificar(!validarDados(dados).ok);
    dados[campo] = [{ id: 'teste' }];
    verificar(!validarDados(dados).ok);
  });
}

for (const config of [{ id: 'outro' }, { nomeUsuario: '  ' }, { tema: 'auto' }]) {
  teste('Configuração inválida em ' + Object.keys(config)[0], () => {
    const dados = criarEstadoInicial();
    Object.assign(dados.configuracao, config);
    verificar(!validarDados(dados).ok);
  });
}

const casosInvalidos = {
  'texto vazio': '',
  'JSON incompleto': '{',
  'valor nulo': 'null',
  'lista na raiz': '[]',
  'objeto vazio': '{}',
  'versão incompatível': JSON.stringify({ ...exemplo(), versaoSchema: 2 }),
};

for (const [nome, conteudo] of Object.entries(casosInvalidos)) {
  teste('Rejeitar sem substituir — ' + nome, () => {
    const local = simular(conteudo);
    verificar(!carregarDados(local).ok && !salvarDados(criarEstadoInicial(), local).ok);
    verificar(local.escritas === 0 && local.conteudo === conteudo);
  });
}

const anterior = JSON.stringify(exemplo(), null, 2);
teste('Preservar documento válido exatamente como recebido', () => {
  const local = simular(anterior);
  verificar(carregarDados(local).ok && local.escritas === 0 && local.conteudo === anterior);
});

teste('Falha de leitura não inicializa nem substitui dados', () => {
  const local = simular(anterior);
  local.getItem = () => { throw new Error(); };
  verificar(!carregarDados(local).ok && !salvarDados(exemplo(), local).ok);
  verificar(local.conteudo === anterior && local.escritas === 0);
});

for (const nome of ['SecurityError', 'QuotaExceededError']) {
  teste('Falha de escrita e inicialização — ' + nome, () => {
    const local = simular(anterior);
    local.setItem = () => { throw new DOMException('', nome); };
    const resultado = salvarDados(criarEstadoInicial(), local);
    verificar(!resultado.ok && local.conteudo === anterior);
    if (nome === 'QuotaExceededError') verificar(resultado.erro.includes('espaço'));
    local.conteudo = null;
    verificar(!carregarDados(local).ok && local.conteudo === null);
  });
}

teste('Registro inválido, referência inexistente e falha de serialização', () => {
  const local = simular(anterior);
  const dados = exemplo();
  dados.transacoes[0].categoriaId = 'ausente';
  verificar(!salvarDados(dados, local).ok);
  dados.transacoes[0].categoriaId = 'c';
  dados.transacoes[0].data = '2024-02-30';
  verificar(!salvarDados(dados, local).ok);
  const circular = criarEstadoInicial();
  circular.ciclo = circular;
  verificar(!salvarDados(circular, local).ok);
  verificar(local.escritas === 0 && local.conteudo === anterior);
});

document.querySelector('#resumo').textContent =
  aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
