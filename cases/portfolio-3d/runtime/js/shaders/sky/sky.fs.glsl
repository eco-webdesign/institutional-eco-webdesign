uniform mat4 projectionMatrix;
uniform float uTime, uMaria, uTravel;
uniform vec3 uNight, uHaze, uSun, uGlow;
uniform vec2 uPointer;
uniform vec4 uSize;
varying vec2 vUv;
#include "hash"
#include "noise"
#include "skyInclude"

float ridge(float x, float layer) {
  vec2 s = vec2(3.8*x+layer*8., 4.7*layer);
  return .065*mist(s) + .07*abs(noise2(s*1.8)-.5)
    + .022*mist(s*10.) + .006*noise2(s*80.);
}
void main(){
  float aspect = uSize.x*uSize.w;
  if(uMaria<.5){
    // A luz sai do campo em telas estreitas, sem reposicionamento artificial.
    vec2 uv = (vUv-.5)*vec2(aspect,1.);
    vec3 light = mat3(viewMatrix)*vec3(-.474,.302,-1.);
    vec2 center = .5*projectionMatrix[1][1]*light.xy/max(-light.z,.01);
    vec2 delta = (uv-center)*vec2(1.,1.02);
    float d = length(delta);
    vec3 sky = vec3(.004,.016,.035)+vec3(.002,.005,.009)*(1.-vUv.y);
    float scattering = exp(-d*d*9.4);
    sky += vec3(.044,.148,.270)*scattering;
    sky += vec3(.115,.172,.217)*exp(-d*7.7);
    sky += vec3(.12,.17,.22)*exp(-d*23.);
    float disk = 1.-smoothstep(.024,.033,length(mat2(.96,.09,.09,1.03)*delta));
    sky += vec3(.45,.33,.20)*disk;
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
