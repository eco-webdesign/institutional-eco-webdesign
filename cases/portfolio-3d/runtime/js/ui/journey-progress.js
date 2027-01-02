import { PROJECT_ORDER, projectIndex } from '../projects.js';
import { reduced } from '../lib/reduced-motion.js';

export function journeyProgress() {
  const bar = document.createElement('div');
  bar.className = 'eco-progress';
  bar.setAttribute('role', 'progressbar');
  bar.setAttribute('aria-valuemin', '0');
  bar.setAttribute('aria-valuemax', '100');
  bar.setAttribute('aria-label', 'Progresso da experiência');
  const fill = document.createElement('span');
  fill.className = 'eco-progress__fill';
  bar.append(fill);
  document.body.append(bar);

  return () => {
    const id = document.documentElement.dataset.project;
    const index = Math.max(0, projectIndex(id));
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    const local = Math.min(1, Math.max(0, scrollY / max));
    const value = (index + local) / PROJECT_ORDER.length;
    const done = index === PROJECT_ORDER.length - 1 && (local >= 0.98 || scrollY >= max - 8);
    fill.style.transform = 'scaleX(' + value + ')';
    bar.style.setProperty('--eco-progress', String(value));
    bar.setAttribute('aria-valuenow', String(Math.round(value * 100)));
    bar.setAttribute('aria-valuetext', done ? 'Experiência concluída' : Math.round(value * 100) + '%');
    bar.classList.toggle('is-done', done);
    bar.classList.toggle('eco-progress--static', reduced());
  };
}
