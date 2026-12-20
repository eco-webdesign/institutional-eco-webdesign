uniform vec3 uGlow;
varying float vPulse;
void main(){
  vec2 xy = gl_PointCoord*2.-1.;
  float d = dot(xy,xy);
  float mask = exp(-4.*d)*.22+1.5*exp(-24.*d);
  gl_FragColor = vec4(mix(uGlow,vec3(1.),.38),mask*vPulse);
}
