import { clamp, smooth } from '../lib/math.js';
import { cubicInOut } from '../engine/easing.js';

export function specsSection(root) {
  const scroller = root.querySelector('.specs-scroller');
  if (!scroller) return () => ({ specs:false, specProgress:0, specFade:0 });
  const panel = scroller.querySelector('.specs-panels');
  const compact = matchMedia('(max-width:760px), (max-aspect-ratio:1.04)');
  const pieces = [...panel.children];
  const out = t => 1-(1-clamp(t))**3;

  return (vh,motion) => {
    const rect = scroller.getBoundingClientRect();
    const specs = rect.top < vh && rect.bottom > 0;
    if (!specs) return { specs:false, specProgress:0, specFade:0 };
    // O palco começa a subir enquanto as últimas telas ainda estão saindo.
    // A dobradiça, a câmera e o texto respondem à mesma posição, sem timers.
    const top = rect.top/vh;
    const specProgress = clamp(-rect.top/Math.max(1,rect.height-vh));
    const arrival = motion ? clamp((.46-top)/.706) : 1;
    const opening = cubicInOut(.32+.68*arrival);
    const exit = motion ? smooth(specProgress,.49,.84) : 0;
    const specFade = 1-exit;
    panel.style.opacity = String(out(arrival*2.4)*(1-smooth(exit,0,.5)));
    pieces.forEach((piece,i) => {
      const delay = .45*i/Math.max(1,pieces.length-1);
      piece.style.setProperty('--shown',String(out((arrival-delay)/.55)));
    });
    const stacked = compact.matches;
    // No empilhado, o celular ocupa o vão abaixo dos cartões.
    const panelEnd = stacked ? clamp(panel.getBoundingClientRect().bottom/Math.max(vh,1),0,.92) : 0;
    return {
      specs, specProgress, specFade, opening, stacked,
      specOffset: Math.max(top,0), panelEnd
    };
  };
}
