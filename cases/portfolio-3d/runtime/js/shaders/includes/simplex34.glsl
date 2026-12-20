vec3 gradient3(vec3 cell) {
  vec2 key = cell.xy + cell.z*vec2(37.,113.);
  float az = seed2(key)*6.283185, y = 2.*seed2(key+7.)-1.;
  return vec3(cos(az),sin(az),0.)*sqrt(max(0.,1.-y*y)) + vec3(0,0,y);
}
float simplex3(vec3 v) {
  vec3 cell = floor(v+dot(v,vec3(1./3.)));
  vec3 a = v-cell+dot(cell,vec3(1./6.));
  vec3 rank = step(a.yzx, a);
  vec3 one = min(rank,1.-rank.zxy), two = max(rank,1.-rank.zxy);
  vec3 b = a-one+1./6., c = a-two+1./3., d = a-.5;
  vec4 w = max(vec4(.6)-vec4(dot(a,a),dot(b,b),dot(c,c),dot(d,d)),0.);
  vec4 g = vec4(dot(gradient3(cell),a),dot(gradient3(cell+one),b),
                dot(gradient3(cell+two),c),dot(gradient3(cell+1.),d));
  return 32.*dot(w*w*w*w,g);
}
float simplex4(vec3 p, float time) {
  return simplex3(p+vec3(sin(time),cos(time),time)*.65);
}
