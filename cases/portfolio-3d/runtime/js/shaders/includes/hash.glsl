float seed2(vec2 p) {
  vec3 q = fract(p.xyx * vec3(.1273,.1751,.1537));
  q += dot(q, q.zxy + 19.17);
  return fract((q.x + q.z) * q.y);
}
