varying float vLight, vAltitude;
uniform float uMaria, uSide;
uniform sampler2D uField;
#include "textureBlend"
void main(){
  vec2 p = gl_PointCoord*2.-1.;
  if(uMaria<.5){
    // A pedra do alto de um degrau não clareia o fundo do vale.
    float h = altitude(textureLod(uField,gl_FragCoord.xy/uSide,0.).r);
    float gap = vAltitude-h;
    float attenuation = smoothstep(-.10,.06,gap)*(1.-smoothstep(.1,3.,gap));
    float d = dot(p,p);
    float spot = exp(-3.8*d)*(1.-smoothstep(.65,1.,d));
    gl_FragColor = vec4(vec3(1.),vLight*spot*attenuation);
    return;
  }
  gl_FragColor = vec4(vec3(.07),vLight*exp(-5.*dot(p,p)));
}
