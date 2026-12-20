import { Scene } from 'three';
import { place } from '../../gl/mesh.js';

export function projectedLights(ctx, geometry) {
  const scene = new Scene();
  const target = ctx.rt.allocate(ctx.quality.lite ? 128 : 256);
  const lights = ctx.mat.light('particleLightMap',{ uPositions:null });
  const plankton = place(scene,'Projeção bioluminescente',geometry,lights,{ points:true, cull:false });
  return {
    scene, texture:target.texture, side:target.width,
    draw(positions) {
      // O alvo é limpo por draw a cada passada. Na Poytara só a poeira escreve.
      plankton.visible = positions != null;
      lights.uniforms.uPositions.value = positions;
      ctx.rt.draw(target,scene);
    }
  };
}
