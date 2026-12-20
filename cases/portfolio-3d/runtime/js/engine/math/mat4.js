import { Matrix4 } from 'three';

export function inverseViewProjection(camera, out = new Matrix4()) {
  camera.updateMatrixWorld();
  return out.multiplyMatrices(camera.matrixWorld, camera.projectionMatrixInverse);
}
