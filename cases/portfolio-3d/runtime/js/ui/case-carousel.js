import { clamp, damp } from '../lib/math.js';
import { goTo } from './smooth-scroll.js';

export function carousel(root, signal) {
  const section = root.querySelector('.carousel');
  if (!section) return () => null;
  const row = section.querySelector('.carousel__row');
  const track = row.parentElement;
  const cards = [...row.children];
  const count = section.querySelector('.carousel__count');
  const bar = section.querySelector('progress');
  const format = n => String(n).padStart(2,'0');
  let inset, distance, stops, last, position, velocity = 0, active = -1;
  function measure() {
    inset = section.querySelector('.carousel__header').offsetLeft;
    distance = Math.max(1,row.scrollWidth+2*inset-track.clientWidth);
    stops = cards.map(card=>card.offsetLeft);
    const travel = distance-2*inset;
    section.style.height = Math.ceil(innerHeight+Math.max(travel,1))+'px';
    position = last = null;
    active = -1;
  }
  const observer = new ResizeObserver(measure);
  observer.observe(track);
  observer.observe(row);
  window.addEventListener('resize',measure,{ signal });
  signal.addEventListener('abort',() => observer.disconnect(),{ once:true });
  measure();
  function navigate(index) {
    const card = cards[clamp(index,0,cards.length-1)];
    const x = card.getBoundingClientRect();
    if (x.left < -1 || x.right > innerWidth+1) {
      const start = section.getBoundingClientRect().top+scrollY;
      const travel = clamp(inset+card.offsetLeft+(card.offsetWidth-track.clientWidth)/2,0,distance);
      goTo(start+travel*(section.offsetHeight-innerHeight)/distance,true);
    }
    card.focus({preventScroll:true});
  }
  row.addEventListener('galleryreturn',e=>navigate(e.detail),{signal});
  row.onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    navigate(cards.indexOf(e.target.closest('button'))+(e.key==='ArrowRight'?1:-1));
  };
  function select(i) {
    if (active===i) return;
    active = i;
    cards.forEach((card,j)=>{card.tabIndex = j===i ? 0 : -1;});
    count.textContent = format(i+1)+' / '+format(cards.length);
  }
  select(0);
  return dt => {
    const rect = section.getBoundingClientRect();
    if (rect.top>innerHeight || rect.bottom<0) {
      position = last = null;
      velocity = 0;
      return null;
    }
    const t = clamp(-rect.top/Math.max(1,rect.height-innerHeight));
    const target = inset-distance*t;
    position = position==null || !dt || document.querySelector('dialog[open]') ?
      target : damp(position,target,7.7,dt);
    if (Math.abs(target-position)<.25) position = target;
    const x = position;
    row.style.transform = 'translate3d('+x+'px,0,0)';
    bar.value = clamp((inset-x)/distance);
    const nearest = stops.reduce((best,stop,i) =>
      Math.abs(stop+x-inset)<Math.abs(stops[best]+x-inset) ? i : best,0);
    select(bar.value>.999 ? cards.length-1 : nearest);
    const delta = (x-(last??x))/Math.max(1,dt*1800);
    velocity = damp(velocity,clamp(delta,-1,1),7.7,dt);
    last = x;
    if (Math.abs(velocity)<.012) return null;
    return { images:cards.map(card=>card.querySelector('img')), velocity:velocity*(innerWidth<=760 ? .5 : 1) };
  };
}
