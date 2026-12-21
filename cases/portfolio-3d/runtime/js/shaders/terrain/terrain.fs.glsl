uniform sampler2D uDiffuse, uRough, uBaked, uField, uSparkMap;
uniform vec3 uEcoBlue;
uniform float uPoytara;
uniform vec3 uHaze, uGlow, uSun, uLamp;
uniform float uMaria, uTime;
varying vec3 vWorld;
varying vec2 vField;
#include "textureBlend"
#include "airFog"

uniform float uTravel, uOpen, uLampPower, uLuma;

#include "hash"
#include "noise"
// Cor e rugosidade têm o mesmo registro. A projeção lateral entra
// aos poucos nas faces que se afastam do plano horizontal.
vec3 splitStone(sampler2D map, vec3 normal) {
  vec2 uv = rockUV(vField);
  vec3 p = vec3(uv.x,(vWorld.y+1.)*tiles/span,uv.y);
  vec3 a = abs(normal);
  vec3 w = a*a;
  w *= w;
  w /= max(.001,w.x+w.y+w.z);
  float wallMix = smoothstep(.25,.40,1.-a.y);
  vec3 planar = texture2D(map,p.xz).rgb;
  vec3 edge = texture2D(map,p.zy).rgb*w.x+texture2D(map,p.xy).rgb*w.z;
  return planar + wallMix*(edge-planar*(1.-w.y));
}
vec3 lunarSurface(){
  vec4 field = texture2D(uBaked,vField);
  vec3 facet = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  // A face do triângulo escolhe os planos de projeção. A normal fina
  // movimenta a luz sem fazer a textura saltar de um plano para outro.
  vec3 slope = texture2D(uField,vField).gba*2.-1.;
  vec2 microUV = vField*tiles;
  vec3 micro = textureGrad(uField,fract(microUV),dFdx(microUV),dFdy(microUV)).gba*2.-1.;
  vec3 n = normalize(slope+.55*micro);
  vec3 eye = cameraPosition-vWorld;
  float range = length(eye);
  vec3 view = eye/range;
  vec3 tex = splitStone(uDiffuse,facet);
  float albedo = dot(tex,vec3(.25,.65,.10));
  float rough = splitStone(uRough,facet).r;
  float crown = smoothstep(-1.78,-1.22,vWorld.y)*(1.-smoothstep(2.,2.6,length(vWorld.xz)));
  vec3 key = normalize(vec3(-.47,.29,-1.));
  float diffuse = max(dot(n,key),0.);
  float f = 1.-clamp(dot(n,view),0.,1.);
  float spec = pow(max(0.,dot(normalize(key+view),n)),mix(65.,9.,rough));
  float occlusion = field.a;
  float facing = .22+.78*max(n.y,0.);
  float value = (.005+albedo)*(.44*facing+1.18*diffuse+.11*f*f);
  value *= .87+1.35*max(0.,.86-rough);
  value += .013*spec;
  float shade = 1.-.45*exp(-dot(vWorld.xz,vWorld.xz)*1.18);
  vec3 keyColor = mix(vec3(.49,.89,1.40),vec3(.16)+2.4*uEcoBlue,uPoytara);
  vec3 base = keyColor*value*shade*occlusion;
  // Reflexo suave da tela sobre a crista.
  vec2 d = vWorld.xz-vec2(-.035,-.58);
  float bounce = exp(-dot(d,d)*1.06)*(.65+.35*uOpen)*(.73+.63*uLuma);
  float skyView = smoothstep(.21,.91,abs(facet.y));
  float screenLight = bounce*(.303+2.35*albedo)*(.18+.82*facing)*(.32+1.02*occlusion);
  vec3 spill = mix(vec3(.58,.75,1.),vec3(.11)+1.55*uEcoBlue,uPoytara);
  base += mix(spill,vec3(.91,.96,1.),smoothstep(.11,.63,screenLight))
    *screenLight*(.49+.51*skyView);
  // Reflexo da tela visto em ângulo mais alto durante a aproximação.
  vec3 towardScreen = normalize(vec3(-.42,1.94,-1.05)-vWorld);
  float reflected = max(0.,dot(n,normalize(view+towardScreen)));
  float sheen = pow(reflected,mix(62.,15.,rough));
  base += vec3(.42,.46,.49)*bounce*sheen*skyView*smoothstep(.02,.26,uTravel);
  base += mix(vec3(.035,.065,.115),.21*uEcoBlue,uPoytara)*crown*(.32+.68*facing)*occlusion;
  // A lanterna é uma fonte local. O relevo decide quais faces recebem
  // luz difusa e quais devolvem um reflexo especular em direção ao olho.
  vec3 toLamp = uLamp-vWorld;
  float dist2 = dot(toLamp,toLamp);
  vec3 direction = toLamp*inversesqrt(max(dist2,.0001));
  float incident = max(dot(n,direction),0.);
  float reflection = max(0.,dot(reflect(-direction,n),view));
  float shine = pow(reflection,mix(44.,5.,rough))*(1.-.52*rough);
  float falloff = max(0.,1.-dist2*.184);
  float lampIncoming = uLampPower*falloff*falloff/(1.+.55*dist2);
  float ledge = 1.-smoothstep(.26,.8,abs(facet.y));
  float lamp = lampIncoming*((.21+12.*albedo)*(.11+.89*incident)+.69*shine);
  float under = smoothstep(.25,1.24,toLamp.y);
  lamp += lampIncoming*under*(.068+2.16*albedo);
  // Encostas íngremes recebem luz rasante que destaca as arestas.
  lamp *= mix(1.,(.24+1.85*incident)*(.53+.88*occlusion),ledge);

  // Leitura nas coordenadas do mapa de alturas. O mapa tem fundo preto
  // e acumula apenas a energia dos grãos que alcançam esta parte da pedra.
  float dustIncoming = texture2D(uSparkMap,vField).r;
  float speck = dustIncoming*(.066+.97*albedo)*(.24+.76*facing);
  // Compensação de luminância da luz azul. Os grãos conservam um centro claro.
  vec3 lampColor = mix(vec3(.79,.88,1.),2.7*uEcoBlue,uPoytara);
  vec3 speckColor = mix(vec3(.79,.88,1.),lampColor,.55*uPoytara);
  vec3 local = (lampColor*lamp+speckColor*speck)*(.48+.52*occlusion);
  float haze = smoothstep(3.,26.,range);
  vec2 wind = vec2(1.,.35)*uTime*.20;
  float cloud = mist(vWorld.xz*vec2(.52,.86)-wind*.4+vWorld.y*.13);
  float low = smoothstep(1.,3.6,-vWorld.y);
  float veil = cloud*cloud*low;
  float left = exp(-.045*pow(abs(vWorld.x+4.),2.));
  vec3 ambient = vec3(.014,.035,.067)+left*vec3(.006,.020,.039);
  ambient = mix(ambient,vec3(.005,.007,.012)+uEcoBlue*(.099+.069*left),uPoytara);
  vec3 ground = mix(base,ambient,.45*haze) + ambient*(.095+veil*(.64+.57*left));
  float shaft = exp(-pow(abs(vWorld.x+.46*range)*.13,2.));
  ground += mix(vec3(.029,.079,.142),.265*uEcoBlue,uPoytara)*shaft*smoothstep(10.,26.,range);
  float wall = (1.-smoothstep(2.28,3.56,length(vWorld.xz)))*(1.-smoothstep(-2.,-1.28,vWorld.y));
  float minerals = clamp(.62+albedo*10.5+(.81-rough),.44,1.56);
  vec3 scattering = vec3(.010,.015,.022)*max(0.,-n.x)*wall;
  // Preenchimento frio nas encostas à direita e névoa baixa levada pelo vento.
  float right = smoothstep(1.,8.,vWorld.x);
  float drift = mist(vWorld.xz*vec2(.49,.26)-wind*vec2(1.6,.65)+vWorld.y*.19);
  float wisp = smoothstep(.31,.69,drift);
  ground *= 1.-.29*low*(1.-haze);
  ground += vec3(.003,.010,.020)*right*smoothstep(7.,15.,range);
  vec3 air = vec3(.011,.018,.027)*wisp*(low*.55+wall*.59)*(1.-haze);
  float benchLight = (1.-wall)*low*smoothstep(.18,.72,n.y)*(1.-.52*haze);
  ground += vec3(.009,.016,.022)*benchLight*(.65+.35*left)*occlusion;
  vec3 surface = ground*(1.-.49*wall)*minerals+air+scattering;
  surface += wall*vec3(.004,.007,.011)*(.38+.62*max(0.,-n.x))*minerals;
  // A luz do céu alcança as lajes abertas. As fendas e faces de
  // baixo recebem menos preenchimento, sobretudo no fundo do vale.
  float sheltered = 1.-smoothstep(.24,.96,occlusion);
  float valley = low*(1.-haze);
  float shaded = .92-.29*valley+left*(.12-.30*valley);
  shaded += (.36*valley-.12)*right;
  float ridge = .97-.23*ledge-.29*sheltered+.23*occlusion;
  float top = smoothstep(-1.84,-1.18,vWorld.y)*(1.-smoothstep(1.9,2.65,length(vWorld.xz)));
  float side = smoothstep(-.81,.56,vWorld.x);
  float falloffWall = (.51+.62*side)*(.76+.38*occlusion);
  float light = mix(shaded*ridge,falloffWall,wall);
  float rim = smoothstep(-2.03,-1.47,vWorld.y)*(1.-smoothstep(2.16,2.66,length(vWorld.xz)));
  light = mix(light,.76+.28*occlusion,top);
  light *= 1.-(.46-.39*side)*rim*(1.-skyView);
  surface += vec3(.006,.009,.013)*rim*(1.-skyView)*(.44+.56*side);
  return surface*light*vec3(.94,1.,1.045)+local*(1.-.38*haze)*clamp(minerals,.52,1.43);
}
void main(){
  if(uMaria<.5){
    gl_FragColor = vec4(lunarSurface(),1.);
    return;
  }
  if(vWorld.y<.01) discard;
  vec4 baked = texture2D(uBaked,vField);
  vec3 n = normalize(baked.xyz*2.-1.);
  vec3 v = normalize(cameraPosition-vWorld);
  vec3 l = normalize(vec3(1.-2.*uMaria,.52,-1.));
  vec3 p = vWorld*.44;
  vec3 albedo = strata(uDiffuse,p,n);
  float roughness = strata(uRough,p,n).r;
  vec4 field = texture2D(uField,vField);
  float shade = max(.04,dot(n,l));
  float wet = 1.-smoothstep(0.,.34,vWorld.y);
  float gloss = pow(max(0.,dot(n,normalize(l+v))),mix(78.,18.,roughness));
  float rim = pow(1.-max(0.,dot(n,v)),3.);
  vec3 base = (.03+albedo)*(.19*uGlow+uSun*shade*1.85);
  float lamp = exp(-dot(vWorld.xz-uLamp.xz,vWorld.xz-uLamp.xz)*.82);
  float rings = exp(-abs(length(vWorld.xz*vec2(.88,1.25))-1.5)*5.);
  float caustic = sin(18.*field.g+uTime*.52+vWorld.z*3.);
  float reflection = texture2D(uSparkMap,vWorld.xz/16.+.5).r;
  float intensity = lamp*.42+(.5+.15*caustic)*rings+.9*reflection;
  vec3 light = uGlow*intensity*(.035+1.65*albedo+.22*rim);
  vec3 color = (base+light+uSun*gloss*(.45+wet)+rim*uHaze*.19)*pow(baked.a,2.);
  color *= 1.-.68*exp(-dot(vWorld.xz,vWorld.xz)*1.5);
  gl_FragColor = vec4(aerial(color,vWorld,cameraPosition),1.);
}
