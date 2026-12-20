import { Matrix3, Vector3 } from 'three';
import { stage } from '../effects.js';
import { fitDistance, lensShift } from './math/projection.js';
import { viewBasis } from './math/mat3.js';
import { mix, smooth } from '../lib/math.js';
import { cubicInOut } from './easing.js';
import { timeline } from './animation.js';

export function animatedCamera(camera, shots) {
  const sample = timeline(shots);
  const basis = new Matrix3(), offset = new Vector3();
  const gaze = new Vector3(), near = new Vector3(), focus = new Vector3();
  // A origem do palco fica no eixo da coluna. A direção de visão é -Z.
  // O ponto de chegada é a tela aberta, sem as pequenas oscilações da base.
  return ({ progress, specs, portrait, intro, seconds, cover, target }, pointer) => {
    if (target) {
      const t = cubicInOut(progress);
      const retreat = Math.max(0,1-seconds/1.72);
      const z = 9.0714 - 7.5 * retreat**4;
      const dx = pointer.x * Math.min(camera.aspect,2) * .34;
      const dy = pointer.y * .28;
      camera.position.set(dx,dy,z);
      focus.copy(target.center).addScaledVector(target.up,-.10*target.hh);
      const span = Math.max(target.hh,target.hw/camera.aspect);
      const reach = span / (.72*Math.tan(Math.PI/6));
      near.copy(focus).addScaledVector(target.normal,reach);
      near.x += dx*.35*reach/z;
      near.y += dy*.35*reach/z;
      gaze.set(0,-.0706*z,0).sub(camera.position).setLength(camera.position.distanceTo(focus))
          .add(camera.position).lerp(focus,t);
      camera.position.lerp(near,t);
      camera.lookAt(gaze);
      camera.fov = 60-18*smooth(cover,0,.60);
      camera.updateProjectionMatrix();
      return;
    }
    const pose = sample(progress);
    const shift = portrait ? 0 : .165;
    const narrow = smooth(camera.aspect,.48,1.55);
    const coverage = portrait ? .735 : mix(.453,.36,narrow);
    const fit = fitDistance(stage.screenWidth, camera, coverage);
    const distance = Math.max(portrait ? 9.45 : stage.distance,fit);
    const z = distance * pose.dolly + (1-intro)*.85;
    const aim = stage.focusHeight + pose.lift;
    camera.position.set(pose.truck,aim+z*pose.elevation,z);
    camera.lookAt(0,aim,0);
    offset.set(pointer.x*.23,pointer.y*.13,0).applyMatrix3(viewBasis(camera,basis));
    camera.position.add(offset);
    camera.lookAt(0,aim,0);
    lensShift(camera,shift*pose.layout,portrait ? (specs ? .21 : -.048) : -.008);
  };
}
