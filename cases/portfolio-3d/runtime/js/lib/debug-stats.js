export function stats(renderer) {
  if (!new URLSearchParams(location.search).has('stats')) return null;
  const meter = document.createElement('output');
  meter.className = 'eco-stats';
  document.body.append(meter);
  let start = performance.now(), count = 0;
  return now => {
    count++;
    if (now - start < 1000) return;
    const info = renderer.info;
    meter.textContent = [Math.round(count * 1000 / (now - start)) + ' fps',
      info.render.triangles + ' tri', info.memory.textures + ' tex'].join(' · ');
    start = now;
    count = 0;
  };
}
