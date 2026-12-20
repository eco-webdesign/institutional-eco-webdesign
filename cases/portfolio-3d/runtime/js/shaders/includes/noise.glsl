float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(seed2(i), seed2(i+vec2(1,0)), f.x),
             mix(seed2(i+vec2(0,1)), seed2(i+1.), f.x), f.y);
}
float mist(vec2 p) {
  float field = 0., weight = .53;
  for(int i=0; i<4; ++i) {
    field += weight*noise2(p);
    p = mat2(1.78,1.08,-1.08,1.78)*p + 23.1;
    weight *= .5;
  }
  return field;
}
