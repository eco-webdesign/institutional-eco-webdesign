export function transition(ctx, image, bloom, maps) {
  const shader = ctx.mat.pass('transition',{
    uErosion:maps.erosion, uDots:maps.dots, uScene:image, uBloom:bloom, uMist:maps.mist, uGrain:maps.grain, uBloomAmount:0, uCover:0
  });
  return (cover, strength) => {
    shader.uniforms.uCover.value = cover;
    shader.uniforms.uBloomAmount.value = strength;
    ctx.rt.draw(null,shader);
  };
}
