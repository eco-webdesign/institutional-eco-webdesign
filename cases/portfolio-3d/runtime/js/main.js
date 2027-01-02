import { PROJECTS, PROJECT_ORDER, projectIdFromPath, nextProjectId, prevProjectId, projectIndex } from './projects.js';
import { tween } from './engine/tween.js';
import { clock } from './engine/clock.js';
import { hero } from './engine/hero.js';
import { revealBrand } from './engine/logo-spin.js';
import { announce } from './engine/scene-events.js';
import { preloader } from './engine/preloader.js';
import { assetUrl } from './lib/asset-url.js';
import { reduced, watchMotion } from './lib/reduced-motion.js';
import { report } from './lib/log.js';
import { caseSection } from './ui/case-section.js';
import { smokeCover } from './ui/smoke-cover.js';
import { caseAhead } from './ui/case-ahead.js';
import { routes } from './ui/project-route.js';
import { indicator } from './ui/scroll-indicator.js';
import { journeyProgress } from './ui/journey-progress.js';
import { scrollState } from './ui/scroll.js';
import { imageLayer } from './ui/webgl-layer.js';
import { sound } from './ui/sound.js';
import { credits } from './ui/credits.js';
import { cursor } from './ui/cursor.js';

const $ = selector => document.querySelector(selector);
const html = document.documentElement;

