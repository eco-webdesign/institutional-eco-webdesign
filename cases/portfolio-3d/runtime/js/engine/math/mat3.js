import { Matrix3 } from 'three';
import { cameraAxes } from '../../lib/vec3.js';

export function viewBasis(camera, out = new Matrix3()) {
  const { right:r, up:u, forward:f } = cameraAxes(camera);
  return out.set(r.x,u.x,-f.x, r.y,u.y,-f.y, r.z,u.z,-f.z);
}
