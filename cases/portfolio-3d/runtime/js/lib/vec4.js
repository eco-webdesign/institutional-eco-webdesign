import { Vector4 } from 'three';

export function screenSize(width, height, out = new Vector4()) {
  width = Math.max(1, width);
  height = Math.max(1, height);
  return out.set(width, height, 1 / width, 1 / height);
}
