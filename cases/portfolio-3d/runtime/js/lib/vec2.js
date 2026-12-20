import { Vector2 } from 'three';

export function pointerNDC(event, rect, out = new Vector2()) {
  out.x = (event.clientX - rect.left) * 2 / Math.max(1, rect.width) - 1;
  out.y = 1 - (event.clientY - rect.top) * 2 / Math.max(1, rect.height);
  return out;
}
