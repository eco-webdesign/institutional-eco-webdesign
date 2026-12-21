import { stage } from '../effects.js';
import { fitDistance, lensShift } from '../engine/math/projection.js';
import { mix } from '../lib/math.js';

// O ponto de mira é o eixo físico da dobradiça. O deslocamento da lente
// acompanha a posição do palco sticky sem deslocar o fundo do case.
export function studioView(camera,state) {
  const { stacked, opening, specOffset } = state;
  camera.fov = stacked ? 25 : 29;
  const width = stacked ? Math.min(.735,.342/camera.aspect) : Math.min(.425,.752/camera.aspect);
  const distance = fitDistance(stage.screenWidth,camera,width*mix(1.112,1,opening));
  camera.position.set(0,0,distance);
  camera.lookAt(0,0,0);
  const x = stacked ? 0 : mix(.044,.179,opening);
  const y = stacked ? .765 : mix(.75,.645,opening);
  lensShift(camera,x,.5-y-specOffset);
  return opening;
}
