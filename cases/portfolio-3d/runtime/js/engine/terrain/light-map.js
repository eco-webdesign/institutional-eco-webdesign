export function lightMap(ctx, height) {
  const size = ctx.quality.bake;
  const buffer = ctx.rt.allocate(size);
  const occlusion = ctx.mat.pass('lightBake',{ uField:height, uTexel:1/size });
  return { texture:buffer.texture, bake() { ctx.rt.draw(buffer,occlusion); } };
}
