import { Box3, Vector3 } from 'three';

export function bounds(object) {
  object.updateWorldMatrix(true,true);
  const box = new Box3().setFromObject(object,true);
  if (box.isEmpty()) throw Error('Modelo sem volume');
  return { box, center:box.getCenter(new Vector3()), size:box.getSize(new Vector3()) };
}
