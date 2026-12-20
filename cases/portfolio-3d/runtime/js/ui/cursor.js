import { capabilities } from '../lib/device.js';
import { reduced } from '../lib/reduced-motion.js';

export function cursor(signal) {
  if (!capabilities().fine) return;
  const dot = document.createElement('div');
  dot.className = 'eco-pointer';
  dot.hidden = true;
  document.body.append(dot);
  window.addEventListener('blur',()=>{ dot.hidden=true; },{signal});
  document.documentElement.addEventListener('pointerleave',() => { dot.hidden=true; },{signal});
  signal.addEventListener('abort',() => dot.remove(),{once:true});
  document.addEventListener('pointermove', event => {
    dot.hidden = reduced() || event.pointerType==='touch' || !!document.querySelector('dialog[open]');
    if (!dot.hidden) {
      dot.style.transform = `translate3d(${event.clientX}px,${event.clientY}px,0)`;
      dot.classList.toggle('link',!!event.target.closest('button,a'));
    }
    if (reduced()) return;
    const target = event.target.closest('.eco-round,.carousel__card,.eco-switch');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--px',event.clientX-rect.left+'px');
    target.style.setProperty('--py',event.clientY-rect.top+'px');
  },{ passive:true, signal });
}
