import { urlArquivo } from '../lib/url-arquivo.js';
import { ajustarCanvas2d } from '../lib/tela.js';

export function criarFumaca({ canvas, renderer, estado, caseHost, ehMaria }) {
  const ruido = new Image();
  ruido.src = urlArquivo('assets/webgl/transition/eco-perlin.png');
  const grao = new Image();
  grao.src = urlArquivo('assets/webgl/transition/eco-blue-noise.png');

  function desenhar() {
    if (!canvas) return;
    const { ctx, largura: w, altura: h, dpr } = ajustarCanvas2d(canvas);
    ctx.clearRect(0, 0, w, h);
    const rise = estado.smoke;
    const caseTop = caseHost?.getBoundingClientRect().top ?? window.innerHeight;
    const retTop = document.querySelector('[data-project-return]')?.getBoundingClientRect().top ?? window.innerHeight;
    const specsRect = document.querySelector('.specs-scroller')?.getBoundingClientRect();
    const specsVisible = Boolean(specsRect && specsRect.bottom > 96 && specsRect.top < window.innerHeight);
    const inReturn = !specsVisible && retTop < window.innerHeight * 0.92;
    const inHeroApproach = window.scrollY < 1100 && caseTop >= window.innerHeight && !specsVisible;
    const glitch = inHeroApproach
      ? Math.max(rise, Math.max(0, Math.min(1, (window.scrollY - 620) / 160)))
      : rise;
    if (rise <= 0.001 && glitch <= 0.001) {
      canvas.style.opacity = '0';
      return;
    }
    canvas.style.opacity = '1';
    const source = renderer.domElement;
    const front = h * (1.18 - rise * 1.22);
    const caseEntering = caseTop < window.innerHeight && !inReturn && !specsVisible;
    if (caseEntering || (inReturn && rise > 0.72)) {
      const veilGrad = ctx.createLinearGradient(0, 0, 0, h);
      veilGrad.addColorStop(0, '#03090d');
      veilGrad.addColorStop(0.45, '#07161c');
      veilGrad.addColorStop(1, '#0a242a');
      ctx.fillStyle = veilGrad;
      ctx.fillRect(0, 0, w, h);
      if (ruido.complete) {
        ctx.globalAlpha = 0.18;
        ctx.drawImage(ruido, 0, 0, w, h);
        ctx.globalAlpha = 1;
      }
      return;
    }
    if (source.width && glitch > 0.02) {
      ctx.drawImage(source, 0, 0, w, h);
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.52 * glitch;
      ctx.drawImage(source, 22, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.28 * glitch;
      ctx.drawImage(source, -20, 2, w, h);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      const cover = Math.max(rise, glitch);
      const topLimit = Math.max(80, Math.min(h * 0.42, front + 90));
      const mariaHeroGlitch = ehMaria() && inHeroApproach;
      if (mariaHeroGlitch) {
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.34 * glitch;
        ctx.drawImage(source, 16, 0, w, h);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = 0.18 * glitch;
        ctx.drawImage(source, -14, 1, w, h);
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
      for (let i = 0; i < (mariaHeroGlitch ? 0 : 46); i++) {
        const seed = Math.sin(i * 12.9898 + cover * 7.1) * 43758.5453;
        const n = seed - Math.floor(seed);
        const seed2 = Math.sin(i * 78.233 + cover * 3.7) * 23421.631;
        const m = seed2 - Math.floor(seed2);
        if (n < 0.28) continue;
        const tile = 10 + Math.floor(m * 38);
        const x = Math.floor(n * (w - tile));
        const y = Math.floor(m * topLimit);
        ctx.globalAlpha = 0.55 + n * 0.4;
        ctx.drawImage(
          source,
          x * dpr, y * dpr, tile * dpr, tile * dpr,
          x + (n - 0.5) * 28 * cover, y + (m - 0.5) * 10 * cover, tile, tile
        );
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = 0.28 * cover;
        ctx.drawImage(
          source,
          x * dpr, y * dpr, tile * dpr, tile * dpr,
          x + 8 * cover, y, tile, tile
        );
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
    }
    if (rise > 0.02) {
      const g = ctx.createLinearGradient(0, h, 0, Math.max(0, front - 180));
      g.addColorStop(0, `rgba(4, 22, 28, ${Math.min(1, rise * 1.55)})`);
      g.addColorStop(0.32, `rgba(7, 36, 42, ${Math.min(1, rise * 1.4)})`);
      g.addColorStop(0.62, `rgba(10, 42, 48, ${Math.min(1, 0.95 * rise)})`);
      g.addColorStop(1, 'rgba(8, 28, 34, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      if (ruido.complete) {
        ctx.globalCompositeOperation = 'lighter';
        for (let i = 0; i < 14; i++) {
          const seed = Math.sin(i * 19.17 + rise * 5.3) * 9123.44;
          const n = seed - Math.floor(seed);
          const seed2 = Math.sin(i * 7.91 + rise * 2.8) * 4412.2;
          const m = seed2 - Math.floor(seed2);
          const bw = 90 + n * 160;
          const bh = 70 + m * 120;
          const ox = n * (w + 40) - 40;
          const oy = front - 90 + m * 150 - rise * 40;
          ctx.globalAlpha = (0.14 + n * 0.18) * rise;
          ctx.drawImage(ruido, ox, oy, bw, bh);
        }
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 1;
      }
      if (grao.complete) {
        ctx.globalAlpha = 0.1 * rise;
        ctx.drawImage(grao, 0, 0, w, h);
        ctx.globalAlpha = 1;
      }
    }
  }

  return { desenhar };
}
