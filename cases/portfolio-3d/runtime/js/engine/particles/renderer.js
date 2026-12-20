import { place } from '../../gl/mesh.js';

export function cloud(ctx, geometry) {
  const sparkle = ctx.mat.light('points',{ uPositions:null });
  const points = place(ctx.world,'Plâncton',geometry,sparkle,{ points:true, order:3, cull:false });
  const update = texture => { sparkle.uniforms.uPositions.value = texture; };
  update.enable = active => { points.visible = active; };
  return update;
}
