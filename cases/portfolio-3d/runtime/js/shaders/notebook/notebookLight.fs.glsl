varying vec2 vUv;
uniform float uTime, uOpen;
uniform vec3 uGlow;
void main(){
  vec2 p = 2.*vUv-1.;
  float r = length(p);
  float light = exp(-abs(r-.62)*10.)*.08 + exp(-r*r*4.)*.06;
  float a = atan(p.y,p.x);
  float trace = exp(-abs(r-.73)*230.)*pow(.5+.5*sin(a*3.+uTime*.54),2.);
  float fading = 1.-smoothstep(.85,1.,r);
  gl_FragColor = vec4(uGlow*(light+trace*.73),fading*uOpen);
}
