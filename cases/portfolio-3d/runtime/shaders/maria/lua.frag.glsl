varying vec3 vNormal;
varying vec3 vView;

void main() {
  float ndv = max(dot(normalize(vNormal), normalize(vView)), 0.0);
  float core = pow(ndv, 0.42);
  float limb = pow(1.0 - ndv, 1.35);
  vec3 col = mix(vec3(0.62, 0.76, 0.92), vec3(0.9, 0.95, 1.0), core);
  col += vec3(0.28, 0.46, 0.7) * limb * 0.28;
  gl_FragColor = vec4(col, 1.0);
}
