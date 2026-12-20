import { BufferGeometry, Float32BufferAttribute, Vector3 } from 'three';
import { place } from '../../gl/mesh.js';

export function dust(ctx, projection, side) {
  let seed = 1031;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const points = [], phase = [];
  const grains = ctx.quality.lite ? 340 : 600;
  for (let i = 0; i < Math.max(grains,ctx.quality.dust); i++) {
    points.push(random()*17-8.5, random()*6, random()*14-9);
    phase.push(random());
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(points,3));
  geo.setAttribute('aSeed',new Float32BufferAttribute(phase,1));
  const options = { points:true, cull:false, order:2 };

  const eye = new Vector3();
  const visible = ctx.mat.light('dust',{uDustEye:eye});
  const light = ctx.mat.light('dustLight',{uDustEye:eye,uField:null,uSide:side});
  const particles = place(ctx.world,'Pólen',geo,visible,options);
  const projected = place(projection,'Reflexo do pólen',geo,light,options);
  // As duas passadas usam os mesmos grãos, o mesmo relógio e a mesma câmera.
  function limit() { geo.setDrawRange(0,ctx.shared.uMaria.value ? ctx.quality.dust : grains); }
  particles.onBeforeRender = projected.onBeforeRender = limit;
  return (field,camera) => {
    eye.copy(camera.position);
    light.uniforms.uField.value = field;
  };
}
