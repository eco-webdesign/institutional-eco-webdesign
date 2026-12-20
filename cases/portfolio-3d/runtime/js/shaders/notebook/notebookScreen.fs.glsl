varying vec2 vUv;
varying vec3 vWorld;
uniform sampler2D uVideo, uPoster;
uniform float uPlaying, uOpen, uRatio, uPosterRatio;
uniform vec3 uGlow;
uniform float uShowcase, uMaria, uTravel;
vec2 fit(float aspect){
  float scale = aspect/1.54;
  return (vUv-.5)*min(vec2(1.),vec2(1./scale,scale))+.5;
}
void main(){
  vec3 color = uPlaying>.5 ? texture2D(uVideo,fit(uRatio)).rgb : texture2D(uPoster,fit(uPosterRatio)).rgb;
  vec3 eye = normalize(cameraPosition-vWorld);
  float reflection = pow(max(0.,1.-abs(eye.z)),2.);
  float sheen = smoothstep(.7,1.7,vUv.x+vUv.y);
  vec3 image = color*.93 + uGlow*(.006+.015*sheen+.06*reflection);
  if (uShowcase>.5) {
    gl_FragColor = vec4((color*1.2+.001)*smoothstep(.02,.39,uOpen),1.);
    return;
  }
  if(uMaria<.5){
    vec3 glass = vec3(.012,.018,.026)*(.7+sheen+reflection);
    float zoom = smoothstep(.46,.98,uTravel);
    vec3 signal = pow(max(color,0.),vec3(1.42));
    float grey = dot(signal,vec3(.21,.72,.07));
    signal = mix(signal,vec3(grey),.12+.27*zoom);
    gl_FragColor = vec4(glass+signal*(1.02+.31*zoom)*smoothstep(.15,.85,uOpen),1.);
    return;
  }
  gl_FragColor = vec4(image*smoothstep(.31,.76,uOpen),1.);
}
