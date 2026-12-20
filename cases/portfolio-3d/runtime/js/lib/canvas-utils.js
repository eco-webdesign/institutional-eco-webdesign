export function canvasSize(node, budget) {
  const { clientWidth, clientHeight } = node;
  const width = Math.max(clientWidth, 1);
  const height = Math.max(clientHeight, 1);
  const scale = Math.min(devicePixelRatio || 1, 2, Math.sqrt(budget / (width * height)));
  return { width, height, scale, pixelsX: Math.round(width * scale), pixelsY: Math.round(height * scale) };
}
