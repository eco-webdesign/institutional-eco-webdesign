import { Vector2 } from 'three';
import { transition } from './transition.js';

export function postProcess(ctx, maps) {
  const { rt, scene, camera } = ctx;
  const frame = rt.allocate(1,1,{ depth:true, msaa:!ctx.quality.lite });
  const horizontal = rt.allocate(1), vertical = rt.allocate(1);
  const x = ctx.mat.pass('bloom',{ uImage:frame.texture, uAxis:new Vector2(), uExtract:1 });
  const y = ctx.mat.pass('bloom',{ uImage:horizontal.texture, uAxis:new Vector2(), uExtract:0 });
  const finish = transition(ctx,frame.texture,vertical.texture,maps);
  function resize(size) {
    frame.setSize(size.x,size.y);
    const w = Math.ceil(size.x/4), h = Math.ceil(size.y/4);
    horizontal.setSize(w,h);
    vertical.setSize(w,h);
    x.uniforms.uAxis.value.set(1.4/w,0);
    y.uniforms.uAxis.value.set(0,1.4/h);
  }
  function render(cover, strength) {
    if (!ctx.shared.uMaria.value && cover>=1) {
      finish(1,0);
      return;
    }
    if (!ctx.quality.lite) {
      const radius = ctx.shared.uMaria.value ? 1.4 : (3.25+5*ctx.shared.uTravel.value);
      x.uniforms.uAxis.value.x=radius/horizontal.width;
      y.uniforms.uAxis.value.y=radius/horizontal.height;
    }
    if (ctx.shared.uShowcase.value) {
      // Preservar a transparência fora da silhueta no alvo intermediário.
      const background = scene.background, alpha = ctx.rt.alpha();
      scene.background = null;
      ctx.rt.alpha(0);
      try { rt.draw(frame,scene,camera); }
      finally { scene.background = background; ctx.rt.alpha(alpha); }
    } else rt.draw(frame,scene,camera);
    if (!ctx.quality.lite) {
      rt.draw(horizontal,x);
      rt.draw(vertical,y);
    }
    finish(cover,ctx.quality.lite ? 0 : strength);
  }
  return { render, resize };
}
