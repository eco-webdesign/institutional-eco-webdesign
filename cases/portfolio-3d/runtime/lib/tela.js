import { razaoPixel } from './dispositivo.js';

export function ajustarCanvas2d(canvas, tetoPixel = 2) {
  const largura = window.innerWidth;
  const altura = window.innerHeight;
  const dpr = razaoPixel(tetoPixel);
  canvas.width = Math.round(largura * dpr);
  canvas.height = Math.round(altura * dpr);
  canvas.style.width = `${largura}px`;
  canvas.style.height = `${altura}px`;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, largura, altura, dpr };
}
