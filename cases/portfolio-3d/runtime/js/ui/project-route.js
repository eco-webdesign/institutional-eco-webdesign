import { PROJECTS, projectIdFromPath, nextProjectId, prevProjectId, projectPath } from '../projects.js';
import { goTo } from './smooth-scroll.js';
import { announce } from '../engine/scene-events.js';

export function routes(apply, cover, signal) {
  const html = document.documentElement;
  history.scrollRestoration = 'manual';
  let id = projectIdFromPath(), transaction, active = false, readyAt = 0;
  let holdUntilLeaveEnd = false, userArmed = true, settleUntil = 0;
  const modal = () => !!document.querySelector('dialog[open]');
  const canMove = () => active && !transaction && !modal() && performance.now() > readyAt;
  function landing(end) {
    if (!end) return 0;
    const specs = document.querySelector('.specs-scroller');
    // Voltar ao momento em que as três fichas e a tela estão abertas.
    if (specs) return specs.getBoundingClientRect().top+scrollY+.325*(specs.offsetHeight-innerHeight);
    return document.querySelector('[data-case]').getBoundingClientRect().bottom+scrollY-innerHeight;
  }
  let placement;
  function commit(next, end, continuous = false, lockAdvance = false) {
    cancelAnimationFrame(placement);
    goTo(0,true);
    id = next;
    apply(PROJECTS[id],continuous);
    const position = () => goTo(landing(end),true);
    position();
    // Recalcular após trocar o conteúdo e o comprimento da galeria.
    placement = requestAnimationFrame(() => {
      position();
      placement = requestAnimationFrame(position);
    });
    setTimeout(position, 120);
    document.querySelector(end ? '[data-case]' : '.hero')?.focus({ preventScroll:true });
    announce('projeto',PROJECTS[id]);
    readyAt = performance.now()+1400;
    settleUntil = performance.now()+1400;
    holdUntilLeaveEnd = lockAdvance;
    userArmed = !lockAdvance;
  }
  async function swap(next, end = false, continuous = false) {
    if (!next || next === id || !active || transaction || modal()) return;
    const task = new AbortController();
    transaction = task;
    document.documentElement.classList.add('eco-changing');
    try {
      goTo(scrollY,true);
      if (!continuous && !await cover(true,task.signal)) return;
      const dest = projectPath(next);
      if (dest) history.pushState({ project:next },'', dest.includes('?') ? dest : dest+location.search);
      commit(next,end,continuous,true);
      if (!continuous) await cover(false,task.signal);
    } finally {
      if (task === transaction) {
        transaction = null;
        document.documentElement.classList.remove('eco-changing');
      }
    }
  }
  function historyChanged() {
    transaction?.abort();
    transaction = null;
    document.documentElement.classList.remove('eco-changing');
    document.querySelector('[data-smoke-cover]').style.opacity = '0';
    const next = projectIdFromPath();
    if (active) commit(next,false,false,true);
    else id = next;
  }
  window.addEventListener('popstate',historyChanged,{ signal });
  window.addEventListener('pageshow',e => { if (e.persisted && projectIdFromPath() !== id) historyChanged(); },{ signal });
  // Uma janela menor também pode encostar o scroll no rodapé. Só
  // avançar por deslocamento para baixo com dimensões estabilizadas.
  let lastY = scrollY, width = innerWidth, height = innerHeight, resizedAt = -Infinity;
  const atEnd = () => scrollY>0 && scrollY+innerHeight>=html.scrollHeight-3;
  function resize() {
    width = innerWidth;
    height = innerHeight;
    lastY = scrollY;
    resizedAt = performance.now();
    userArmed = false;
  }
  function armUser() { userArmed = true; }
  function advance() {
    if (performance.now() < settleUntil) return;
    if (holdUntilLeaveEnd && atEnd()) return;
    if (!userArmed) return;
    if (canMove() && atEnd()) swap(nextProjectId(id),false,html.classList.contains('eco-preview'));
  }
  window.addEventListener('resize',resize,{passive:true,signal});
  window.addEventListener('scroll',() => {
    if (innerWidth!==width || innerHeight!==height) return resize();
    if (scrollY < html.scrollHeight - innerHeight - 80) holdUntilLeaveEnd = false;
    const down = scrollY>lastY;
    lastY = scrollY;
    if (down && userArmed && performance.now()-resizedAt>180) advance();
  },{ passive:true, signal });
  window.addEventListener('keydown',event => {
    if (event.defaultPrevented || modal() || event.ctrlKey || event.metaKey || event.altKey) return;
    armUser();
    if (['End','ArrowDown','PageDown'].includes(event.key)) advance();
  },{signal});
  window.addEventListener('wheel',event => {
    if (event.ctrlKey || modal()) return;
    armUser();
    if (transaction || performance.now() < settleUntil) { event.preventDefault(); return; }
    if (event.deltaY>0 && atEnd() && nextProjectId(id)) {
      event.preventDefault();
      advance();
      return;
    }
    if (canMove() && scrollY<=0 && event.deltaY < -2 && prevProjectId(id)) {
      event.preventDefault();
      swap(prevProjectId(id),false);
    }
  },{ passive:false, signal });
  signal.addEventListener('abort',() => { transaction?.abort(); cancelAnimationFrame(placement); },{ once:true });
  let touch;
  window.addEventListener('touchstart',e => {
    armUser();
    touch = scrollY <= 0 || atEnd() ? e.touches[0].clientY : null;
  },{ passive:true, signal });
  window.addEventListener('touchend',e => {
    if (touch!==null && e.changedTouches[0].clientY<touch-36) advance();
    if (canMove() && scrollY<=0 && touch != null && e.changedTouches[0].clientY-touch > 78) swap(prevProjectId(id),false);
    touch = null;
  },{ passive:true, signal });
  return {
    swap,
    start() {
      active = true;
      id = projectIdFromPath();
      const path = projectPath(id);
      const current = String(location.pathname || '/').replace(/\/+$/, '') || '/';
      if (path && current !== path && !path.includes('?')) history.replaceState({ project:id },'',path+location.search+location.hash);
      else if (path && path.includes('?') && location.pathname + location.search !== path) history.replaceState({ project:id },'',path);
      commit(id,false,false,false);
    }
  };
}
