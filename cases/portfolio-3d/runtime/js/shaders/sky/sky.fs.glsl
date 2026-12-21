uniform vec3 uEcoBlue;
uniform float uPoytara, uAirTime;
uniform mat4 projectionMatrix;
uniform float uTime, uMaria, uTravel;
uniform vec3 uNight, uHaze, uSun, uGlow;
uniform vec2 uPointer;
uniform vec4 uSize;
varying vec2 vUv;
varying vec3 vGalaxy, vBand;
varying vec3 vPrimary, vHigh, vLow;
varying vec2 vMoon, vPlanetBounds;
#include "hash"
#include "noise"
#include "skyInclude"

uniform sampler2D uSkyMist, uSkyMineral;
uniform float uSkyLite;

// O mapa de rugosidade já está em memória. Uma leitura em escala menor
// decompõe as nuvens em filamentos sem carregar outro mapa.
float mineral(vec2 uv, float lod) {
  return clamp(.60+3.65*(textureLod(uSkyMineral,uv,lod).r-.82),.22,1.);
}

// A curva cruza as duas margens. A nuvem, a poeira e as estrelas têm o
// mesmo referencial móvel. Só a transição para o horizonte fica na janela.
vec3 milkyWay(float aspect) {
  vec2 pos = vGalaxy.xy/max(vGalaxy.z,.01)+.5;
  vec2 delta = pos-.5-vBand.xy;
  float wide = vBand.z;
  float x = pos.x-.5;
  float y = (delta.y+delta.x*(.22-.26*delta.x))*mix(.65,1.,wide);
  vec2 p = vec2(x*clamp(aspect,.66,2.2)+.17,y);
  float cloud = textureLod(uSkyMist,p*.89+vec2(.16,.33),0.).r;
  float ribs = textureLod(uSkyMist,p*vec2(2.3,4.1)+.35*cloud,0.).r;
  float grains = mineral(p*.72+vec2(.48,.25)+.05*cloud,uSkyLite);
  float wisps = .119*(cloud-.5)+.061*(ribs-.5)+.024*(grains-.6);
  float lane = y+wisps*smoothstep(.015,.15,abs(delta.x)*aspect);
  float band = exp(-lane*lane*47.);
  float core = exp(-lane*lane*345.);
  float dust = exp(-abs(lane+.014)*55.)*smoothstep(.28,.67,ribs);
  float density = smoothstep(.32,.74,.33*cloud+.27*ribs+.40*grains);
  vec3 haze = mix(vec3(.044,.039,.107),vec3(.024,.082,.145),cloud);
  // Um véu contínuo mantém a faixa legível também sob o halo da esquerda.
  float veil = mix(.18,.40,1.-smoothstep(.08,.41,pos.x));
  haze *= (band*.46+core*.74)*(1.-.68*dust)*(veil+.92*density);
  vec2 cell = vec2(x*aspect,pos.y)*mix(137.,104.,uSkyLite);
  vec2 id = floor(cell);
  float star = seed2(id);
  vec2 off = fract(cell)-.15-.7*vec2(seed2(id+51.),seed2(id-14.));
  float pin = exp(-dot(off,off)*mix(122.,60.,uSkyLite));
  float flecks = smoothstep(.72,1.,star)*pin*(.112+.40*density)*(.19+.81*band);
  float fade = smoothstep(.51,.61,vUv.y)*mix(.66,1.,smoothstep(.03,.25,abs(x)));
  return fade*(haze+vec3(.57,.78,1.)*flecks);
}

const float fullTurn = 6.2831853;

// Preserva as escalas da face inicial. No hemisfério oposto, completa um
// número inteiro de repetições de cada mapa para fechar a volta sem emenda.
vec2 planetUV(vec2 map, vec2 frequency, float back) {
  float tiles = floor(fullTurn*frequency.x+.5);
  return map*frequency+vec2(tiles*back,0.);
}

