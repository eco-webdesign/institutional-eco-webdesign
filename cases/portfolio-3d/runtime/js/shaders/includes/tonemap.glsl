vec3 grade(vec3 linearRGB) {
  vec3 c = max(linearRGB,0.);
  float peak = max(max(c.r,c.g),c.b);
  float shoulder = max(0.,peak-.7);
  c *= (.7+shoulder/(1.+shoulder*3.33))/max(.7,peak);
  c = mix(c,vec3(1.),.16*smoothstep(1.2,4.,peak));
  return mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));
}
