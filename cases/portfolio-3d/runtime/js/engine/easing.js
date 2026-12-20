import { clamp } from '../lib/math.js';
export const release = t => 1 - (1 - clamp(t)) ** 4;
export function ease(t) {
  const x = clamp(t);
  return x * x * x * (x * (6 * x - 15) + 10);
}

export function cubicInOut(value) {
  const t = clamp(value);
  return t < .5 ? 4*t*t*t : 1 - 4*(1-t)**3;
}
