uniform vec3 uGlow, uSun, uHaze, uNight;
uniform float uTime, uMaria;
varying vec3 vWorld;
#include "hash"
#include "noise"
void main(){
  vec2 p = vWorld.xz;
  vec3 eye = normalize(cameraPosition-vWorld);
  vec2 uv = vec2(p.x*1.7,p.y*13.);
  float t = uTime*.33;
  float wave = noise2(uv+vec2(t,t*2.))-.5 + .45*(noise2(uv*2.2-t)-.5);
  float angle = abs(eye.x+.28*(1.-2.*uMaria)+wave*.23);
  float streak = exp(-angle*15.)*smoothstep(.025,.64,wave);
  float glow = exp(-abs(length(p)-2.45+wave*.82)*1.35);
  vec3 surface = mix(uNight,uHaze,pow(1.-eye.y,5.));
  surface += uSun*streak*.8 + uGlow*glow*(.17+.28*wave);
  float distanceFade = smoothstep(-12., -4., p.y);
  surface += uHaze*.12*(1.-distanceFade);
  gl_FragColor = vec4(surface,distanceFade);
}
