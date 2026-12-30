import { dataValida } from './utils.js';
import { categoriasValidas, obterCategoriasPredefinidas, prepararCategorias } from './modules/categories.js';

const STORAGE_KEY = 'economizaai_data';
const VERSAO_SCHEMA = 1;
const CONFIG_ID = 'configuracao-001';

// As operações retornam { ok: true, dados } ou { ok: false, erro }.
// Nunca incluir dados do usuário nem detalhes da exceção na mensagem de erro.
function falha(erro) {
  return { ok: false, erro };
}

/** Cria um estado independente com o catálogo oficial, sem gravar. */
export function criarEstadoInicial() {
  return {
    versaoSchema: VERSAO_SCHEMA,
    transacoes: [],
    categorias: obterCategoriasPredefinidas(),
    metas: [],
    orcamentos: [],
    contasPagar: [],
    configuracao: { id: CONFIG_ID, nomeUsuario: 'Usuário', tema: 'claro' },
  };
}

function objeto(valor) {
  return valor !== null && typeof valor === 'object' && !Array.isArray(valor);
}

function texto(valor) {
  return typeof valor === 'string' && valor.trim() !== '';
}

function positivo(valor) {
  return Number.isSafeInteger(valor) && valor > 0;
}

function ausente(valor) {
  return valor === null || valor === undefined;
}

function colecaoValida(registros, validarRegistro) {
  if (!Array.isArray(registros)) return false;
  const ids = new Set();
  for (const registro of registros) {
    if (!objeto(registro) || !texto(registro.id) || ids.has(registro.id)) return false;
    if (!validarRegistro(registro)) return false;
    ids.add(registro.id);
  }
  return true;
}

// Verifica o formato e as referências. Regras de operação, como datas futuras,
// duplicidade de orçamentos e confirmação de pagamentos, pertencem aos módulos de domínio.
function registrosValidos({ categorias, transacoes, metas, orcamentos, contasPagar }) {
  const tipos = new Map(categorias.map(c => [c.id, c.tipo]));
  if (!colecaoValida(transacoes, t =>
    texto(t.descricao) && positivo(t.valorCentavos) && dataValida(t.data) &&
    texto(t.tipo) && tipos.get(t.categoriaId) === t.tipo
  )) return false;

  if (!colecaoValida(metas, m =>
    texto(m.nome) && positivo(m.valorAlvoCentavos) &&
    Number.isSafeInteger(m.valorAcumuladoCentavos) && m.valorAcumuladoCentavos >= 0 &&
    (ausente(m.dataLimite) || dataValida(m.dataLimite))
  )) return false;

  if (!colecaoValida(orcamentos, o =>
    positivo(o.valorLimiteCentavos) && positivo(o.mes) && o.mes <= 12 &&
    positivo(o.ano) && o.ano <= 9999 &&
    (ausente(o.categoriaId) || tipos.get(o.categoriaId) === 'despesa')
  )) return false;

  const pagamentos = new Set(transacoes.filter(t => t.tipo === 'despesa').map(t => t.id));
  return colecaoValida(contasPagar, conta =>
    texto(conta.descricao) && positivo(conta.valorCentavos) && dataValida(conta.dataVencimento) &&
    tipos.get(conta.categoriaId) === 'despesa' &&
    // Cada referência preenchida deve existir e só pode ser usada uma vez.
    (ausente(conta.transacaoId) || pagamentos.delete(conta.transacaoId))
  );
}

/** Valida o esquema sem modificar o estado nem acessar o armazenamento. */
export function validarDados(dados) {
  if (!objeto(dados) || !Object.hasOwn(dados, 'versaoSchema')) {
    return falha('A estrutura dos dados está incompleta.');
  }
  if (dados.versaoSchema !== VERSAO_SCHEMA) {
    return falha('A versão dos dados é incompatível com esta aplicação.');
  }
  const config = dados.configuracao;
  if (!objeto(config) || config.id !== CONFIG_ID || !texto(config.nomeUsuario) ||
      !['claro', 'escuro'].includes(config.tema)) {
    return falha('A configuração armazenada é inválida.');
  }
  if (!categoriasValidas(dados.categorias)) {
    return falha('Há categorias inválidas, duplicadas ou em conflito com o catálogo oficial.');
  }
  if (!registrosValidos(dados)) {
    return falha('As coleções ou os registros financeiros são inválidos.');
  }
  return { ok: true, dados };
}

function lerEstado(armazenamento) {
  let conteudo;
  try {
    conteudo = (armazenamento ?? window.localStorage).getItem(STORAGE_KEY);
  } catch {
    return falha('Não foi possível acessar o armazenamento local. Verifique as permissões do navegador.');
  }
  if (conteudo === null) return { ok: true, dados: null };

  try {
    return validarDados(JSON.parse(conteudo));
  } catch {
    return falha('O conteúdo armazenado não é um documento JSON válido.');
  }
}

// O mesmo bloqueio exclusivo protege inicialização, catálogo e operações financeiras.
async function comBloqueio(operacao) {
  try {
    if (!navigator.locks?.request) {
      return falha('Web Locks indisponível. Use um navegador compatível em HTTPS ou localhost e recarregue a página.');
    }
    return await navigator.locks.request(STORAGE_KEY, { mode: 'exclusive' }, operacao);
  } catch {
    return falha('Não foi possível obter acesso exclusivo aos dados. Verifique as permissões e tente novamente.');
  }
}

export function carregarDados(armazenamento) {
  return comBloqueio(() => inicializar(armazenamento));
}

function inicializar(armazenamento) {
  const leitura = lerEstado(armazenamento);
  if (!leitura.ok) return leitura;
  if (leitura.dados === null) return gravarEstado(criarEstadoInicial(), armazenamento);

  const preparado = prepararCategorias(leitura.dados);
  if (preparado === leitura.dados) return leitura;
  return gravarEstado(preparado, armazenamento);
}

/** A base é o último documento confirmado. Sem base, só se admite uma chave ausente. */
export function salvarDados(dados, armazenamento, base = null) {
  return comBloqueio(() => {
    const atual = lerEstado(armazenamento);
    if (!atual.ok) return atual;
    if (JSON.stringify(atual.dados) !== JSON.stringify(base)) {
      return {
        ok: false,
        conflito: true,
        erro: 'Os dados mudaram em outra aba. Nada foi salvo. Anote suas alterações antes de recarregar a página. Confira os dados atualizados e repita a operação se necessário.',
      };
    }
    return gravarEstado(dados, armazenamento);
  });
}

function gravarEstado(dados, armazenamento) {
  const resultado = validarDados(dados);
  if (!resultado.ok) return resultado;

  let documento;
  let persistido;
  try {
    documento = JSON.stringify(dados);
    persistido = validarDados(JSON.parse(documento));
  } catch {
    return falha('Não foi possível converter os dados para JSON.');
  }

  if (!persistido.ok) return persistido;
  // A leitura aceita o formato parcial da T04, mas novas gravações devem ser completas.
  if (prepararCategorias(persistido.dados) !== persistido.dados) {
    return falha('Não foi possível salvar sem todas as categorias predefinidas.');
  }

  try {
    (armazenamento ?? window.localStorage).setItem(STORAGE_KEY, documento);
    return persistido;
  } catch (erro) {
    if (erro?.name === 'QuotaExceededError') {
      return falha('O espaço de armazenamento local é insuficiente para salvar os dados.');
    }
    return falha('Não foi possível salvar os dados neste navegador.');
  }
}
