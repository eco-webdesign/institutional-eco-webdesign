import { carousel } from './case-carousel.js';
import { reveal } from './webgl-reveal.js';
import { specsSection } from './case-specs.js';
import { reduced } from '../lib/reduced-motion.js';
import { assetUrl } from '../lib/asset-url.js';

// Medir as linhas já compostas pelo navegador preserva a quebra da fonte
// variável e permite refazer as máscaras quando a largura muda.
function copyEntrance(root,signal) {
  const copies = [...root.querySelectorAll('.case-copy, .carousel__header')];
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const originals = new Map();
  let observer, frame, width;
  function restore() {
    observer?.disconnect();
    for (const [node,text] of originals) node.textContent = text;
    originals.clear();
    for (const copy of copies) copy.classList.remove('eco-lines','eco-shown');
  }
  function compose() {
    restore();
    if (signal.aborted || !motion.matches) return;
    const lines = [];
    for (const copy of copies) {
      let order = 0;
      for (const node of copy.querySelectorAll('h2,p,dt,dd')) {
        if (node.childNodes.length!==1 || node.firstChild.nodeType!==3) continue;
        const text = node.textContent;
        const range = document.createRange();
        const rows = [];
        let last;
        for (const token of text.matchAll(/\S+\s*/g)) {
          range.setStart(node.firstChild,token.index);
          range.setEnd(node.firstChild,token.index+token[0].trim().length);
          const y = range.getBoundingClientRect().top;
          if (last===undefined || Math.abs(last-y)>2) rows.push('');
          rows[rows.length-1] += token[0];
          last = y;
        }
        if (!rows.length) continue;
        lines.push({node,text,rows,order});
        order += rows.length;
      }
    }
    for (const {node,text,rows,order} of lines) {
      originals.set(node,text);
      node.replaceChildren(...rows.map((row,index)=>{
        const mask = document.createElement('span'), ink = document.createElement('span');
        ink.textContent = row;
        mask.className = 'eco-line';
        ink.style.transitionDelay = Math.min(order+index,8)*90+'ms';
        mask.append(ink);
        return mask;
      }));
    }
    observer = new IntersectionObserver(changes=>{
      for (const e of changes) {
        if (e.intersectionRatio>=.25 || e.intersectionRect.height>=innerHeight*.65)
          e.target.classList.add('eco-shown');
        else if (e.boundingClientRect.top>=innerHeight) e.target.classList.remove('eco-shown');
      }
    },{threshold:[0,.25]});
    for (const copy of copies) {
      copy.classList.add('eco-lines');
      if (copy.getBoundingClientRect().top<innerHeight*.7) copy.classList.add('eco-shown');
      observer.observe(copy);
    }
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(compose);
  }
  const resize = new ResizeObserver(()=>{
    if (width!==root.clientWidth) { width=root.clientWidth; schedule(); }
  });
  resize.observe(root);
  motion.addEventListener('change',schedule,{signal});
  document.fonts.ready.then(()=>{ if(!signal.aborted) schedule(); });
  signal.addEventListener('abort',()=>{
    resize.disconnect();
    cancelAnimationFrame(frame);
    restore();
  },{once:true});
}


export function caseSection(root, project, adapter, layer) {
  const bindings = new AbortController();
  const { signal } = bindings;
  adapter.montarCase(root,project);
  const video = root.querySelector('.case-media video');
  const toggle = root.querySelector('.case-play');
  if (video) {
    video.setAttribute('aria-label',project.sections[0].alt);
    if (project.videoWebm && !video.canPlayType('video/mp4')) {
      video.src = assetUrl(project.videoWebm);
    }
    let manualPause = false;
    function update() {
      toggle.setAttribute('aria-pressed',String(!video.paused));
      toggle.classList.toggle('is-paused',video.paused);
      toggle.setAttribute('aria-label',video.paused ? 'Reproduzir vídeo' : 'Pausar vídeo');
    }
    video.addEventListener('play',update,{ signal });
    video.addEventListener('pause',update,{ signal });
    toggle.addEventListener('click',() => { manualPause = video.paused; },{ signal });
    const observer = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting || reduced()) video.pause();
      else if (!manualPause) video.play().catch(update);
      update();
    },{ threshold:.15 });
    observer.observe(video);
    signal.addEventListener('abort',() => { observer.disconnect(); video.pause(); },{ once:true });
  }

  signal.addEventListener('abort', () => {
    document.querySelector('dialog.lightbox[open]')?.close();
  }, { once:true });
  const draw = reveal(root,layer,signal);
  const gallery = carousel(root,signal);
  const specState = specsSection(root);
  copyEntrance(root,signal);
  return {
    specState,
    draw(dt,motion) { draw(motion,gallery(dt),dt); },
    dispose() { bindings.abort(); layer?.clear(); }
  };
}
