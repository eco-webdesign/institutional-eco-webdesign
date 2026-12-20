import { stage } from '../effects.js';
import { fitDistance, lensShift } from '../engine/math/projection.js';
import { smooth } from '../lib/math.js';

export function studioView(camera,state) {
  const stacked = state.stacked;
  const opening = state.motion ? smooth(state.specProgress,0,.27) : 1;
  const aspect = camera.aspect;
  camera.fov = 27;
  const width = stacked ? Math.min(.95,.445/aspect) : Math.min(.502,.895/aspect);
  const z = fitDistance(stage.screenWidth,camera,width)*(1-.105*(1-opening));
  const aim = 2.06-.68*(1-opening);
  camera.position.set(.025*z,aim+.25*z,z);
  camera.lookAt(0,aim,0);
  lensShift(camera,stacked ? 0 : .194,stacked ? -.228 : -.015);
  return opening;
}
