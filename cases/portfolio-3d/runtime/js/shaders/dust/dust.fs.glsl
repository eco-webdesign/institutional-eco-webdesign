varying float vFade;
uniform vec3 uSun;
void main(){
  float d = length(gl_PointCoord-.5);
  gl_FragColor = vec4(mix(uSun,vec3(1.),.5),(.34*exp(-30.*d*d)+.045*(1.-smoothstep(.2,.5,d)))*vFade);
}
