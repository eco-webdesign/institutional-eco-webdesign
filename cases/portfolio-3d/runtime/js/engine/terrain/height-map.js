import { LinearMipmapLinearFilter } from 'three';

export function heightMap(ctx,texture) {
  const size = ctx.quality.fieldSize;
  const field = ctx.rt.allocate(size);
  field.texture.generateMipmaps = true;
  field.texture.minFilter = LinearMipmapLinearFilter;
  const displacement = ctx.mat.pass('heightMap',{uRock:texture,uFieldSize:size});
  return { texture:field.texture, bake:()=>ctx.rt.draw(field,displacement) };
}
