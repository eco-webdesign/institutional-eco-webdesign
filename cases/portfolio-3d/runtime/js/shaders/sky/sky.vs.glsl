uniform float uPoytara, uAirTime;
uniform vec4 uSize;
varying vec2 vUv;
varying vec3 vGalaxy, vBand;
varying vec3 vPrimary, vHigh, vLow;
varying vec2 vMoon, vPlanetBounds;

// Enquadramento de repouso de animated-camera.js (60 graus, eixo da coluna).
// As coordenadas de composição são medidas em alturas de tela, com Y para baixo.
const float homeFocal = .8660254;
const vec3 homeEye = vec3(0.,0.,9.0714);

vec3 projectBody(vec2 center, float radius, float depth, vec2 metric,
                 mat3 rotation, vec3 translation) {
  vec2 xy = (center-.5*metric)*vec2(1.,-1.)/homeFocal;
  vec3 eye = rotation*vec3(xy,-1.) + translation/depth;
  float focal = .5*projectionMatrix[1][1]/max(-eye.z,.001);
  return vec3(.5*metric+eye.xy*vec2(1.,-1.)*focal, radius*focal/homeFocal);
}

void main(){
  vUv = uv;
  gl_Position = vec4(position.xy,1.,1.);
  vGalaxy = vBand = vPrimary = vHigh = vLow = vec3(0.);
  vMoon = vPlanetBounds = vec2(0.);
  if(uPoytara<.5) return;

  float aspect = uSize.x*uSize.w;
  float wide = smoothstep(.54,1.28,aspect);
  vec2 metric = vec2(aspect,1.);
  float span = min(1.,aspect);
  vec2 cs = normalize(vec2(1.,.0706));
  mat3 home = mat3(1.,0.,0., 0.,cs.x,-cs.y, 0.,cs.y,cs.x);
  mat3 rotation = mat3(viewMatrix)*home;
  vec3 translation = mat3(viewMatrix)*(homeEye-cameraPosition);

  // Céu a distância infinita. O raio volta ao enquadramento inicial pela
  // rotação inversa. A divisão de perspectiva acontece após a interpolação.
  vec3 ray = vec3(position.xy*metric/projectionMatrix[1][1],-1.)*rotation;
  vGalaxy = vec3(ray.xy*vec2(homeFocal/aspect,-homeFocal),-ray.z);

  // A correção de retrato pertence à composição de origem, antes de girar
  // a câmera. O eixo da galáxia e o disco usam a mesma direção de luz.
  vec3 light = vec3(-.474,.302,-1.)*home;
  vec2 anchor = light.xy*homeFocal/(-light.z);
  float compact = 1.-smoothstep(.55,1.24,aspect);
  anchor.x = mix(anchor.x,max(anchor.x,-.35*aspect),compact);
  vBand = vec3(anchor*vec2(1./aspect,-1.),wide);
  vec3 lamp = rotation*vec3(anchor/homeFocal,-1.);
  vMoon = .5*projectionMatrix[1][1]*lamp.xy/max(-lamp.z,.01);

  vec2 primary = mix(vec2(.773,.174),vec2(.87,.21),wide)*metric;
  vec2 high = mix(vec2(.552,.141),vec2(.714,.106),wide)*metric;
  vec2 low = mix(vec2(.936,.239),vec2(.953,.396),wide)*metric;
  float limit = mix(.073,.18,smoothstep(.84,1.64,aspect));
  float radius = min(aspect*mix(.146,.10,wide),limit);

  // O ponteiro já está na matriz da câmera. Só a órbita é local ao planeta.
  vec2 orbit = -cos(6.2831853*uAirTime/vec2(16.,21.)+vec2(0.,.48));
  high += span*orbit.x*vec2(.011,-.005);
  low += span*orbit.y*vec2(.008,-.004);
  vPrimary = projectBody(primary,radius,70.,metric,rotation,translation);
  vHigh = projectBody(high,.35*radius,96.,metric,rotation,translation);
  vLow = projectBody(low,.25*radius,83.,metric,rotation,translation);

  // Limites do brilho em vez de um corte fixo no meio da janela.
  vec2 leftBottom = vec2(-1.4,1.4);
  vec2 a = vPrimary.xy+leftBottom*vPrimary.z;
  vec2 b = vHigh.xy+leftBottom*vHigh.z;
  vec2 c = vLow.xy+leftBottom*vLow.z;
  vPlanetBounds = vec2(min(a.x,min(b.x,c.x)),max(a.y,max(b.y,c.y)));
}
