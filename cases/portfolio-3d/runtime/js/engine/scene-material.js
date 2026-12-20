import { screenPass, emission, transparentSurface } from '../gl/constants.js';
import { DoubleSide } from 'three';

export function materials(create) {
  return {
    surface: (id, values) => create(id,values,{ side: DoubleSide }),
    light: (id, values) => create(id,values,emission),
    pass: (id, values) => create(id,values,screenPass),
    overlay: (id, values) => create(id,values,transparentSurface)
  };
}
