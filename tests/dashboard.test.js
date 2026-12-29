import {
  calcularSaldoGlobal, calcularSaldoAcumulado, calcularReceitasMensais,
  calcularDespesasMensais, calcularResultadoMensal, obterResumoFinanceiro,
} from '../js/modules/dashboard.js';
import { prepararCadastro, prepararEdicao, prepararExclusao } from '../js/modules/transactions.js';
import { criarEstadoInicial } from '../js/storage.js';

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

const limite = Number.MAX_SAFE_INTEGER;

function receita(valorCentavos, data = '2024-11-01') {
  return { descricao: 'Exemplo', tipo: 'receita', categoriaId: 'cat-receita-salario', valorCentavos, data };
}

function despesa(valorCentavos, data = '2024-11-01') {
  return { descricao: 'Mercado', tipo: 'despesa', categoriaId: 'cat-despesa-alimentacao', valorCentavos, data };
}

function dados(resultado) {
  if (!resultado.ok) throw Error(resultado.erro);
  return resultado.dados;
}

function rejeitado(resultado) {
  verificar(resultado.ok === false && resultado.erro && !('dados' in resultado));
}

function conferir(lista, mes, ano, global, acumulado, receitas, despesas, resultado) {
  const resumo = dados(obterResumoFinanceiro(lista, mes, ano));
  const esperados = {
    saldoGlobalCentavos: global,
    saldoAcumuladoCentavos: acumulado,
    receitasMensaisCentavos: receitas,
    despesasMensaisCentavos: despesas,
    resultadoMensalCentavos: resultado,
  };
  for (const [nome, esperado] of Object.entries(esperados)) {
    if (resumo[nome] !== esperado) throw Error(nome + ' em ' + mes + '/' + ano + ' = ' + resumo[nome]);
  }
  verificar(dados(calcularSaldoGlobal(lista)) === global);
  verificar(dados(calcularSaldoAcumulado(lista, mes, ano)) === acumulado);
  verificar(dados(calcularReceitasMensais(lista, mes, ano)) === receitas);
  verificar(dados(calcularDespesasMensais(lista, mes, ano)) === despesas);
  verificar(dados(calcularResultadoMensal(lista, mes, ano)) === resultado);
}

for (const [nome, lista, entradas, saidas, saldo] of [
  ['Sem movimentações', [], 0, 0, 0],
  ['Saldo positivo', [receita(350000), despesa(80000)], 350000, 80000, 270000],
  ['Saldo negativo', [receita(50000), despesa(80000)], 50000, 80000, -30000],
  ['Saldo zero', [despesa(300), receita(300)], 300, 300, 0],
  ['Somente receitas', [receita(1), receita(2)], 3, 0, 3],
  ['Somente despesas', [despesa(20), despesa(10)], 0, 30, -30],
  ['CT054 — Dez e vinte centavos', [receita(10), receita(20)], 30, 0, 30],
  ['CT103 — Soma exata', [receita(10), receita(20), receita(105)], 135, 0, 135],
  ['Limite positivo', [receita(limite)], limite, 0, limite],
  ['Limite negativo', [despesa(limite)], 0, limite, -limite],
]) {
  teste(nome, () => conferir(lista, 11, 2024, saldo, saldo, entradas, saidas, saldo));
}

teste('CT008 — Saldo global, acumulado e resultado mensal distintos', () => {
  const lista = [receita(300000, '2024-10-01'), despesa(200000, '2024-10-31'),
    receita(250000), despesa(150000)];
  conferir(lista, 10, 2024, 200000, 100000, 300000, 200000, 100000);
  conferir(lista, 11, 2024, 200000, 200000, 250000, 150000, 100000);
});

teste('CT117 — Janeiro, dezembro e novembro com saldo global constante', () => {
  let estado = criarEstadoInicial();
  for (const entrada of [
    receita(100000, '2024-11-30'), receita(50000, '2024-12-01'),
    despesa(20000, '2024-12-31'), receita(90000, '2025-01-01'), despesa(10000, '2025-01-02'),
  ]) {
    estado = dados(prepararCadastro(estado, entrada));
  }
  conferir(estado.transacoes, 1, 2025, 210000, 210000, 90000, 10000, 80000);
  conferir(estado.transacoes, 12, 2024, 210000, 130000, 50000, 20000, 30000);
  conferir(estado.transacoes, 11, 2024, 210000, 100000, 100000, 0, 100000);
});

teste('Fevereiro bissexto inclui dia 29 e exclui março', () => {
  conferir([receita(45, '2024-02-29'), despesa(15, '2024-03-01')], 2, 2024, 30, 45, 45, 0, 45);
});

