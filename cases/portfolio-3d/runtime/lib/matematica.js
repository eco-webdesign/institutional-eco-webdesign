export function limitar(valor, minimo, maximo) {
  return Math.min(maximo, Math.max(minimo, valor));
}

export function misturar(a, b, t) {
  return a + (b - a) * t;
}

export function enrolar01(valor) {
  return valor - Math.floor(valor);
}

export function suave(borda0, borda1, valor) {
  const t = limitar((valor - borda0) / Math.max(1e-6, borda1 - borda0), 0, 1);
  return t * t * (3 - 2 * t);
}
