import { capabilities } from '../lib/device.js';
import { reduced, watchMotion } from '../lib/reduced-motion.js';

// A normal aponta para fora da mídia. Em um salto diagonal, considerar
// a primeira borda que o segmento cruza a partir do ponto interno.
function edgeNormal(rect, inner, outer, current) {
  const { left, top, right, bottom } = rect;
  const inside = p => p.x>=left && p.x<=right && p.y>=top && p.y<=bottom;
  if (inside(inner) && !inside(outer)) {
    const dx = outer.x-inner.x, dy = outer.y-inner.y;
    const tx = dx ? ((dx>0 ? right : left)-inner.x)/dx : Infinity;
    const ty = dy ? ((dy>0 ? bottom : top)-inner.y)/dy : Infinity;
    return tx<=ty ? [Math.sign(dx),0] : [0,Math.sign(dy)];
  }
  // A rolagem ou a inércia da galeria pode mover a borda sob o mouse parado.
  const d = [current.x-left,right-current.x,current.y-top,bottom-current.y];
  return [[-1,0],[1,0],[0,-1],[0,1]][d.indexOf(Math.min(...d))];
}

export function cursor(signal) {
  if (!capabilities().fine) return;
  const html = document.documentElement;
  const dot = document.createElement('div');
  const shape = document.createElement('span');
  dot.className = 'eco-pointer';
  shape.className = 'eco-pointer__shape';
  dot.setAttribute('aria-hidden','true');
  dot.hidden = true;
  dot.append(shape);
  document.body.append(dot);

  const last = { x:0, y:0 };
  let media, crossing, idle;
  function reset() {
    clearTimeout(idle);
    crossing?.cancel();
    dot.classList.remove('moving');
    media = null;
  }
  function hide() { dot.hidden = true; reset(); }
  window.addEventListener('blur',hide,{signal});
  html.addEventListener('pointerleave',hide,{signal});
  document.addEventListener('eco:projeto',reset,{signal});
  watchMotion(off => { if (off) hide(); },signal);
  signal.addEventListener('abort',() => { hide(); dot.remove(); },{once:true});

  function crossEdge(element, entering, event) {
    const rect = element.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const point = { x:event.clientX, y:event.clientY };
    const [nx,ny] = entering ? edgeNormal(rect,point,last,point) : edgeNormal(rect,last,point,point);
    const x = entering ? -nx : nx, y = entering ? -ny : ny;
    // Só o desenho cede na direção da borda. Em uma inversão rápida,
    // continuar da pose atual sem deslocar o ponto de clique ou o halo.
    const start = crossing?.playState==='running' ? getComputedStyle(shape).transform : 'none';
    crossing?.cancel();
    crossing = shape.animate([
      { transform:start, easing:'ease-out' },
      { transform:`translate(${-2*x}px,${-2*y}px) scale(${x ? '.83,1.06' : '1.06,.83'})`, offset:.28, easing:'ease-in-out' },
      { transform:`translate(${.65*x}px,${.65*y}px)`, offset:.72, easing:'ease-in-out' },
      { transform:'none' }
    ],{ duration:340 });
  }

  function pointAt(event) {
    if (event.pointerType==='touch' || reduced()) return;
    const target = event.target;
    const next = target.closest('.case-media,.case-figure,.carousel__card img');
    if (Boolean(media)!==Boolean(next) && !dot.hidden && html.dataset.project==='poytara' &&
        !html.classList.contains('eco-paused') && !target.closest('dialog') && !event.relatedTarget?.closest?.('dialog')) {
      crossEdge(next || media,!!next,event);
    }
    media = next;
    dot.classList.toggle('link',!!target.closest('button,a'));
    dot.classList.toggle('on-media',!!media);
    dot.classList.toggle('in-carousel',!!target.closest('[data-case] .carousel'));
  }
  document.addEventListener('pointerover',pointAt,{ passive:true, signal });
  const rest = () => dot.classList.remove('moving');
  document.addEventListener('pointermove', event => {
    if (event.pointerType==='touch' || reduced()) { hide(); return; }
    if (dot.hidden) { pointAt(event); dot.hidden=false; }
    const { clientX:x, clientY:y } = event;
    if ((x!==last.x || y!==last.y) && html.dataset.project==='poytara') {
      if (!dot.classList.contains('moving')) dot.classList.add('moving');
      clearTimeout(idle);
      idle = setTimeout(rest,95);
    }
    last.x = x;
    last.y = y;
    dot.style.transform = `translate3d(${x}px,${y}px,0)`;
    const target = event.target.closest('.eco-round,.carousel__card,.eco-switch');
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty('--px',x-rect.left+'px');
    target.style.setProperty('--py',y-rect.top+'px');
  },{ passive:true, signal });
}
