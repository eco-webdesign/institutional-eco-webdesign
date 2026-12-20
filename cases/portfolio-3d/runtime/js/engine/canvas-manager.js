import { measure } from './device.js';

export function manageCanvas(host, renderer, quality, resize, signal) {
  let prev;
  function sync() {
    const size = measure(host, renderer, quality);
    if (prev && prev.width === size.width && prev.height === size.height && prev.scale === size.scale) return;
    renderer.setSize(size.x, size.y, false);
    resize(size);
    prev = size;
  }
  const observer = new ResizeObserver(sync);
  observer.observe(host);
  window.addEventListener('resize', sync, { signal });
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  sync();
}
