export function handleContext(canvas, lost, restored, signal) {
  canvas.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    lost();
  }, { signal });
  canvas.addEventListener('webglcontextrestored', restored, { signal });
}
