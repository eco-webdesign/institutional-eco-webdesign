export const clamp = (x, low = 0, high = 1) => Math.min(high, Math.max(low, x));
export const mix = (from, to, t) => from + (to - from) * t;
export const damp = (from, to, speed, seconds) => mix(from, to, 1 - Math.exp(-speed * seconds));
export const progress = (value, start, end) => clamp((value - start) / (end - start || 1));
export function smooth(value, start = 0, end = 1) {
  const t = progress(value, start, end);
  return t * t * (3 - 2 * t);
}
