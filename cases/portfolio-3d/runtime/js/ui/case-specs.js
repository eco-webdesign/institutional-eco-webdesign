import { clamp, smooth } from '../lib/math.js';

export function specsSection(root) {
  const scroller = root.querySelector('.specs-scroller');
  const panel = scroller?.querySelector('.specs-panels');
  const compact = matchMedia('(max-width:760px), (max-aspect-ratio:1.04)');
  const rows = [...(panel?.querySelectorAll(':scope > div') || [])];
  return (vh,motion) => {
    if (!scroller) return { specs:false, specProgress:0, specFade:0 };
    const rect = scroller.getBoundingClientRect();
    const specProgress = clamp(-rect.top/Math.max(1,rect.height-vh));
    const stacked = compact.matches;
    const specs = rect.top < vh && rect.bottom > 0;
    const specFade = smooth(1-rect.top/vh,.4,1)*(1-smooth(specProgress,.52,.84));
    panel.style.opacity = String(motion ? 1-smooth(specProgress,.47,.68) : 1);
    if (specs) {
      panel.classList.toggle('is-open',specFade > .1);
      rows.forEach((row,i) => {
        const amount = motion ? smooth(specProgress,i*.065-.02,i*.065+.12) : 1;
        row.style.setProperty('--shown',String(amount));
      });
    }
    return { specs, specProgress, specFade, stacked };
  };
}
