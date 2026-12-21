import { place } from '../gl/mesh.js';
import { quad } from './geometry.js';
export function sky(ctx, mist, mineral) {
  // Mapas já carregados e liberados pela cena. O céu não possui cópias.
  const background = ctx.mat.pass('sky', {
    uSkyMist: mist, uSkyMineral: mineral, uSkyLite: Number(ctx.quality.lite)
  });
  return place(ctx.world,'Atmosfera',quad(),background,{ order:-10, cull:false });
}
