export function fitDistance(width, camera, coverage) {
  const span = 2 * Math.tan(camera.fov*Math.PI/360) * camera.aspect;
  return width / (Math.max(.01,span) * coverage);
}

export function lensShift(camera, x, y) {
  camera.updateProjectionMatrix();
  camera.projectionMatrix.elements[8] -= 2*x;
  camera.projectionMatrix.elements[9] -= 2*y;
  camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
}
