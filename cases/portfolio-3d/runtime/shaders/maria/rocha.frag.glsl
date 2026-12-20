uniform sampler2D uCol;
uniform sampler2D uRough;
uniform sampler2D uHeight;
uniform sampler2D uNormal;
uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform vec3 uAmbient;
uniform vec3 uCamPos;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uScale;
uniform float uTime;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;
varying vec2 vUv;

vec3 triplanar(sampler2D tex, vec3 p, vec3 n, float scale) {
  vec3 blend = pow(abs(n), vec3(5.0));
  blend /= max(blend.x + blend.y + blend.z, 0.0001);
  vec3 cx = texture2D(tex, p.zy * scale).rgb;
  vec3 cy = texture2D(tex, p.xz * scale).rgb;
  vec3 cz = texture2D(tex, p.xy * scale).rgb;
  return cx * blend.x + cy * blend.y + cz * blend.z;
}

float triHeight(vec3 p, vec3 n, float scale) {
  return triplanar(uHeight, p, n, scale).r;
}

void main() {
  vec3 nGeo = normalize(vWorldNormal);
  vec3 nMap = triplanar(uNormal, vWorldPos, nGeo, uScale) * 2.0 - 1.0;
  vec3 nFine = triplanar(uNormal, vWorldPos, nGeo, uScale * 2.6) * 2.0 - 1.0;
  vec3 n = normalize(nGeo + vec3(nMap.x, nMap.z, nMap.y) * 2.7 + vec3(nFine.x, nFine.z, nFine.y) * 1.05);

  vec3 albedo = pow(triplanar(uCol, vWorldPos, nGeo, uScale), vec3(2.2));
  vec3 albedoFine = pow(triplanar(uCol, vWorldPos, nGeo, uScale * 2.8), vec3(2.2));
  albedo = mix(albedo, albedoFine, 0.38);
  float rough = triplanar(uRough, vWorldPos, nGeo, uScale).r;
  float height = triHeight(vWorldPos, nGeo, uScale);
  float heightMid = triHeight(vWorldPos, nGeo, uScale * 2.4);
  float heightFine = triHeight(vWorldPos, nGeo, uScale * 5.6);

  albedo = mix(albedo, albedo * vec3(0.74, 0.84, 0.98), 0.4);
  albedo *= 0.58 + height * 0.34 + heightMid * 0.16;

  float cavity = smoothstep(0.18, 0.62, height) * 0.42 + smoothstep(0.2, 0.66, heightMid) * 0.34 + smoothstep(0.22, 0.7, heightFine) * 0.24;
  float crack = (1.0 - smoothstep(0.2, 0.5, heightMid)) * 0.68 + (1.0 - smoothstep(0.18, 0.44, heightFine)) * 0.42;
  float strata = 0.5 + 0.5 * sin(vWorldPos.y * 16.5 + height * 9.0 + vWorldPos.x * 1.15 + vWorldPos.z * 0.7);
  float strataFine = 0.5 + 0.5 * sin(vWorldPos.y * 37.0 + heightMid * 6.0);
  albedo *= 0.38 + cavity * 0.86;
  albedo *= 1.0 - crack * 0.72;
  albedo *= 0.76 + strata * 0.2 + strataFine * 0.08;

  vec3 moonDir = normalize(uMoonDir);
  float wrap = clamp(dot(n, moonDir) * 0.55 + 0.32, 0.0, 1.0);
  float ndotl = max(dot(n, moonDir), 0.0);
  vec3 viewDir = normalize(uCamPos - vWorldPos);
  vec3 halfDir = normalize(moonDir + viewDir);
  float spec = pow(max(dot(n, halfDir), 0.0), mix(14.0, 48.0, 1.0 - rough)) * (0.12 + (1.0 - rough) * 0.38);
  float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 2.15) * (0.28 + ndotl * 0.62);
  float plateau = smoothstep(2.85, 3.72, vWorldPos.y);
  float cliff = 1.0 - smoothstep(0.12, 0.68, nGeo.y);
  float lip = smoothstep(0.08, 0.42, nGeo.y) * (1.0 - smoothstep(0.42, 0.78, nGeo.y));

  vec3 lit = albedo * (uAmbient * (0.72 + plateau * 0.22) + uMoonColor * wrap * (0.92 + plateau * 0.55));
  lit += uMoonColor * spec * (0.16 + plateau * 0.22);
  lit += vec3(0.72, 0.84, 1.0) * rim * (0.18 + plateau * 0.55 + lip * 0.7);
  lit *= 1.0 - cliff * 0.62;
  lit += albedo * plateau * ndotl * 0.22;
  lit *= vec3(0.9, 0.95, 1.04);

  float dist = length(uCamPos - vWorldPos);
  float fog = 1.0 - exp(-uFogDensity * uFogDensity * dist * dist);
  lit = mix(lit, uFogColor, clamp(fog, 0.0, 0.78));

  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
