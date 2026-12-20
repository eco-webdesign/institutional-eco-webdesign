export function clock() {
  let previous, elapsed = 0;
  return (now, paused = false) => {
    const delta = previous == null ? 0 : Math.min(.075, Math.max(0, (now - previous) / 1000));
    previous = now;
    if (!paused) elapsed += delta;
    return { delta: paused ? 0 : delta, elapsed };
  };
}
