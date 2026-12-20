import { pointField } from '../geometry.js';
import { simulation } from './simulation.js';
import { cloud } from './renderer.js';
import { projectedLights } from './light-map.js';
import { dust } from '../dust/dust.js';

export function particles(ctx) {
  const geometry = pointField(ctx.quality.side);
  const sim = simulation(ctx);
  const update = cloud(ctx,geometry);
  const lights = projectedLights(ctx,geometry);
  const setTerrain = dust(ctx,lights.scene,lights.side);
  return {
    light:lights.texture, reset:sim.reset, enable:update.enable,
    illuminate(field,camera) {
      setTerrain(field,camera);
      lights.draw(null);
    },
    tick() {
      const positions = sim.advance();
      update(positions);
      lights.draw(positions);
    }
  };
}
