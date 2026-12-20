varying vec3 vDir;
uniform vec3 uTop;
uniform vec3 uMid;
uniform vec3 uHorizon;
uniform vec3 uMoonDir;
uniform float uTime;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

void main() {
  vec3 dir = normalize(vDir);
  float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
  vec3 col = mix(uHorizon, uMid, smoothstep(0.22, 0.56, h));
  col = mix(col, uTop, smoothstep(0.5, 0.98, h));
  float moonDot = max(dot(dir, normalize(uMoonDir)), 0.0);
  float halo = pow(moonDot, 10.0) * 0.55 + pow(moonDot, 3.2) * 0.2;
  col += vec3(0.38, 0.58, 0.82) * halo;
  vec2 starUv = dir.xy * 70.0 + dir.z * 13.0;
  vec2 cell = floor(starUv);
  vec2 local = fract(starUv) - 0.5;
  float star = step(0.993, hash(cell)) * smoothstep(0.22, 0.0, length(local));
  col += vec3(0.7, 0.82, 0.96) * star * 0.45 * smoothstep(0.42, 0.86, h);
  float haze = pow(1.0 - abs(dir.y), 2.6) * 0.22;
  col += vec3(0.2, 0.38, 0.54) * haze;
  gl_FragColor = vec4(col, 1.0);
}