vec3 worldAlbedo(vec3 n, float seed, float lod, float front, float period) {
  vec2 axis = vec2(.927,.375);
  vec2 xy = mat2(axis.x,axis.y,-axis.y,axis.x)*n.xy;
  // A longitude e a curvatura das nuvens giram juntas no eixo inclinado.
  // O mesmo relógio das órbitas congela na pausa e com movimento reduzido.
  float longitude = atan(xy.x,max(.001,n.z))/fullTurn;
  float turn = fract(longitude+.25-fract(uAirTime/period))-.25;
  float back = smoothstep(.25,.75,turn);
  float localZ = length(vec2(xy.x,n.z))*cos(fullTurn*turn);
  vec2 map = vec2(fullTurn*(turn-back),asin(clamp(xy.y,-1.,1.))-.21*localZ);
  map += vec2(1.71,.43)*seed;
  float low = textureLod(uSkyMist,planetUV(map,vec2(.28,.43),back),0.).r-.5;
  float high = textureLod(uSkyMist,planetUV(map,vec2(.51,1.58),back)+.28*low,0.).r-.5;
  float stream = .14*low+.072*high;
  vec2 drift = vec2(map.x+.055*high,map.y+stream);
  float stone = mineral(planetUV(map,vec2(.31),back)+vec2(.48,.13)+.05*low,lod);
  float snow = mineral(planetUV(drift,vec2(.17,.48),back),lod);
  if(front<.5) {
    // Os dois corpos do fundo são rochosos, com albedos distintos.
    vec3 basalt = mix(vec3(.26,.34,.43),vec3(.08,.25,.34),step(1.,seed));
    return basalt*(.22+1.62*stone+.61*high)+vec3(.17,.23,.28)*snow*snow;
  }
  float ice = smoothstep(.46,.78,stone+.28*low+.14*high);
  float cloud = smoothstep(.53,.79,snow+.34*high+.22*low);
  if(uSkyLite<.5) {
    float curl = textureLod(uSkyMist,planetUV(drift,vec2(.9,4.9),back),0.).r-.5;
    float detail = mineral(planetUV(drift,vec2(.48,1.17),back)+.02*curl,lod);
    cloud = smoothstep(.10,.92,cloud+.77*curl+.76*(detail-.60));
    ice *= .55+.72*detail;
  }
  vec3 sea = mix(vec3(.004,.027,.096),vec3(.016,.091,.195),stone);
  vec3 land = mix(sea,vec3(.081,.28,.41)*(.41+stone),ice);
  return mix(land,vec3(.57,.81,.94),cloud*.78);
}

// p e raio em alturas da janela. Só os fragmentos dentro do disco consultam
// as texturas. A espessura do limbo depende da direção da luz da esquerda.
vec3 planet(vec3 sky, vec2 p, vec2 light, float radius, float seed, float front, float period) {
  vec2 q = p/radius;
  float r2 = dot(q,q);
  if(r2>1.96) return sky;
  float r = sqrt(r2);
  float aa = .85*uSize.w/radius;
  vec3 sun = normalize(vec3(normalize(light),-.19-.18*seed));
  float edge = max(0.,dot(q,sun.xy)/max(r,.001));
  float h = max(0.,r-1.);
  vec3 air = mix(vec3(.133,.42,.83),vec3(.10,.55,1.),front);
  float glow = (.038*exp(-h*10.)+.26*exp(-h*78.))*(1.-smoothstep(.20,.4,h));
  sky += air*glow*(.06+edge*edge)*mix(.47,1.,front);
  if(r>1.+aa) return sky;
  vec3 normal = vec3(q,sqrt(max(0.,1.-r2)));
  float cosine = dot(normal,sun);
  float direct = max(0.,cosine+.10)*smoothstep(-.11,.25,cosine);
  float lod = max(0.,log2(205.*uSize.w/radius));
  // A normal de iluminação e o limbo permanecem no referencial da luz.
  vec3 color = worldAlbedo(normal,seed,lod,front,period);
  float grazing = 1.-normal.z;
  float skyLight = smoothstep(-.7,.44,cosine);
  vec3 night = vec3(.0013,.004,.012)+vec3(.003,.011,.024)*skyLight;
  vec3 body = night+color*(.007+.027*skyLight+.65*direct)*vec3(.76,.94,1.);
  float rim = grazing*grazing;
  body += air*(.014+.26*skyLight)*rim;
  body += vec3(.39,.78,1.)*rim*rim*edge*.78;
  body = mix(vec3(.009,.023,.048),body,mix(.61,1.,front));
  return mix(body,sky,smoothstep(1.-aa,1.+aa,r));
}

vec3 poytaraSky(vec3 sky, float aspect, float transmission) {
  vec2 metric = vec2(aspect,1.);
  vec2 pos = vec2(vUv.x,1.-vUv.y)*metric;
  vec3 scene = sky;
  if(vUv.y>.51) scene += milkyWay(aspect)*transmission;
  if(pos.x>=vPlanetBounds.x && pos.y<=vPlanetBounds.y){
    vec2 light = vec2(vMoon.x,-vMoon.y)+.5*metric;
    // Períodos em segundos, independentes do deslocamento e do parallax.
    scene = planet(scene,pos-vHigh.xy,light-vHigh.xy,vHigh.z,.63,0.,384.);
    scene = planet(scene,pos-vLow.xy,light-vLow.xy,vLow.z,1.9,0.,456.);
    scene = planet(scene,pos-vPrimary.xy,light-vPrimary.xy,vPrimary.z,0.,1.,420.);
  }
  return mix(scene,sky,smoothstep(.32,.95,uTravel));
}

