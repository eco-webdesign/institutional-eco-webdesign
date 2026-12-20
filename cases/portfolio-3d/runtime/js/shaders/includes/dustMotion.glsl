vec3 drift(vec3 start, float seed, float t) {
  float orbit = seed*6.283 + t*(.11+.08*seed);
  vec3 delta = vec3(sin(orbit+start.y),sin(orbit*1.37),cos(orbit+start.x));
  return start + delta*vec3(.25,.35,.3);
}

// O vento é contínuo no espaço do terreno. Só reciclamos grãos nas bordas
// do volume móvel, onde a contribuição tanto ótica quanto luminosa já é zero.
uniform vec3 uDustEye;
uniform float uTravel;
vec3 windGrain(vec3 start, float seed, float time, out float weight) {
  float phase = 6.28318*seed;
  float pulse = time*(.54+.37*seed)+phase;
  vec3 world = vec3(start.x,start.y*1.17-3.10,start.z+4.);
  world.xz += time*(.46+.29*seed)*vec2(1.,.32);
  world += .12*vec3(sin(pulse),sin(1.37*pulse+start.z),cos(.82*pulse+start.y));
  vec2 size = vec2(17.,14.);
  vec2 local = mod(world.xz-uDustEye.xz+vec2(8.5,7.5),size)-vec2(8.5,7.5);
  world.xz = uDustEye.xz+local;
  float side = 1.-smoothstep(6.9,8.5,abs(local.x));
  float depth = smoothstep(-7.5,-5.1,local.y)*(1.-smoothstep(4.5,6.5,local.y));
  float height = smoothstep(-3.15,-2.65,world.y)*(1.-smoothstep(3.3,4.,world.y));
  weight = side*depth*height*(1.-smoothstep(.50,.97,uTravel));
  weight *= (.66+.34*seed)*(.88+.12*cos(time*.91+phase));
  return world;
}
