import {
  obterResumoFinanceiro, calcularSaldoGlobal, calcularSaldoAcumulado,
  calcularReceitasMensais, calcularDespesasMensais, calcularResultadoMensal,
} from './modules/dashboard.js';
import { ordenarTransacoes } from './modules/transactions.js';
import { formatarCentavos } from './utils.js';

const indicadores = {
  saldoGlobalCentavos: calcularSaldoGlobal,
  saldoAcumuladoCentavos: calcularSaldoAcumulado,
  receitasMensaisCentavos: calcularReceitasMensais,
  despesasMensaisCentavos: calcularDespesasMensais,
  resultadoMensalCentavos: calcularResultadoMensal,
};

function exibirValor(chave, valor) {
  const campo = document.getElementById(chave);
  campo.textContent = valor === undefined ? 'Indisponível' : formatarCentavos(valor);
  campo.classList.toggle('long-value', campo.textContent.length > 13);
  campo.classList.toggle('negative', valor < 0 && chave !== 'saldoGlobalCentavos');
  campo.classList.toggle('positive', valor > 0);
}

function mostrarRecentes(estado, periodo) {
  const lista = document.querySelector('#recent');
  const vazio = document.querySelector('#recent-empty');
  const registros = periodo
    ? ordenarTransacoes(estado.transacoes.filter(t => t.data.slice(0, 7) === periodo)).slice(0, 5)
    : [];
  lista.replaceChildren();
  vazio.hidden = registros.length > 0;
  vazio.textContent = periodo ? 'Nenhuma transação neste mês.' : 'Selecione um período válido.';
  const categorias = new Map(estado.categorias.map(c => [c.id, c.nome]));
  for (const registro of registros) {
    const item = document.createElement('li');
    const texto = document.createElement('div');
    texto.textContent = registro.descricao;
    const detalhes = document.createElement('small');
    const data = registro.data.split('-').reverse().join('/');
    detalhes.textContent = categorias.get(registro.categoriaId) + ' · ' + data;
    texto.append(detalhes);
    const valor = document.createElement('strong');
    const receita = registro.tipo === 'receita';
    valor.className = receita ? 'status-success' : 'status-error';
    valor.textContent = (receita ? 'Receita + ' : 'Despesa − ') + formatarCentavos(registro.valorCentavos);
    item.append(texto, valor);
    lista.append(item);
  }
}

export function iniciarDashboard(aplicacao) {
  const mes = document.querySelector('#month');
  const ano = document.querySelector('#year');
  const erro = document.querySelector('#dashboard-error');
  const hoje = new Date();
  const meses = new Intl.DateTimeFormat('pt-BR', { month: 'long' });
  for (let i = 0; i < 12; i++) {
    const nome = meses.format(new Date(2000, i, 1));
    mes.add(new Option(nome[0].toUpperCase() + nome.slice(1), String(i + 1)));
  }
  mes.value = String(hoje.getMonth() + 1);
  ano.value = String(hoje.getFullYear());

  function atualizar() {
    const estado = aplicacao.dados;
    if (!estado) return;
    const numeroMes = Number(mes.value);
    const numeroAno = ano.valueAsNumber;
    const valido = ano.validity.valid && mes.selectedIndex >= 0;
    ano.setAttribute('aria-invalid', String(!ano.validity.valid));
    const periodo = valido ? String(numeroAno).padStart(4, '0') + '-' + mes.value.padStart(2, '0') : null;
    const resumo = obterResumoFinanceiro(estado.transacoes, numeroMes, numeroAno);
    erro.textContent = '';
    if (!valido) erro.textContent = 'Selecione um mês e informe um ano inteiro de 1 a 9999.';
    else if (!resumo.ok) erro.textContent = 'Não foi possível calcular todos os indicadores. Verifique as datas e os limites dos valores.';

    for (const [chave, calcular] of Object.entries(indicadores)) {
      // Em caso de estouro, manter visíveis os demais indicadores seguros.
      const valor = resumo.ok ? resumo.dados[chave] : calcular(estado.transacoes, numeroMes, numeroAno).dados;
      exibirValor(chave, valor);
    }
    mostrarRecentes(estado, periodo);
  }

  if (aplicacao.dados) {
    document.querySelector('#welcome-name').textContent = aplicacao.dados.configuracao.nomeUsuario;
    mes.disabled = ano.disabled = false;
    mes.addEventListener('change', atualizar);
    ano.addEventListener('input', atualizar);
    atualizar();
  }
  return atualizar;
}
