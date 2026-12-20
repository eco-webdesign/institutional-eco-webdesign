import { PerspectiveCamera } from 'three';
import { stage } from '../effects.js';

export function createCamera() {
  const camera = new PerspectiveCamera(stage.cameraFov,1,.055,145);
  camera.position.set(0,3,stage.distance);
  camera.lookAt(0,stage.focusHeight,0);
  return {
    camera,
    resize({ width, height }) {
      camera.aspect = width/height;
      camera.updateProjectionMatrix();
    }
  };
}
