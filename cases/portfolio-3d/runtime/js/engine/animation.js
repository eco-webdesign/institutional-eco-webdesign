import { mix, progress } from '../lib/math.js';
import { ease } from './easing.js';

export function timeline(shots) {
  const ordered = shots.slice().sort((a,b) => a.at - b.at);
  const keys = Object.keys(ordered[0]).filter(key => key !== 'at');
  if (ordered.some(s => ![s.at, ...keys.map(k => s[k])].every(Number.isFinite))) {
    throw Error('Chave de câmera incompleta');
  }
  const values = {};
  return position => {
    let i = 1;
    while (i < ordered.length - 1 && ordered[i].at < position) ++i;
    const a = ordered[i-1], b = ordered[i] || a;
    const blend = ease(progress(position,a.at,b.at));
    for (const k of keys) values[k] = mix(a[k], b[k], blend);
    return values;
  };
}
