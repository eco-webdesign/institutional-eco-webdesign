varying vec2 vField;
uniform sampler2D uRock;
uniform float uMaria;
#include "hash"
#include "noise"

#include "textureBlend"
uniform float uFieldSize;

// Um perfil assimétrico em volta do eixo do pedestal. Os cortes na
// crista pertencem à encosta. A planície recebe apenas o mapa de pedra.
float foundation(vec2 p) {
  float floorY = -4.+3.4*smoothstep(0.,20.,length(p-valleyCenter));
  float radius = length(p);
  if (radius>4.4) return floorY;
  float angle = atan(p.y,p.x+.00001);
  float notch = exp(-abs(p.x+.61+.04*p.y)*8.)*smoothstep(1.,1.55,p.y);
  float lip = 2.18+.092*cos(3.*angle+.55)+.117*sin(5.*angle-.2)
            +.055*sin(9.*angle+1.34)+.032*cos(15.*angle);
  lip += .105*(noise2(3.4*p)-.5)-.26*notch;
  // Uma fratura mais funda deixa à mostra a bancada sob a quina esquerda.
  float joint = p.x+.59+.06*(p.y-1.5)+.045*(noise2(p*3.)-.5);
  float west = 1.-smoothstep(-.045,.035,joint);
  float front = smoothstep(.54,1.36,p.y);
  lip += .11*west-.115*front+.15*smoothstep(.56,1.24,p.x)*front;
  lip += .094*smoothstep(1.52,2.26,p.x)-.10*west*(1.-front);
  float edge = radius-lip;
  float stepZ = p.y+.076*(noise2(p*3.8)-.5)-.044*p.x;
  float split = west*smoothstep(1.06,1.14,stepZ);
  edge += .12*exp(-abs(joint)*16.)*front;
  // O ressalto avança na diagonal e se desfaz na rampa de cascalho.
  float shoulder = max(p.y-1.66+.105*p.x,-p.x-1.97+.12*p.y);
  edge = mix(edge,min(edge,shoulder),west*front*.86);
  float cliff = 1.-smoothstep(-.06,.76,edge);
  // Quatro estratos inclinados, com pequenas plataformas entre as faces.
  float bands = 4.*cliff+.34*sin(3.*angle+1.)*sin(3.14159*cliff);
  float shelf = (floor(bands)+smoothstep(.27,.97,fract(bands)))*.25;
  float profile = mix(cliff,shelf,.6);
  float top = -1.30+.065*(noise2(p*1.4)-.5)+.044*(noise2(p*3.2)-.5);
  top += .011+.055*west*smoothstep(-.45,.79,p.y)-.241*split;
  top += .095*split*smoothstep(.72,1.61,-p.x);
  top -= .08*exp(-abs(joint)*15.)*front;
  float gravel = max(noise2(4.8*p)-.38,0.)+.4*max(noise2(7.9*p)-.5,0.);
  float apron = 1.-clamp((edge-.35)/1.08,0.,1.);
  float skirt = (.69+.21*gravel)*apron*apron;
  return floorY+max(skirt,(top-floorY)*profile);
}

void relief(vec2 field) {
  vec2 center = (field-.5)*span+valleyCenter;
  // Um único ladrilho de cinco metros para os três canais do material.
  vec2 uv = rockUV(field);
  float y = foundation(center)+.9*(texture2D(uRock,uv).r-.5);
  // Normais do relevo completo em espaço de mundo. Os canais GBA
  // conservam a inclinação na resolução do campo, inclusive nos mipmaps.
  vec2 slope = vec2(dFdx(y),dFdy(y))*(uFieldSize/span);
  vec3 n = normalize(vec3(-slope.x,1.,-slope.y));
  gl_FragColor = vec4((y+5.)/6.,n*.5+.5);
}

void main(){
  if(uMaria<.5){
    relief(vField*.5+.5);
    return;
  }
  vec2 p = vField*12.;
  float broad = texture2D(uRock,p*.127).r;
  float small = texture2D(uRock,p*.415+.2).r;
  float grain = texture2D(uRock,p*.89).r;
  float rock = broad*.48+small*.34+grain*.18;
  float split = abs(mist(p*1.15)-.48);
  float radius = length(p*vec2(.87,1.28))+.52*(broad-.5)+.32*noise2(p*1.8);
  float island = 1.-smoothstep(1.38,2.29+uMaria*.21,radius);
  float bank = smoothstep(2.1,5.2,abs(p.x)+1.7*noise2(p*.68)+p.y*.28);
  float shelf = smoothstep(2.7,5.6,p.y+1.1*noise2(p));
  float height = -.45 + max(bank,shelf)*(.52+rock*.82);
  height = mix(height,.72+(rock-.5)*.73-.1*exp(-65.*split),island);
  height = mix(-.45,height,smoothstep(-9.,-3.,p.y));
  gl_FragColor = vec4(clamp(height*.5+.25,0.,1.),rock,island,1.);
}
