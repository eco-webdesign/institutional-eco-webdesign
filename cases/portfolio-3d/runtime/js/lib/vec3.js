import { Vector3 } from 'three';

export function cameraAxes(camera) {
  const forward = camera.getWorldDirection(new Vector3());
  const right = new Vector3().crossVectors(forward, camera.up).normalize();
  const up = new Vector3().crossVectors(right, forward);
  return { forward, right, up };
}
