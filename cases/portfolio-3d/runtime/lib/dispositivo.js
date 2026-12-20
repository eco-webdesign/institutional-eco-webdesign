export function razaoPixel(teto = 2) {
  return Math.min(window.devicePixelRatio || 1, teto);
}

export function telaPequena(limite = 800) {
  return window.innerWidth < limite;
}

export function ponteiroFino() {
  return window.matchMedia('(pointer: fine)').matches;
}
