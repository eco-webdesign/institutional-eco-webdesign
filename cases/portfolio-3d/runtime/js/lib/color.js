import { Color } from 'three';

export function light(hex, intensity = 1) {
  const color = new Color(hex);
  return color.multiplyScalar(Math.max(0, intensity));
}

export function palette(colors) {
  return Object.fromEntries(Object.entries(colors).map(([name, hex]) => [name, light(hex)]));
}
