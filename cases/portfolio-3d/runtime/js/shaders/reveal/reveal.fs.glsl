varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uFit, uPointer;
uniform float uReveal, uClock, uHover, uAspect;

void main(){
  vec2 uv = vUv;
  vec2 relative = (uv-uPointer)*vec2(uAspect,1.);
  float radius = length(relative);
  float ripple = .012*uHover*(1.-smoothstep(.0,.45,radius));
  uv += ripple*vec2(sin(27.*radius-3.3*uClock),cos(21.*radius-3.9*uClock));

  // Onda larga de cima para baixo. Uma cauda semitransparente ocupa
  // a parte ainda em movimento e deixa o fundo da cena aparecer.
  float t = uReveal;
  float ease = 2.*pow(min(t,1.-t),2.);
  float progress = t < .5 ? ease : 1.-ease;
  float arc = sin(3.14159*uv.x);
  float crest = .29*arc*sin(6.1*uv.x+3.8*progress)*(1.-progress);
  float depth = 1.-uv.y + crest;
  float opacity = smoothstep(-.56,.56,2.26*progress-.59-depth);

  // Reamostrar cada célula numa pegada maior que a sua área. A borda
  // forma faixas que se desfazem progressivamente até o pixel nativo.
  float trail = 1.-smoothstep(.38,1.,opacity);
  vec2 grid = vec2(50.,max(16.,50./uAspect));
  vec2 tile = fract(uv*grid)-.5;
  vec2 flow = tile/grid*vec2(4.8,13.5)*trail;
  vec2 sampleAt = clamp(uv-flow+vec2(0.,trail*.085),0.,1.);
  vec3 rgb = texture2D(uImage,(sampleAt-.5)*uFit+.5).rgb;
  float edge = 4.*opacity*(1.-opacity);
  vec3 accent = vec3(.09,.376,.435);
  vec3 tint = sqrt(mix(rgb*rgb,accent*accent,.47*edge*edge));
  gl_FragColor = vec4(tint*opacity,opacity);
}
