import { place } from '../../gl/mesh.js';
import { islandGrid } from './grid-mesh.js';
import { heightMap } from './height-map.js';
import { lightMap } from './light-map.js';

export function terrain(ctx, maps, sparks) {
  const height = heightMap(ctx,maps.uRock);
  const illumination = lightMap(ctx,height.texture);
  const rock = ctx.mat.surface('terrain',{
    uDiffuse:maps.uDiffuse, uRough:maps.uRough,
    uField:height.texture, uBaked:illumination.texture, uSparkMap:sparks
  });
  const segments = ctx.quality.grid;
  const side = segments+1;
  place(ctx.world,'Basalto',islandGrid(segments),rock);
  let vertices, baked;
  function surface(x,z) {
    const u = (.5+x/40)*segments, v = (.5+(z-4)/40)*segments;
    if (!vertices || u<0 || v<0 || u>=segments || v>=segments) return -Infinity;
    const i = Math.floor(u), j = Math.floor(v);
    const k = j*side+i;
    const dx = u-i, dz = v-j;
    // Mesma diagonal do PlaneGeometry. O raio da lanterna não corta
    // a quina de uma laje por interpolação entre triângulos diferentes.
    if (dx+dz<=1) return vertices[k]*(1-dx-dz)+vertices[k+1]*dx+vertices[k+side]*dz;
    return vertices[k+side+1]*(dx+dz-1)+vertices[k+1]*(1-dz)+vertices[k+side]*(1-dx);
  }
  function bake(force = false) {
    const mode = ctx.shared.uMaria.value;
    if (force || mode!==baked) {
      height.bake();
      illumination.bake();
      vertices = null;
      baked = mode;
    }
    if (!mode && !vertices && matchMedia('(any-pointer: fine)').matches) {
      vertices = ctx.rt.sampleGrid(height.texture,side);
    }
  }
  return { bake,surface,field:height.texture };
}
