uniform sampler2D uScene, uBloom, uMist, uGrain;
uniform float uTime, uCover, uBloomAmount;
uniform vec3 uGlow;
uniform vec4 uSize;
varying vec2 vUv;
#include "tonemap"

uniform float uShowcase, uMaria, uArrival, uLuma, uTravel, uVelocity;
uniform sampler2D uErosion, uDots;
vec3 exposeAt(vec2 uv){
  vec3 source = texture2D(uScene,uv).rgb;
  vec3 halo = texture2D(uBloom,uv).rgb;
  return source+halo*uBloomAmount;
}
uniform float uPage, uAirTime;
vec3 backdrop(vec2 uv) {
  // Dois campos em profundidades diferentes passam atrás dos blocos.
  float aspect = uSize.x/uSize.y;
  vec2 p = (uv-.5)*vec2(aspect,1.);
  vec2 pan = vec2(.007*uAirTime, .011*uAirTime-.045*uPage);
  float tide = texture2D(uMist,p*.33+pan+vec2(.39,.74)).r;
  float curl = texture2D(uMist,p.yx*.46-pan.yx*.56).r;
  float bank = smoothstep(.438,.665,mix(tide,curl,.27));
  vec3 petrol = mix(vec3(.045,.216,.27),vec3(.086,.348,.409),curl);
  vec3 ink = mix(vec3(.065),petrol,bank);
  float dots = texture2D(uDots,(uv-.5)*vec2(aspect,1.)*32.).r;
  float grain = texture2D(uGrain,gl_FragCoord.xy/128.).r-.5;
  ink *= 1.-.48*dot(uv-.5,uv-.5);
  ink += grain*.018+dots*(.11+.08*sin(3.*uAirTime+28.*curl));
  // A transição inteira trabalha em luz linear até a composição final.
  return pow((max(ink,.041)+.055)/1.055,vec3(2.4));
}

vec3 lens(vec2 uv, float spread, float scatter, float jitter) {
  vec2 p = uv-.5;
  vec2 metric = p*vec2(min(uSize.x/uSize.y,1.8),1.);
  vec2 ray = p*(.19+2.18*dot(metric,metric))*spread;
  vec3 light = vec3(0.), weights = vec3(0.);
  // Amostragem contínua no espectro com desvio maior nas extremidades
  // do quadro. O ruído azul desfaz as cópias visíveis das letras.
  for (int i=0;i<11;i++) {
    float wave = (float(i)+jitter)/11.;
    vec3 weight = max(vec3(0.),1.-abs(vec3(.23,.48,.74)-wave)*1.84);
    vec2 offset = (wave-.61)*ray + (fract(wave*7.53)-.5)*scatter*vec2(.18,1.);
    vec2 at = clamp(uv+offset,vec2(0.),vec2(1.));
    light += texture2D(uScene,at).rgb*weight;
    weights += weight;
  }
  vec3 film = light/weights;
  float energy = dot(film,vec3(.21,.72,.07));
  film = mix(film,vec3(energy),.19);
  float warm = smoothstep(.015,.245,length(ray));
  return film*mix(vec3(1.),vec3(1.23,.66,.47),warm);
}