teste('Mês vazio mantém saldo anterior negativo', () => {
  conferir([despesa(10), receita(25, '2025-01-01')], 12, 2024, 15, -10, 0, 0, 0);
});

teste('Mesmo mês em anos diferentes e fim de fevereiro comum', () => {
  conferir([receita(9, '2023-02-28'), despesa(7, '2024-02-01')], 2, 2024, 2, 2, 0, 7, -7);
});

teste('Períodos inválidos ou ausentes', () => {
  for (const invalido of [undefined, null, '1', 0, -1, 1.5, NaN, Infinity]) {
    rejeitado(obterResumoFinanceiro([], invalido, 2024));
    rejeitado(calcularSaldoAcumulado([], 1, invalido));
  }
  rejeitado(calcularResultadoMensal([], 13, 2024));
  rejeitado(calcularReceitasMensais([], 1, 10000));
});

teste('Anos extremos com quatro dígitos', () => {
  const lista = [receita(1, '0001-01-01'), despesa(2, '9999-12-31')];
  conferir(lista, 1, 1, -1, 1, 1, 0, 1);
  conferir(lista, 12, 9999, -1, -1, 0, 2, -2);
});

teste('Datas inválidas mesmo fora do mês solicitado', () => {
  for (const data of ['2023-02-29', '2024-04-31', '2024-2-01', '0000-01-01', null, '2024-11-01T00:00Z']) {
    rejeitado(calcularDespesasMensais([despesa(1, data)], 11, 2024));
  }
});

teste('Lista, registro ou tipo inválido', () => {
  for (const lista of [null, {}, [null], [{ ...receita(1), tipo: 'saldo' }]]) {
    rejeitado(calcularSaldoGlobal(lista));
  }
});

teste('Centavos inválidos', () => {
  for (const valor of [0, -1, 1.5, '100', null, 1n, Infinity, NaN, limite + 1]) {
    rejeitado(calcularSaldoGlobal([receita(valor)]));
  }
});

for (const movimento of [receita, despesa]) {
  teste('CT108 — Excesso de ' + movimento(1).tipo, () => {
    const lista = [movimento(limite), movimento(1)];
    const original = JSON.stringify(lista);
    rejeitado(calcularSaldoGlobal(lista));
    rejeitado(calcularSaldoAcumulado(lista, 11, 2024));
    rejeitado(calcularResultadoMensal(lista, 11, 2024));
    rejeitado(obterResumoFinanceiro(lista, 11, 2024));
    verificar(JSON.stringify(lista) === original);
  });
}

teste('Compensação exata independente da ordem e sem totais parciais no resumo', () => {
  const a = receita(limite);
  const b = receita(2);
  const c = despesa(2);
  for (const lista of [[a, b, c], [c, a, b], [b, c, a]]) {
    verificar(dados(calcularSaldoGlobal(lista)) === limite);
    verificar(dados(calcularResultadoMensal(lista, 11, 2024)) === limite);
    rejeitado(calcularReceitasMensais(lista, 11, 2024));
    rejeitado(obterResumoFinanceiro(lista, 11, 2024));
  }
});

teste('Saldo global seguro com fechamento anterior fora do limite', () => {
  const lista = [despesa(limite, '2024-10-31'), despesa(1), receita(1, '2024-12-01')];
  verificar(dados(calcularSaldoGlobal(lista)) === -limite);
  rejeitado(calcularSaldoAcumulado(lista, 11, 2024));
  rejeitado(obterResumoFinanceiro(lista, 11, 2024));
  conferir(lista, 12, 2024, -limite, -limite, 1, 0, 1);
});

teste('Lista e registros congelados permanecem intactos', () => {
  const lista = Object.freeze([Object.freeze(despesa(2)), Object.freeze(receita(3, '2024-10-01'))]);
  conferir(lista, 11, 2024, 1, 1, 0, 2, -2);
});

teste('CT051 e RN07 — Recalcular após cadastro, edição e exclusão', () => {
  const inicial = criarEstadoInicial();
  const cadastro = dados(prepararCadastro(inicial, despesa(20000)));
  const id = cadastro.transacoes[0].id;
  conferir(cadastro.transacoes, 11, 2024, -20000, -20000, 0, 20000, -20000);
  const edicao = dados(prepararEdicao(cadastro, id, receita(35000, '2024-10-31')));
  conferir(edicao.transacoes, 11, 2024, 35000, 35000, 0, 0, 0);
  const exclusao = dados(prepararExclusao(edicao, id, true));
  conferir(exclusao.transacoes, 11, 2024, 0, 0, 0, 0, 0);
  verificar(dados(calcularSaldoGlobal(cadastro.transacoes)) === -20000);
});

document.querySelector('#resumo').textContent =
  aprovados + ' de ' + resultados.childElementCount + ' testes aprovados.';
