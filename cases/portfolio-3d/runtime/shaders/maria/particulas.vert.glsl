attribute float aSize;
attribute float aPhase;
uniform float uTime;
uniform float uPixelRatio;
varying float vAlpha;

void main() {
  vec3 pos = position;
  pos.y += sin(uTime * 0.35 + aPhase) * 0.08;
  pos.x += cos(uTime * 0.22 + aPhase * 1.7) * 0.05;
  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  gl_PointSize = aSize * uPixelRatio * (220.0 / max(0.35, -mv.z));
  vAlpha = 0.62 + 0.28 * sin(uTime * 0.8 + aPhase);
  gl_Position = projectionMatrix * mv;
}