vec3 curtain(vec2 uv, vec3 source) {
  float t = uCover;
  float aspect = uSize.x/uSize.y;
  vec2 sheet = vec2((uv.x-.5)*aspect,uv.y);
  float rise = 2.38*t-.633+.154*smoothstep(.42,.75,t);
  vec2 scroll = vec2(0.,rise*.51);
  vec3 mask = texture2D(uErosion,sheet-scroll+vec2(.5,.06)).rgb;
  float wave = (mask.b-.32)*.36 + (mask.r-.397)*.159;
  float edge = uv.y-rise+.20*sheet.x+wave;
  float grit = texture2D(uGrain,gl_FragCoord.xy/128.).r;
  float open = smoothstep(-.102,.09,edge+.055*(grit-.5));
  vec3 paper = backdrop(uv+vec2(0.,.31*(1.-t)*(1.-t)));
  if(open<=0.) return paper;
  float contact = 1.-smoothstep(0.,.87,abs(edge));
  float pulse = 1.+.20*uVelocity;
  float bend = clamp(t*1.26+(t-.50)*(uv.y-.5)*1.52,0.,1.);
  float power = smoothstep(.06,.48,t);
  float dispersion = min(.96,3.54*pow(bend,4.1))*pulse;
  float lift = .425*t*t;
  float jump = (mask.g-.38)*.029*contact*pulse*power;
  vec2 at = uv-vec2(0.,lift+jump);
  vec3 refracted = lens(at,dispersion,(.004+.049*contact)*power,grit);
  vec3 glow = texture2D(uBloom,at).rgb;
  // O halo se espalha sobre a tipografia escura do vídeo.
  vec2 off = vec2(.012,.019);
  vec3 spill = texture2D(uBloom,at+off).rgb + texture2D(uBloom,at-off).rgb;
  spill += texture2D(uBloom,at+vec2(off.x,-off.y)).rgb+texture2D(uBloom,at+vec2(-off.x,off.y)).rgb;
  glow = mix(glow,spill*.25,.75);
  refracted = refracted*.75 + glow*.27 + vec3(.124,.125,.129)*uLuma;
  refracted += vec3(.122,.105,.093)*smoothstep(.06,.62,glow.r);
  refracted *= 1.-.18*smoothstep(.1,.27,length(uv-.5))*power;
  vec3 scene = mix(source,refracted,smoothstep(.012,.25,t));
  return mix(paper,scene,open);
}
void main(){
  if(uMaria<.5){
    if(uCover>=1.){
      gl_FragColor = vec4(grade(backdrop(vUv)),1.);
      return;
    }
    if (uShowcase>.5) {
      vec4 device = texture2D(uScene,vUv);
      vec3 paper = backdrop(vUv);
      vec3 content = paper*(1.-device.a)+device.rgb;
      float plane = vUv.y+.2*(vUv.x-.5)*uSize.x/uSize.y;
      vec3 cut = texture2D(uErosion,vUv-vec2(0.,uCover)).rgb;
      float smoke = 2.38*uCover-.633-plane-.16*(cut.r-.397)-.36*(cut.b-.32);
      gl_FragColor = vec4(grade(mix(content,paper,smoothstep(-.092,.093,smoke))),1.);
      return;
    }
    vec2 p = vUv-.5;
    float vignette = 1.-.91*smoothstep(.12,.52,dot(p,p));
    vec3 hdr = exposeAt(vUv);
    float near = smoothstep(.43,.97,uTravel);
    hdr += near*vec3(.119,.129,.145)*uLuma;
    vec3 glow = texture2D(uBloom,vUv).rgb;
    hdr = mix(hdr,hdr*.745+.31*glow+.063*smoothstep(.09,.6,glow),near*step(.001,uBloomAmount));
    float start = smoothstep(.88,4.7,uTime);
    float air = smoothstep(-.12,.28,p.y);
    hdr *= mix(vec3(1.),mix(vec3(.25,.45,.66),vec3(1.),start),air);
    hdr = mix(vec3(.003),hdr,uArrival);
    float wide = 1.-smoothstep(.015,.074,dot(p-vec2(.034,.13),p-vec2(.034,.13)));
    hdr += wide*vec3(.008,.016,.026)*uArrival*(1.-smoothstep(.04,.49,uCover));
    float vignetteNear = 1.-.84*smoothstep(.12,.50,dot(p,p));
    vec3 scene = grade(hdr*vignette)*mix(1.,.95*vignetteNear,.72*near);
    if(uCover>.001) {
      vec3 transition = grade(curtain(vUv,hdr));
      transition *= mix(.95*vignetteNear,1.,smoothstep(.44,.82,uCover));
      scene = mix(scene,transition,smoothstep(0.,.12,uCover));
    }
    float grain = texture2D(uGrain,gl_FragCoord.xy/256.).r-.5;
    gl_FragColor = vec4(scene+.014*grain,1.);
    return;
  }
  vec2 centered = vUv-.5;
  float cloud = texture2D(uMist,vUv*vec2(.88,1.2)+vec2(uTime*.014,0.)).r;
  float front = (1.52*uCover-vUv.y-.28)+.39*(cloud-.5);
  float mask = smoothstep(-.16,.16,front);
  vec2 q = vUv + centered*.042*mask*(1.-mask);
  vec3 rgb = texture2D(uScene,q).rgb+texture2D(uBloom,q).rgb*uBloomAmount;
  rgb *= 1.-.82*dot(centered,centered);
  float grain = texture2D(uGrain,gl_FragCoord.xy/256.).r-.5;
  vec3 haze = vec3(.002,.006,.009)+uGlow*.035*cloud*cloud;
  rgb = mix(rgb,haze,mask);
  gl_FragColor = vec4(grade(rgb)+grain*.019,1.);
}
