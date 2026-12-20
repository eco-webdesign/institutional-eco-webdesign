varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uFit, uPointer;
uniform float uReveal, uClock, uHover, uAspect;
#include "hash"
#include "noise"
void main(){
  vec2 grid = vec2(50.,max(20.,50./uAspect));
  vec2 cell = (floor(vUv*grid)+.5)/grid;
  float phase = smoothstep(0.,1.,uReveal);
  float undulation = .066*sin(6.28*cell.x+4.2*phase)+.08*(noise2(cell*5.)-.5);
  float band = 1.39*phase-.18+undulation-(1.-vUv.y);
  float curtain = smoothstep(-.085,.065,band);
  float fringe = (1.-smoothstep(0.,.228,abs(band)))*(1.-smoothstep(.86,1.,phase));
  vec2 uv = mix(vUv,cell,fringe);
  uv.y += fringe*.19*(.55+.45*noise2(cell*grid));
  vec2 delta = (uv-uPointer)*vec2(uAspect,1.);
  float r = length(delta);
  float flow = .012*uHover*(1.-smoothstep(.0,.45,r));
  uv += flow*vec2(sin(27.*r-3.3*uClock),cos(21.*r-3.9*uClock));
  vec3 color = texture2D(uImage,(clamp(uv,0.,1.)-.5)*uFit+.5).rgb;
  color = mix(color,vec3(.09,.376,.435),fringe*fringe*.86);
  gl_FragColor = vec4(color*curtain,curtain);
}
