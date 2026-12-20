export function simulation(ctx) {
  const positions = ctx.rt.pair(ctx.quality.side);
  const integrator = ctx.mat.pass('updatePositions',{ uInit:1, uPrevious:null });
  return {
    advance() {
      integrator.uniforms.uPrevious.value = positions.current;
      positions.swap(integrator);
      integrator.uniforms.uInit.value = 0;
      return positions.current;
    },
    reset() { integrator.uniforms.uInit.value = 1; }
  };
}
