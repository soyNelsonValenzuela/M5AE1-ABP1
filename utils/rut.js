export const limpiarRut = (v) => String(v ?? '').replace(/\./g, '').replace(/-/g, '').trim().toUpperCase();

export const calcularDV = (cuerpoNum) => {
  let suma = 0, multiplo = 2;
  const str = String(cuerpoNum);
  for (let i = str.length - 1; i >= 0; i--) {
    suma += Number(str[i]) * multiplo;
    multiplo = multiplo === 7 ? 2 : multiplo + 1;
  }
  const resto = 11 - (suma % 11);
  if (resto === 11) return '0';
  if (resto === 10) return 'K';
  return String(resto);
};

export const rutValido = (v) => {
  const limpio = limpiarRut(v);
  if (!/^\d{7,8}[0-9K]$/.test(limpio)) return false;
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  return calcularDV(cuerpo) === dv;
};

export const formatearRut = (v) => {
  const limpio = limpiarRut(v);
  if (!limpio) return '';
  const cuerpo = limpio.slice(0, -1);
  const dv = limpio.slice(-1);
  return `${cuerpo}-${dv}`;
};