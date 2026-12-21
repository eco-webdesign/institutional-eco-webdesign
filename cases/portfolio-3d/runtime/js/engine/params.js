import { Vector2, Vector3 } from 'three';
import { uniforms } from '../gl/material.js';
import { light, palette } from '../lib/color.js';
import { screenSize } from '../lib/vec4.js';

export function sceneParams(look) {
  const shared = uniforms({
    ...palette(look.colors), uTime: 0, uDt: 0, uOpen: 0, uMaria: 0, uShowcase: 0, uArrival: 1, uTravel: 0, uPage: 0, uAirTime: 0, uLampPower: 0, uLuma: .3, uVelocity: 0,
    // Cor da marca em RGB linear para as fontes de luz da abertura.
    uEcoBlue: light('#139dd9'), uPoytara: 0,
    uSize: screenSize(1,1), uPointer: new Vector2(), uLamp: new Vector3(-2,.75,.25)
  });
  function select(next, water) {
    const colors = palette(next.colors);
    for (const [name, color] of Object.entries(colors)) shared[name].value.copy(color);
    shared.uMaria.value = Number(water);
  }
  return { shared, select };
}
