import { criarEstadoInicial, validarDados, carregarDados, salvarDados } from '../js/storage.js';
import { prepararCadastro, prepararEdicao, prepararExclusao } from '../js/modules/transactions.js';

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

await teste('Estado inicial independente com categorias predefinidas', () => {
  const dados = criarEstadoInicial();
  verificar(dados.versaoSchema === 1 && validarDados(dados).ok);
  verificar(dados.configuracao.id === 'configuracao-001' &&
    dados.configuracao.nomeUsuario === 'Usuário' && dados.configuracao.tema === 'claro');
  for (const campo of colecoes) {
    const quantidade = campo === 'categorias' ? 14 : 0;
    verificar(dados[campo].length === quantidade && dados[campo] !== criarEstadoInicial()[campo]);
  }
});

await teste('Inicialização única e leitura sem regravação', async () => {
  const local = simular();
  verificar((await carregarDados(local)).ok && (await carregarDados(local)).ok);
  verificar(local.escritas === 1 && local.conteudo === JSON.stringify(criarEstadoInicial()));
});

await teste('Documento completo e recuperação de dados fictícios', async () => {
  const local = simular();
  const dados = exemplo();
  verificar((await salvarDados(dados, local)).ok);
  const leitura = await carregarDados(local);
  verificar(leitura.ok && JSON.stringify(leitura.dados) === JSON.stringify(dados));
  verificar(local.escritas === 1);
});

for (const campo of [...colecoes, 'configuracao', 'versaoSchema']) {
  await teste('Ausência e tipo incorreto de ' + campo, () => {
    const dados = exemplo();
    delete dados[campo];
    verificar(!validarDados(dados).ok);
    dados[campo] = '1';
    verificar(!validarDados(dados).ok);
  });
}

for (const campo of colecoes) {
  await teste('Identificador duplicado e registro incompleto em ' + campo, () => {
    const dados = exemplo();
    dados[campo].push({ ...dados[campo][0] });
    verificar(!validarDados(dados).ok);
    dados[campo] = [{ id: 'teste' }];
    verificar(!validarDados(dados).ok);
  });
}

