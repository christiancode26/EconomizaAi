import { dataValida } from '../utils.js';

const LIMITE = BigInt(Number.MAX_SAFE_INTEGER);

function calcular(transacoes, mes, ano, indicador) {
  if (!Array.isArray(transacoes)) {
    return { ok: false, erro: 'Informe uma lista de transações.' };
  }

  let periodo = null;
  if (indicador !== 'saldoGlobalCentavos') {
    if (!Number.isInteger(mes) || mes < 1 || mes > 12 ||
        !Number.isInteger(ano) || ano < 1 || ano > 9999) {
      return { ok: false, erro: 'Informe um mês de 1 a 12 e um ano de 1 a 9999, ambos inteiros.' };
    }
    periodo = String(ano).padStart(4, '0') + '-' + String(mes).padStart(2, '0');
  }

  let global = 0n;
  let acumulado = 0n;
  let receitas = 0n;
  let despesas = 0n;

  for (const transacao of transacoes) {
    const { tipo, valorCentavos, data } = transacao ?? {};
    if (tipo !== 'receita' && tipo !== 'despesa') {
      return { ok: false, erro: 'Há uma transação com tipo inválido.' };
    }
    if (!Number.isSafeInteger(valorCentavos) || valorCentavos <= 0) {
      return { ok: false, erro: 'Cada valor deve ser um inteiro seguro positivo em centavos.' };
    }
    if (!dataValida(data) || data.startsWith('0000')) {
      return { ok: false, erro: 'Há uma transação com data inválida. Use YYYY-MM-DD.' };
    }

    const valor = BigInt(valorCentavos);
    const movimento = tipo === 'receita' ? valor : -valor;
    global += movimento;
    if (periodo === null) continue;

    // Com datas válidas, comparar AAAA-MM inclui todo o último dia sem usar horários.
    const competencia = data.slice(0, 7);
    if (competencia <= periodo) acumulado += movimento;
    if (competencia === periodo) {
      if (tipo === 'receita') receitas += valor;
      else despesas += valor;
    }
  }

  const totais = {
    saldoGlobalCentavos: global,
    saldoAcumuladoCentavos: acumulado,
    receitasMensaisCentavos: receitas,
    despesasMensaisCentavos: despesas,
    resultadoMensalCentavos: receitas - despesas,
  };

  // Somente os resultados solicitados precisam caber em Number.
  const dados = {};
  for (const chave of indicador ? [indicador] : Object.keys(totais)) {
    const valor = totais[chave];
    if (valor < -LIMITE || valor > LIMITE) {
      return { ok: false, erro: 'O resultado de ' + chave + ' excede o limite seguro em centavos.' };
    }
    dados[chave] = Number(valor);
  }
  return { ok: true, dados: indicador ? dados[indicador] : dados };
}

export function calcularSaldoGlobal(transacoes) {
  return calcular(transacoes, null, null, 'saldoGlobalCentavos');
}

export function calcularSaldoAcumulado(transacoes, mes, ano) {
  return calcular(transacoes, mes, ano, 'saldoAcumuladoCentavos');
}

export function calcularReceitasMensais(transacoes, mes, ano) {
  return calcular(transacoes, mes, ano, 'receitasMensaisCentavos');
}

export function calcularDespesasMensais(transacoes, mes, ano) {
  return calcular(transacoes, mes, ano, 'despesasMensaisCentavos');
}

export function calcularResultadoMensal(transacoes, mes, ano) {
  return calcular(transacoes, mes, ano, 'resultadoMensalCentavos');
}

export function obterResumoFinanceiro(transacoes, mes, ano) {
  return calcular(transacoes, mes, ano);
}
