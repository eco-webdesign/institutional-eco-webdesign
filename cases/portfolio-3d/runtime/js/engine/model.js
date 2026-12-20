import { PlaneGeometry } from 'three';
import { place } from '../gl/mesh.js';

export function lagoon(ctx) {
  const plane = new PlaneGeometry(120,76);
  plane.rotateX(-Math.PI/2);
  const water = place(ctx.world,'Lagoa',plane,ctx.mat.overlay('model'));
  water.position.set(0,.015,-24);
  return water;
}
