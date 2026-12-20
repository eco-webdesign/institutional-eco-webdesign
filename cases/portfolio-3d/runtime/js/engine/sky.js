import { place } from '../gl/mesh.js';
import { quad } from './geometry.js';
export function sky(ctx) {
  const background = ctx.mat.pass('sky');
  return place(ctx.world,'Atmosfera',quad(),background,{ order:-10, cull:false });
}
