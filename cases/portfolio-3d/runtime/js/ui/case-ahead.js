import { PROJECTS, nextProjectId, prevProjectId, projectPath } from '../projects.js';
import { assetUrl } from '../lib/asset-url.js';
import { reduced } from '../lib/reduced-motion.js';
import { clamp } from '../lib/math.js';

function posterUrl(project) {
  const poster = project.sections[0].poster;
  return /^https?:/.test(poster) ? poster : assetUrl(poster);
}

export function caseAhead() {
  const root = document.createElement('aside');
  root.className = 'eco-ahead';
  root.hidden = true;
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = '<img class="eco-ahead__bg" alt="" decoding="async">' +
    '<div class="eco-ahead__copy">' +
    '<p class="eco-kicker"></p>' +
    '<p class="eco-ahead__title"><span class="eco-mask"><span></span></span></p>' +
    '</div>' +
    '<a class="eco-ahead__go" href=""></a>';
  document.body.append(root);

  const bg = root.querySelector('.eco-ahead__bg');
  const kicker = root.querySelector('.eco-kicker');
  const title = root.querySelector('.eco-ahead__title');
  const ink = title.querySelector('span span');
  const go = root.querySelector('.eco-ahead__go');
  let project = null, dir = 1, amount = 0, back = 0;

  function paint(next, direction) {
    dir = direction;
    project = next;
    if (!next) {
      root.hidden = true;
      root.setAttribute('aria-hidden', 'true');
      return;
    }
    bg.src = posterUrl(next);
    kicker.textContent = direction > 0 ? 'Próximo projeto' : 'Projeto anterior';
    ink.textContent = next.clientAlt;
    go.href = projectPath(next.id) || next.path;
    go.textContent = next.clientAlt;
    root.hidden = false;
    root.classList.toggle('eco-ahead--back', direction < 0);
  }

  function set(value) {
    amount = clamp(value);
    const shown = Math.max(amount, back);
    root.style.setProperty('--ahead', String(shown));
    root.classList.toggle('is-on', shown > 0.01);
    root.classList.toggle('is-ready', shown > 0.96);
    const visible = shown > 0.04 && !!project;
    root.setAttribute('aria-hidden', visible ? 'false' : 'true');
    if (shown > 0.16 || reduced()) title.classList.add('is-in');
    else title.classList.remove('is-in');
    document.documentElement.classList.toggle('eco-preview', shown > 0.02);
    document.documentElement.style.setProperty('--ahead', String(shown));
  }

  return {
    root,
    prepare(fromId) {
      const next = nextProjectId(fromId);
      paint(next ? PROJECTS[next] : null, 1);
      back = 0;
      set(0);
    },
    showBack(fromId) {
      const prev = prevProjectId(fromId);
      if (!prev) return null;
      paint(PROJECTS[prev], -1);
      return PROJECTS[prev];
    },
    set,
    setBack(value) {
      back = clamp(value);
      set(amount);
    },
    hide() {
      back = 0;
      set(0);
      paint(null, 1);
    },
    get project() { return project; },
    get amount() { return Math.max(amount, back); },
    get forward() { return amount; },
    get reverse() { return back; },
    get dir() { return dir; }
  };
}
