import { canvasSize } from '../lib/canvas-utils.js';

export function measure(host, renderer, quality) {
  const size = canvasSize(host, quality.pixels);
  const scale = Math.min(1, renderer.capabilities.maxTextureSize / Math.max(size.pixelsX, size.pixelsY));
  return { ...size, x: Math.floor(size.pixelsX * scale), y: Math.floor(size.pixelsY * scale) };
}
