// Catálogo oficial de docs/data-model.md, seção 9. Os IDs são estáveis.
const CATEGORIAS = [
  { id: 'cat-receita-salario', nome: 'Salário', tipo: 'receita', cor: '#087C60' },
  { id: 'cat-receita-freelance', nome: 'Freelance', tipo: 'receita', cor: '#0D9488' },
  { id: 'cat-receita-rendimentos', nome: 'Rendimentos', tipo: 'receita', cor: '#2563EB' },
  { id: 'cat-receita-presentes', nome: 'Presentes', tipo: 'receita', cor: '#9333EA' },
  { id: 'cat-receita-outras', nome: 'Outras receitas', tipo: 'receita', cor: '#64748B' },
  { id: 'cat-despesa-alimentacao', nome: 'Alimentação', tipo: 'despesa', cor: '#D5A24C' },
  { id: 'cat-despesa-moradia', nome: 'Moradia', tipo: 'despesa', cor: '#2563EB' },
  { id: 'cat-despesa-transporte', nome: 'Transporte', tipo: 'despesa', cor: '#0891B2' },
  { id: 'cat-despesa-educacao', nome: 'Educação', tipo: 'despesa', cor: '#7C3AED' },
  { id: 'cat-despesa-saude', nome: 'Saúde', tipo: 'despesa', cor: '#B94B50' },
  { id: 'cat-despesa-lazer', nome: 'Lazer', tipo: 'despesa', cor: '#DB2777' },
  { id: 'cat-despesa-compras', nome: 'Compras', tipo: 'despesa', cor: '#EA580C' },
  { id: 'cat-despesa-assinaturas', nome: 'Assinaturas', tipo: 'despesa', cor: '#4F46E5' },
  { id: 'cat-despesa-outras', nome: 'Outras despesas', tipo: 'despesa', cor: '#64748B' },
];

/** Cada chamada entrega novos objetos, sem expor o catálogo para alteração. */
export function obterCategoriasPredefinidas() {
  return CATEGORIAS.map(categoria => ({ ...categoria, predefinida: true }));
}

function chaveNome(categoria) {
  return categoria.tipo + ':' + categoria.nome.trim().toLocaleLowerCase('pt-BR');
}

/** Verifica a identidade das oficiais e reserva seus nomes mesmo em estados parciais. */
export function categoriasValidas(categorias) {
  if (!Array.isArray(categorias)) return false;

  const nomes = new Set(CATEGORIAS.map(chaveNome));
  const ids = new Set();

  for (const categoria of categorias) {
    if (!categoria || typeof categoria.id !== 'string' || !categoria.id.trim() ||
        typeof categoria.nome !== 'string' || !categoria.nome.trim() ||
        !['receita', 'despesa'].includes(categoria.tipo) ||
        typeof categoria.cor !== 'string' || !/^#[\da-f]{6}$/i.test(categoria.cor) ||
        ids.has(categoria.id)) return false;

    ids.add(categoria.id);
    const oficial = CATEGORIAS.find(item => item.id === categoria.id);
    if (oficial) {
      if (categoria.predefinida !== true || categoria.nome !== oficial.nome ||
          categoria.tipo !== oficial.tipo || categoria.cor !== oficial.cor) return false;
    } else {
      const chave = chaveNome(categoria);
      if (categoria.predefinida !== false || nomes.has(chave)) return false;
      nomes.add(chave);
    }
  }
  return true;
}

/** Recebe um estado já validado. Retorna o próprio estado se nada precisa mudar. */
export function prepararCategorias(estado) {
  const existentes = new Set(estado.categorias.map(categoria => categoria.id));
  const faltantes = obterCategoriasPredefinidas().filter(categoria => !existentes.has(categoria.id));
  if (faltantes.length === 0) return estado;
  return { ...estado, categorias: [...estado.categorias, ...faltantes] };
}