for (const config of [{ id: 'outro' }, { nomeUsuario: '  ' }, { tema: 'auto' }]) {
  await teste('Configuração inválida em ' + Object.keys(config)[0], () => {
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
  await teste('Rejeitar sem substituir — ' + nome, async () => {
    const local = simular(conteudo);
    verificar(!(await carregarDados(local)).ok && !(await salvarDados(criarEstadoInicial(), local)).ok);
    verificar(local.escritas === 0 && local.conteudo === conteudo);
  });
}

const anterior = JSON.stringify(exemplo(), null, 2);
await teste('Preservar documento válido exatamente como recebido', async () => {
  const local = simular(anterior);
  verificar((await carregarDados(local)).ok && local.escritas === 0 && local.conteudo === anterior);
});

await teste('Falha de leitura não inicializa nem substitui dados', async () => {
  const local = simular(anterior);
  local.getItem = () => { throw new Error(); };
  verificar(!(await carregarDados(local)).ok && !(await salvarDados(exemplo(), local)).ok);
  verificar(local.conteudo === anterior && local.escritas === 0);
});

for (const nome of ['SecurityError', 'QuotaExceededError']) {
  await teste('Falha de escrita e inicialização — ' + nome, async () => {
    const local = simular(anterior);
    local.setItem = () => { throw new DOMException('', nome); };
    const resultado = await salvarDados(criarEstadoInicial(), local, exemplo());
    verificar(!resultado.ok && local.conteudo === anterior);
    if (nome === 'QuotaExceededError') verificar(resultado.erro.includes('espaço'));
    local.conteudo = null;
    verificar(!(await carregarDados(local)).ok && local.conteudo === null);
  });
}

await teste('Registro inválido, referência inexistente e falha de serialização', async () => {
  const local = simular(anterior);
  const dados = exemplo();
  dados.transacoes[0].categoriaId = 'ausente';
  verificar(!(await salvarDados(dados, local, exemplo())).ok);
  dados.transacoes[0].categoriaId = 'c';
  dados.transacoes[0].data = '2024-02-30';
  verificar(!(await salvarDados(dados, local, exemplo())).ok);
  const circular = criarEstadoInicial();
  circular.ciclo = circular;
  verificar(!(await salvarDados(circular, local, exemplo())).ok);
  verificar(local.escritas === 0 && local.conteudo === anterior);
});

await teste('Ano zero impede carga e sobrescrita do documento original', async () => {
  const dados = exemplo();
  dados.transacoes[0].data = '0000-01-01';
  const original = JSON.stringify(dados);
  const local = simular(original);
  verificar(!(await carregarDados(local)).ok);
  verificar(!(await salvarDados(criarEstadoInicial(), local)).ok);
  verificar(local.escritas === 0 && local.conteudo === original);
});

await teste('Inicialização simultânea cria um único documento', async () => {
  const local = simular();
  const [a, b] = await Promise.all([carregarDados(local), carregarDados(local)]);
  verificar(a.ok && b.ok && local.escritas === 1);
  verificar(JSON.stringify(a.dados) === local.conteudo && JSON.stringify(b.dados) === local.conteudo);
});

function entrada(estado, descricao) {
  return {
    descricao, tipo: 'receita', valorCentavos: 100, data: '2025-01-01',
    categoriaId: estado.categorias.find(c => c.tipo === 'receita').id,
  };
}

function adicionar(estado, descricao) {
  return prepararCadastro(estado, entrada(estado, descricao)).dados;
}

function editar(estado, descricao) {
  return prepararEdicao(estado, estado.transacoes[0].id, entrada(estado, descricao)).dados;
}

function excluir(estado) {
  return prepararExclusao(estado, estado.transacoes[0].id, true).dados;
}

for (const [nome, primeira, segunda] of [
  ['Cadastros concorrentes', adicionar, adicionar],
  ['Edições concorrentes', editar, editar],
  ['Exclusões concorrentes', excluir, excluir],
  ['Edição após exclusão em outra aba', excluir, editar],
]) {
  await teste(nome + ' preservam a primeira gravação', async () => {
    const inicial = adicionar(adicionar(criarEstadoInicial(), 'Alvo'), 'Preservado');
    const local = simular(JSON.stringify(inicial));
    const a = (await carregarDados(local)).dados;
    const b = (await carregarDados(local)).dados;
    const proximo = primeira(a, 'A');
    const [aceita, recusada] = await Promise.all([
      salvarDados(proximo, local, a),
      salvarDados(segunda(b, 'B'), local, b),
    ]);
    verificar(aceita.ok && !recusada.ok && recusada.conflito && local.escritas === 1);
    verificar(local.conteudo === JSON.stringify(proximo) && local.conteudo.includes('Preservado'));
  });
}

await teste('Inicialização e gravação aguardam a mesma trava e releem a base após a espera', async () => {
  const base = criarEstadoInicial();
  const local = simular(JSON.stringify(base));
  const outraAba = JSON.stringify(adicionar(base, 'Externa'));
  let leitura;
  let escrita;
  await navigator.locks.request('economizaai_data', async () => {
    leitura = carregarDados(local);
    escrita = salvarDados(adicionar(base, 'Pendente'), local, base);
    const fila = await navigator.locks.query();
    verificar(fila.pending.filter(item => item.name === 'economizaai_data' && item.mode === 'exclusive').length >= 2);
    verificar(local.escritas === 0);
    local.conteudo = outraAba;
  });
  verificar(JSON.stringify((await leitura).dados) === outraAba);
  verificar((await escrita).conflito && local.conteudo === outraAba && local.escritas === 0);
});

await teste('Chave removida externamente não é recriada por uma aba antiga', async () => {
  const local = simular();
  const base = (await carregarDados(local)).dados;
  local.conteudo = null;
  verificar((await salvarDados(adicionar(base, 'A'), local, base)).conflito);
  verificar(local.conteudo === null && local.escritas === 1);
});

await teste('Falha de quota libera o bloqueio para a próxima operação', async () => {
  const local = simular();
  const base = (await carregarDados(local)).dados;
  const gravar = local.setItem;
  local.setItem = () => { throw new DOMException('', 'QuotaExceededError'); };
  const falhou = await salvarDados(adicionar(base, 'A'), local, base);
  verificar(!falhou.ok && falhou.erro.includes('espaço') && local.conteudo === JSON.stringify(base));
  local.setItem = gravar;
  const nova = await salvarDados(adicionar(base, 'B'), local, base);
  verificar(nova.ok && JSON.parse(local.conteudo).transacoes[0].descricao === 'B');
});

document.querySelector('#resumo').textContent =
  aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
