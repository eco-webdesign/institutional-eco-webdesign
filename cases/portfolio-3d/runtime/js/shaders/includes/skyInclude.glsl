vec3 atmosphere(float h) {
  return mix(uNight, uHaze, exp(-max(h,0.)*6.8)) + uSun*.34*exp(-abs(h)*23.);
}
float stars(vec2 p, float density) {
  vec2 st = p*density;
  float id = seed2(floor(st));
  vec2 point = fract(st)-vec2(.2+.6*seed2(floor(st)+9.),.2+.6*seed2(floor(st)+6.));
  return smoothstep(.94,1.,id)*exp(-dot(point,point)*450.)*(.55+.22*sin(id*337.+uTime*.65));
}
vec3 satellite(vec2 p) {
  float r = length(p);
  vec3 n = vec3(p,sqrt(max(0.,1.-r*r)));
  float crater = mist(6.*p+2.*mist(9.*p));
  float sun = smoothstep(-.08,.18,dot(n,normalize(vec3(-.86,.26,-.55))));
  float rim = exp(-abs(r-1.)*52.);
  float mask = 1.-smoothstep(.987,1.,r);
  return uSun*(.19*exp(-1.3*r)+.55*rim+sun*mask*(.6+crater)) - uHaze*.12*mask*(1.-sun);
}
