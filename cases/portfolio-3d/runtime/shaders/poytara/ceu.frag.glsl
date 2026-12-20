varying vec3 vDir;
uniform vec3 top;
uniform vec3 horizon;

void main() {
  float h = clamp(normalize(vDir).y * 0.5 + 0.5, 0.0, 1.0);
  gl_FragColor = vec4(mix(horizon, top, pow(h, 0.62)), 1.0);
}
