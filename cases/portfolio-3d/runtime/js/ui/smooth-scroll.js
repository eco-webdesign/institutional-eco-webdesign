import { reduced } from '../lib/reduced-motion.js';

let stopWheel, held = false;
function setY(y) {
  window.scrollTo({top:y,left:0,behavior:'instant'});
}

export function goTo(y, immediate = false) {
  stopWheel?.();
  window.scrollTo({ top:y, left:0, behavior: immediate || reduced() ? 'instant' : 'smooth' });
}

export function holdScroll(on) {
  held = !!on;
  if (held) stopWheel?.();
}

export function scrollHeld() {
  return held;
}

export function jumpTo(section) {
  section.focus({ preventScroll:true });
  goTo(section.getBoundingClientRect().top+scrollY);
}

// A inércia da roda continua ao longo do caso. Toque, navegação por teclas,
// diálogo e saltos continuam nativos.
export function easeWheel(enabled,signal) {
  let target, handle, last, y;
  function stop() {
    cancelAnimationFrame(handle);
    handle = last = null;
  }
  function step(now) {
    if (held || Math.abs(scrollY-y)>1 || !enabled() || document.querySelector('dialog[open]')) return stop();
    const dt = last==null ? 16.67 : Math.max(0,now-last);
    last = now;
    const next = y + (target-y)*(1-Math.pow(.9,dt*.06));
    if (Math.abs(target-next)<.65) { setY(target); stop(); return; }
    y = next;
    setY(y);
    handle = requestAnimationFrame(step);
  }
  for (const name of ['touchstart','keydown','pointerdown','popstate']) {
    window.addEventListener(name,stop,{signal,passive:true});
  }
  stopWheel = stop;
  signal.addEventListener('abort',()=>{ stop(); stopWheel = null; },{once:true});
  window.addEventListener('wheel',e => {
    if (held || e.ctrlKey || e.defaultPrevented || !e.cancelable || reduced() || !enabled() ||
        document.querySelector('dialog[open],.eco-changing,.eco-route-lock') ||
        Math.abs(e.deltaX)>Math.abs(e.deltaY)) {
      if (held) e.preventDefault();
      return stop();
    }
    e.preventDefault();
    if (!handle) target = y = scrollY;
    const unit = [1,16,innerHeight][e.deltaMode] || 1;
    target = Math.min(document.documentElement.scrollHeight-innerHeight,Math.max(0,target+e.deltaY*unit));
    if (!handle) handle=requestAnimationFrame(step);
  },{signal,passive:false});
}
