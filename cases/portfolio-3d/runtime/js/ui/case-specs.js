import { clamp, smooth } from '../lib/math.js';
import { cubicInOut } from '../engine/easing.js';

function screensInView(root, vh) {
  const cards = root.querySelectorAll('.carousel__card');
  for (const card of cards) {
    const box = card.getBoundingClientRect();
    if (box.bottom > 0 && box.top < vh && box.right > 0 && box.left < innerWidth) return true;
  }
  return false;
}

export function specsSection(root) {
  const scroller = root.querySelector('.specs-scroller');
  if (!scroller) return () => ({ specs:false, specProgress:0, specFade:0 });
  const panel = scroller.querySelector('.specs-panels');
  const compact = matchMedia('(max-width:760px), (max-aspect-ratio:1.04)');
  const pieces = [...panel.children];
  const out = t => 1-(1-clamp(t))**3;
  const hidden = { specs:false, specProgress:0, specFade:0 };

  return (vh,motion) => {
    const rect = scroller.getBoundingClientRect();
    const inRange = rect.top < vh && rect.bottom > 0;
    // Celular e ficha só entram depois que as telas do carrossel saíram.
    // Na volta, somem antes das telas reaparecerem. Vale nos dois sentidos.
    if (!inRange || screensInView(root, vh)) {
      panel.style.opacity = '0';
      pieces.forEach(piece => piece.style.setProperty('--shown','0'));
      return hidden;
    }
    const top = rect.top/vh;
    const specProgress = clamp(-rect.top/Math.max(1,rect.height-vh));
    const arrival = motion ? clamp((.46-top)/.706) : 1;
    const opening = cubicInOut(.32+.68*arrival);
    // A ficha permanece legível e só sai quando a névoa do próximo case sobe.
    const exit = motion ? smooth(specProgress,.68,.96) : 0;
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
      specs:true, specProgress, specFade, opening, stacked,
      specOffset: Math.max(top,0), panelEnd
    };
  };
}
