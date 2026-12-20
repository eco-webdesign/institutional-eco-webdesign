varying vec2 vUv;
uniform sampler2D uImage;
uniform vec2 uAxis;
uniform float uExtract, uMaria;
vec3 sampleLight(vec2 offset) {
  vec3 c = texture2D(uImage,vUv+offset).rgb;
  float brightness = max(c.r,max(c.g,c.b));
  return c*mix(1.,smoothstep(.38,1.04,brightness),uExtract);
}
void main(){
  if(uMaria<.5){
    vec3 halo = vec3(0.);
    float total = 0.;
    for(int i=-9;i<=9;i++){
      float a = float(i);
      float weight = exp(-.046*a*a);
      halo += sampleLight(uAxis*a*.52)*weight;
      total += weight;
    }
    gl_FragColor = vec4(halo/total,1.);
    return;
  }
  vec3 color = sampleLight(vec2(0.))*.228;
  for(int i=1;i<=4;i++){
    float d = float(i);
    float weight = exp(-.159*d*d)*.228;
    color += (sampleLight(uAxis*d)+sampleLight(-uAxis*d))*weight;
  }
  gl_FragColor = vec4(color,1.);
}
