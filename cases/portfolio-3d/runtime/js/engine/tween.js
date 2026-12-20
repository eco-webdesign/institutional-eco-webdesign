import { ease } from './easing.js';

export function tween(duration, update, signal) {
  return new Promise(resolve => {
    let start;
    function tick(now) {
      if (signal?.aborted) return resolve(false);
      start ??= now;
      const ratio = duration > 0 ? Math.min(1, (now - start) / duration) : 1;
      update(ease(ratio));
      if (ratio < 1) requestAnimationFrame(tick);
      else resolve(true);
    }
    requestAnimationFrame(tick);
  });
}
