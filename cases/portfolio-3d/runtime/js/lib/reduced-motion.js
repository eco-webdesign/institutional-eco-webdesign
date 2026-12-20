const query = matchMedia('(prefers-reduced-motion: reduce)');
export const reduced = () => query.matches;
export function watchMotion(callback, signal) {
  query.addEventListener('change', () => callback(query.matches), { signal });
  callback(query.matches);
}