float ridge(float x, float layer) {
  vec2 s = vec2(3.8*x+layer*8., 4.7*layer);
  return .065*mist(s) + .07*abs(noise2(s*1.8)-.5)
    + .022*mist(s*10.) + .006*noise2(s*80.);
}
void main(){
  float aspect = uSize.x*uSize.w;
  if(uMaria<.5){
    vec2 uv = (vUv-.5)*vec2(aspect,1.);
    vec2 center = vMoon;
    if(uPoytara<.5){
      vec3 light = mat3(viewMatrix)*vec3(-.474,.302,-1.);
      center = .5*projectionMatrix[1][1]*light.xy/max(-light.z,.01);
    }
    float compact = uPoytara*(1.-smoothstep(.55,1.24,aspect));
    vec2 delta = (uv-center)*vec2(1.,1.02);
    delta *= 1.+.70*compact;
    float d = length(delta);
    vec3 sky = vec3(.004,.016,.035)+vec3(.002,.005,.009)*(1.-vUv.y);
    float scattering = exp(-d*d*9.4);
    // A dispersão leva o azul da ECO até o horizonte. O núcleo permanece claro.
    vec3 halo = mix(vec3(.044,.148,.270),uEcoBlue*.53,uPoytara);
    vec3 corona = mix(vec3(.115,.172,.217),uEcoBlue*.45+vec3(.028),uPoytara);
    vec3 core = mix(vec3(.12,.17,.22),uEcoBlue*.38+vec3(.09),uPoytara);
    sky += halo*scattering + corona*exp(-d*7.7) + core*exp(-d*23.);
    float disk = 1.-smoothstep(.024,.033,length(mat2(.96,.09,.09,1.03)*delta));
    sky += mix(vec3(.45,.33,.20),vec3(.49,.65,.78),uPoytara)*disk;
    if(uPoytara>.5 && uTravel<.95 && vUv.y>min(.51,1.-vPlanetBounds.y)){
      // A luz encobre a galáxia no disco e reduz o contraste no halo.
      sky = poytaraSky(sky,aspect,(1.-disk)*(1.-.66*scattering));
    }
    gl_FragColor = vec4(sky,1.);
    return;
  }
  vec2 p = vec2((vUv.x-.5)*aspect,vUv.y-.44)+uPointer*.009;
  float time = uTime*.018;
  vec3 col = atmosphere(p.y);
  float cloud = mist(vec2(p.x*3.+time,p.y*15.)+mist(3.2*p+time));
  float arc = .31+.084*sin(4.*p.x+time)+.16*p.x+.09*cloud;
  float curtain = mist(vec2(14.*p.x+time+p.y*.9,p.y*1.7));
  float ribbon = exp(-abs(p.y-arc)*(p.y>arc ? 11.:42.));
  col += uGlow*(.24*curtain*ribbon+.05*cloud*cloud);
  col += vec3(.65,.86,1.)*(stars(p,48.)+stars(p,98.)*.65)*smoothstep(.08,.36,p.y);
  float desktop = smoothstep(.51,1.05,aspect);
  float moonSide = mix(.356,.393,desktop);
  vec2 moon = vec2((1.-2.*uMaria)*moonSide*aspect,
    mix(.255,.332,desktop)+uMaria*.031*desktop);
  col += satellite((p-moon)/min(.059,.084*aspect));
  float sunset = exp(-2.*abs(p.x-moon.x)-16.*abs(p.y-.074));
  col += uSun*sunset*(.4+.75*cloud);
  for(int i=0;i<4;i++){
    float layer = float(i);
    float crest = ridge(p.x+layer*.004*uPointer.x,layer);
    float slope = (.73+.59*smoothstep(.1,.9,abs(p.x)));
    float edge = (.08+crest-.039*layer)*slope;
    float d = edge-p.y;
    float textureLight = .17*mist(vec2(p.x*20.+p.y*13.,p.y*8.));
    vec3 rock = (uHaze+uSun*sunset*.29)*(.54+textureLight)*exp(-.69*layer);
    rock += uHaze*.16*smoothstep(0.,.11,d);
    col = mix(col, rock, smoothstep(-.0015,.0015,d));
  }
  float bank = exp(-abs(p.y)*24.);
  col += bank*(uHaze*.29+uSun*sunset*.44)*cloud;
  gl_FragColor = vec4(max(col,uNight*.45),1.);
}
