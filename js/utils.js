const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export function converterCentavos(entrada) {
  if (typeof entrada !== 'string') return null;
  const texto = entrada.trim();
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(texto)) return null;

  const [reais, fracao = ''] = texto.split(',');
  const centavos = Number(reais.replaceAll('.', '') + fracao.padEnd(2, '0'));
  return Number.isSafeInteger(centavos) && centavos > 0 ? centavos : null;
}

export function formatarEntrada(centavos) {
  if (!Number.isSafeInteger(centavos)) throw new RangeError('Centavos inválidos');
  // Passar a string decimal ao Intl evita perder centavos na divisão por 100.
  const digitos = String(Math.abs(centavos)).padStart(3, '0');
  const sinal = centavos < 0 ? '-' : '';
  return sinal + digitos.slice(0, -2) + ',' + digitos.slice(-2);
}

export function formatarCentavos(centavos) {
  return moeda.format(formatarEntrada(centavos).replace(',', '.'));
}

export function dataLocal(agora = new Date()) {
  const mes = String(agora.getMonth() + 1).padStart(2, '0');
  const dia = String(agora.getDate()).padStart(2, '0');
  return String(agora.getFullYear()).padStart(4, '0') + '-' + mes + '-' + dia;
}

export function dataValida(valor) {
  if (typeof valor !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
  if (valor.startsWith('0000')) return false;
  const data = new Date(valor);
  return Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === valor;
}
