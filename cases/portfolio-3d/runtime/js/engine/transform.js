import { Group } from 'three';
import { bounds } from './aabb.js';

export function normalize(model, base, width) {
  const frame = new Group();
  const { center, size, box } = bounds(base);
  const scale = width / size.x;
  model.scale.setScalar(scale);
  model.position.set(-center.x*scale,-box.min.y*scale,-center.z*scale);
  frame.add(model);
  return frame;
}
