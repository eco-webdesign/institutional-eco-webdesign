varying vec2 vUv;
uniform float uTime;

void main() {
  float band = smoothstep(0.0, 0.38, vUv.y) * smoothstep(1.0, 0.52, vUv.y);
  float drift = 0.5 + 0.5 * sin(vUv.x * 9.0 + uTime * 0.12);
  float alpha = band * (0.14 + drift * 0.07);
  gl_FragColor = vec4(0.32, 0.5, 0.68, alpha);
}
