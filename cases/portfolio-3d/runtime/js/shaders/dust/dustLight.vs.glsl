attribute float aSeed;
uniform float uTime, uMaria, uSide;
uniform sampler2D uField;
#include "textureBlend"
varying float vAltitude;
varying float vLight;
#include "dustMotion"
void main(){
  vAltitude = 0.;
  if(uMaria<.5){
    float weight;
    vec3 pos = windGrain(position,aSeed,uTime,weight);
    vec2 uv = terrainUV(pos.xz);
    float above = pos.y-altitude(textureLod(uField,uv,0.).r);
    float proximity = 1.-smoothstep(.04,3.,above);
    vLight = weight*proximity*smoothstep(-.08,.08,above);
    vAltitude = pos.y;
    gl_Position = vec4(uv*2.-1.,0.,1.);
    gl_PointSize = uSide*.05*mix(1.22,.83,proximity);
    if (vLight<.001) gl_Position.x=3.;
    return;
  }
  vec3 p = drift(position,aSeed,uTime);
  vLight = exp(-p.y*.8);
  gl_Position = vec4(p.xz/8.,0.,1.);
  gl_PointSize = 10.+20.*aSeed;
}