async function start() {
  const site = $('[data-hero-canvas]'), root = $('[data-case]'), tail = $('[data-project-return]');
  if (!site || !root || !tail) throw Error('Faltam os contêineres do portfólio');
  const base = new URL('../',import.meta.url);
  const runtime = base.pathname.endsWith('/runtime/') ? base : new URL('runtime/',base);
  const [loader, headings, blocks] = await Promise.all(['preloader','heroi','case'].map(name =>
    import(new URL('ui/'+name+'.js',runtime))));
  html.dataset.project = projectIdFromPath();
  const loading = preloader(loader.criarPreloader());
  const heading = headings.criarHeroi();
  const lifecycle = new AbortController(), graphics = new AbortController();
  const { signal } = lifecycle;
  const page = $('.hero');
  const brand = $('[data-client-logo]');
  const title = page.querySelector('h1');
  const ecoLogo = document.querySelector('.site-brand img:first-child');
  if (ecoLogo) ecoLogo.src = assetUrl('assets/brand/eco-logo.png');
  title.removeAttribute('style');
  title.className = 'eco-title';
  title.insertAdjacentHTML('beforebegin','<p class="eco-kicker"></p>');
  const copy = document.createElement('div');
  copy.className = 'eco-copy';
  page.prepend(copy);
  copy.append($('.eco-kicker'),title);
  root.id = 'projeto';
  page.tabIndex = root.tabIndex = -1;
  tail.removeAttribute('aria-hidden');
  tail.innerHTML = '<button class="eco-switch" type="button"><small></small><strong></strong> ↗</button>';
  const actions = document.createElement('nav');
  actions.setAttribute('aria-label','Controles do portfólio');
  actions.className = 'eco-actions';
  actions.innerHTML = '<button class="eco-audio" type="button"><i></i><i></i><i></i><i></i><i></i></button>'+
    '<button class="open-credits" type="button">Créditos</button>'+
    '<button class="eco-next" type="button"><span></span><b aria-hidden="true">↗</b></button>'+
    '<a class="eco-crawl eco-crawl-next" href="/vitrine-de-projetos/maria-brasileira">Próximo projeto</a>'+
    '<a class="eco-crawl eco-crawl-prev" href="/vitrine-de-projetos/poytara">Projeto anterior</a>';
  document.body.append(actions);
  sound($('.eco-audio'),signal);
  credits($('.open-credits'));
  cursor(signal);
  const motion = () => !reduced() && !html.classList.contains('eco-paused');
  const pause = document.createElement('button');
  pause.type = 'button';
  pause.className = 'eco-pause eco-round';
  function syncPause() {
    pause.textContent = motion() ? 'Ⅱ' : '▶';
    pause.setAttribute('aria-label',motion() ? 'Pausar cena' : 'Retomar cena');
  }
  pause.onclick = () => { html.classList.toggle('eco-paused'); syncPause(); };
  watchMotion(syncPause,signal);
  page.append(pause);
  const ahead = caseAhead();
  const live = document.createElement('p');
  live.className = 'eco-live';
  live.setAttribute('aria-live', 'polite');
  document.body.append(live);
  const measure = scrollState(root,tail,heading.definirFade,indicator($('.hero__scroll'),root),signal,ahead);
  const syncProgress = journeyProgress();
  const availability = available => html.classList.toggle('eco-static',!available);
  let scene, layer, content, current;
  function fallback(error) {
    report('Cena 3D',error);
    availability(false);
    graphics.abort();
    scene = layer = null;
  }
  try {
    const boot = hero(site,loading.step,availability,graphics.signal);
    let timeout;
    try {
      scene = await Promise.race([boot,new Promise((_,reject) => {
        timeout = setTimeout(() => reject(Error('Tempo de carga excedido')),90000);
      })]);
    } finally { clearTimeout(timeout); }
    // O orçamento reduzido do terreno não precisa desativar os efeitos de leitura.
    if (!new URLSearchParams(location.search).has('lite') && !navigator.connection?.saveData) {
      layer = imageLayer(scene.program,graphics.signal,scene.lite);
    }
  } catch (error) { fallback(error); }

  let displayed;
  function showScene(project,settled) {
    if (displayed===project) return;
    displayed = project;
    scene?.select(project,settled);
  }
  function fill(project,continuous) {
    html.classList.remove('eco-preview');
    const returning = !!current;
    current = project;
    content?.dispose();
    heading.aplicarProjeto(project);
    revealBrand(brand,!continuous && project.id !== 'poytara' && motion());
    title.replaceChildren();
    const mask = document.createElement('span');
    mask.className = 'eco-mask';
    const ink = document.createElement('span');
    ink.textContent = project.clientAlt;
    mask.append(ink);
    title.append(mask);
    title.classList.remove('is-in');
    requestAnimationFrame(() => title.classList.add('is-in'));
    live.textContent = project.clientAlt;
    html.toggleAttribute('data-logo-plain', Boolean(project.logoPlain));
    html.toggleAttribute('data-title-compact', Boolean(project.titleCompact));
    const n = String(projectIndex(project.id) + 1).padStart(2, '0');
    const total = String(PROJECT_ORDER.length).padStart(2, '0');
    $('.eco-kicker').textContent = n + ' / ' + total + '   ·   Projeto digital';
    const next = nextProjectId(project.id);
    tail.dataset.next = next || '';
    const other = PROJECTS[next || prevProjectId(project.id)];
    $('.eco-next span').textContent = other.clientAlt;
    $('.eco-next').setAttribute('aria-label','Ver projeto '+other.clientAlt);
    const prev = prevProjectId(project.id);
    const crawlNext = $('.eco-crawl-next'), crawlPrev = $('.eco-crawl-prev');
    if (crawlNext) {
      if (next) { crawlNext.hidden = false; crawlNext.href = PROJECTS[next].path; crawlNext.textContent = PROJECTS[next].clientAlt; }
      else { crawlNext.hidden = true; crawlNext.removeAttribute('href'); }
    }
    if (crawlPrev) {
      if (prev) { crawlPrev.hidden = false; crawlPrev.href = PROJECTS[prev].path; crawlPrev.textContent = PROJECTS[prev].clientAlt; }
      else { crawlPrev.hidden = true; crawlPrev.removeAttribute('href'); }
    }
    $('.eco-switch small').textContent = next ? 'Próximo projeto' : 'Projeto anterior';
    $('.eco-switch strong').textContent = other.clientAlt;
    $('.eco-switch').onclick = $('.eco-next').onclick = () => navigation.swap(other.id);
    document.body.classList.toggle('is-rock-scene',project.landscape === 'basalt');
    root.setAttribute('aria-label',project.clientAlt);
    site.style.setProperty('--still','url("'+assetUrl(project.sections[0].poster)+'")');
    if (scene) {
      try { showScene(project,continuous || returning); } catch (error) { fallback(error); }
    }
    content = caseSection(root,project,blocks,layer);
  }
  const fallbackCover = smokeCover($('[data-smoke-cover]'));
  let coverAmount = 0;
  function coverScene(hide,task) {
    // A prévia já cobre a tela. A troca não apaga o fundo.
    if (ahead.amount > 0.2) {
      if (!hide) {
        if (!html.classList.contains('eco-arriving')) return Promise.resolve(true);
        const start = Math.max(ahead.amount, 1);
        const reverse = ahead.dir < 0;
        return tween(reduced() ? 0 : 400, t => {
          const value = (1-t) * start;
          if (reverse) ahead.setBack(value);
          else ahead.set(value);
        }, task).then(ok => {
          html.classList.remove('eco-arriving');
          if (ok) ahead.prepare(html.dataset.project);
          else if (reverse) ahead.setBack(start);
          else ahead.set(start);
          return ok;
        });
      }
      html.classList.add('eco-arriving');
      return Promise.resolve(!task.aborted);
    }
    if (!scene || !motion()) return fallbackCover(hide,task);
    const release = () => {
      coverAmount = 0;
      html.style.removeProperty('--route-visibility');
    };
    task.addEventListener('abort',release,{once:true});
    return tween(680,t=>{
      coverAmount = hide ? t : 1-t;
      html.style.setProperty('--route-visibility',String(Math.max(0,1-2*coverAmount)));
    },task).then(ok=>{
      task.removeEventListener('abort',release);
      if (!hide || !ok) release();
      return ok;
    });
  }
  const navigation = routes(fill,coverScene,signal,ahead);
  navigation.start();
  const tick = clock();
  let started = false;
  function frame(now) {
    const moving = motion();
    const time = tick(now,!moving);
    const state = measure(content.specState(innerHeight,moving),moving,time.delta);
    syncProgress();
    if (ahead.forward >= 0.96 || (reduced() && ahead.forward >= 0.5)) navigation.advance();
    if (coverAmount>0) {
      state.cover = Math.max(coverAmount,state.cover);
      state.progress = Math.max(state.progress,Math.min(coverAmount*1.45,1));
    }
    try {
      // Mídia, identidade e URL só mudam juntas na troca. A cortina
      // cobre o case atual; o próximo cenário entra no commit.
      showScene(current,true);
      scene?.draw(state,time,now);
      content.draw(time.delta,moving);
    } catch (error) {
      fallback(error);
      content.dispose();
      content = caseSection(root,current,blocks,null);
    }
    if (!started) {
      started = true;
      loading.finish().then(() => {
        tick(performance.now(),true);
        announce('pronto',current,{ webgl:!!scene });
        if (!signal.aborted) requestAnimationFrame(frame);
      });
      return;
    }
    if (!signal.aborted) requestAnimationFrame(frame);
  }
  window.addEventListener('pagehide',event => {
    if (event.persisted) return;
    content.dispose();
    graphics.abort();
    lifecycle.abort();
  },{ signal });
  requestAnimationFrame(frame);
}

if (!html.hasAttribute('data-eco-runtime')) {
  html.dataset.ecoRuntime = '1';
  start().catch(error => {
    report('Inicialização',error);
    const status = $('[data-preloader]');
    if (status) status.innerHTML = '<p>Não foi possível abrir o portfólio.</p><a href="">Tentar novamente</a>';
  });
}
