varying float vAlpha;

void main() {
  vec2 p = gl_PointCoord - 0.5;
  float d = length(p);
  float glow = smoothstep(0.5, 0.08, d);
  float core = smoothstep(0.18, 0.0, d);
  vec3 col = mix(vec3(0.62, 0.78, 0.96), vec3(0.95, 0.98, 1.0), core);
  gl_FragColor = vec4(col, glow * vAlpha);
}
