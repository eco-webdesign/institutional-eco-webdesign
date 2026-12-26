import { stage } from '../effects.js';
import { fitDistance, lensShift } from '../engine/math/projection.js';
import { mix } from '../lib/math.js';

// O ponto de mira é o eixo físico da dobradiça. O deslocamento da lente
// acompanha a posição do palco sticky sem deslocar o fundo do case.
export function studioView(camera,state) {
  const { stacked, opening, specOffset, panelEnd = 0 } = state;
  camera.fov = stacked ? 25 : 29;
  // Em telas curtas, reservar espaço para todas as linhas dos cartões.
  // A tampa ocupa cerca de 3/4 da largura projetada acima da dobradiça.
  const zoom = mix(1.112,1,opening);
  const span = Math.min(.735*camera.aspect,.342,Math.max(.08,(.95-panelEnd)/1.22));
  const width = stacked ? span/camera.aspect : Math.min(.425,.752/camera.aspect);
  const distance = fitDistance(stage.screenWidth,camera,width*zoom);
  camera.position.set(0,0,distance);
  camera.lookAt(0,0,0);
  const x = stacked ? 0 : mix(.044,.179,opening);
  const y = stacked ? Math.max(.765,panelEnd+.025+.75*span*zoom) : mix(.75,.645,opening);
  lensShift(camera,x,.5-y-specOffset);
  return opening;
}
