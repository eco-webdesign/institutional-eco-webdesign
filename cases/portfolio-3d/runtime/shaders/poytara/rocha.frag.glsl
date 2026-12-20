uniform sampler2D uCol;
uniform sampler2D uRough;
uniform sampler2D uHeight;
uniform sampler2D uNormal;
uniform vec3 uMoonDir;
uniform vec3 uMoonColor;
uniform vec3 uFillColor;
uniform vec3 uAmbient;
uniform vec3 uCamPos;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform float uScale;
varying vec3 vWorldPos;
varying vec3 vWorldNormal;

vec3 axisWeights(vec3 n) {
  vec3 w = pow(abs(n), vec3(4.2));
  return w / max(w.x + w.y + w.z, 0.0001);
}

vec3 sampleAxes(sampler2D tex, vec3 p, vec3 w, float scale) {
  vec3 cx = texture2D(tex, p.zy * scale).rgb;
  vec3 cy = texture2D(tex, p.xz * scale).rgb;
  vec3 cz = texture2D(tex, p.xy * scale).rgb;
  return cx * w.x + cy * w.y + cz * w.z;
}

float sampleAxesR(sampler2D tex, vec3 p, vec3 w, float scale) {
  float cx = texture2D(tex, p.zy * scale).r;
  float cy = texture2D(tex, p.xz * scale).r;
  float cz = texture2D(tex, p.xy * scale).r;
  return cx * w.x + cy * w.y + cz * w.z;
}

void main() {
  vec3 nGeo = normalize(vWorldNormal);
  vec3 w = axisWeights(nGeo);
  vec3 nMap = sampleAxes(uNormal, vWorldPos, w, uScale) * 2.0 - 1.0;
  vec3 n = normalize(
    nGeo
    + vec3(nMap.x, nMap.z, nMap.y) * 1.85
  );

  vec3 albedo = sampleAxes(uCol, vWorldPos, w, uScale);
  albedo = pow(max(albedo, vec3(0.0)), vec3(0.92));
  albedo *= vec3(0.96, 1.22, 1.78);

  float rough = sampleAxesR(uRough, vWorldPos, w, uScale);
  float height = sampleAxesR(uHeight, vWorldPos, w, uScale * 0.5);
  float plate = smoothstep(0.4, 0.6, height);
  float crack = (1.0 - smoothstep(0.34, 0.5, height)) * 1.05;
  float strata = 0.5 + 0.5 * sin(vWorldPos.y * 14.0 + height * 6.0);
  albedo *= 0.7 + plate * 0.4;
  albedo *= 1.0 - crack * 0.58;
  albedo *= 0.92 + strata * 0.08;

  vec3 moonDir = normalize(uMoonDir);
  vec3 viewDir = normalize(uCamPos - vWorldPos);
  float wrap = clamp(dot(n, moonDir) * 0.74 + 0.18, 0.0, 1.0);
  float hemi = n.y * 0.5 + 0.5;
  vec3 halfDir = normalize(moonDir + viewDir);
  float spec = pow(max(dot(n, halfDir), 0.0), mix(14.0, 42.0, 1.0 - rough));
  spec *= (1.0 - rough) * 0.22 + 0.02;
  float slope = 1.0 - clamp(nGeo.y, 0.0, 1.0);

  vec3 lit = albedo * (uAmbient * (0.58 + hemi * 0.46) + uMoonColor * wrap * 1.22);
  lit += uFillColor * albedo * (0.08 + slope * 0.05);
  lit += uMoonColor * spec * (1.0 - crack * 0.45);
  lit *= 1.0 - slope * 0.5;
  lit *= 1.0 - crack * 0.16;

  float dist = length(uCamPos - vWorldPos);
  float fog = 1.0 - exp(-uFogDensity * dist);
  lit = mix(lit, uFogColor, clamp(fog, 0.0, 0.92));

  gl_FragColor = vec4(lit, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
