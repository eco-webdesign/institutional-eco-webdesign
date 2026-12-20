import { Plane, Vector3, Ray, Matrix4 } from 'three';
import { inverseViewProjection } from './math/mat4.js';

export function lampRay() {
  const ground = new Plane(new Vector3(0,1,0),-.72);
  const matrix = new Matrix4(), ray = new Ray(), hit = new Vector3();
  return (camera, pointer, output) => {
    const direction = ray.direction.set(pointer.x,pointer.y,.6);
    direction.applyMatrix4(inverseViewProjection(camera,matrix)).sub(camera.position).normalize();
    ray.origin.copy(camera.position);
    if (ray.intersectPlane(ground, hit)) {
      hit.clampLength(0,6);
      output.copy(hit);
    }
  };
}

// O primeiro cruzamento é a face visível, mesmo quando há uma encosta atrás.
export function terrainRay(sample) {
  const direction = new Vector3();
  return (camera,pointer,hit) => {
    camera.updateMatrixWorld();
    const eye = camera.position;
    direction.set(pointer.x,pointer.y,.5).unproject(camera).sub(eye).normalize();
    if (direction.y>=0) return false;
    const gap = t => eye.y+t*direction.y-sample(eye.x+t*direction.x,eye.z+t*direction.z);
    const stride = .085;
    const limit = Math.min(44,(eye.y+5)/-direction.y);
    for (let t=stride;t<=limit;t+=stride) {
      if (gap(t)>0) continue;
      let low=t-stride, high=t;
      for (let i=0;i<7;i++) {
        const midpoint = (low+high)*.5;
        if (gap(midpoint)>0) low=midpoint;
        else high=midpoint;
      }
      hit.copy(eye).addScaledVector(direction,high);
      return true;
    }
    return false;
  };
}
