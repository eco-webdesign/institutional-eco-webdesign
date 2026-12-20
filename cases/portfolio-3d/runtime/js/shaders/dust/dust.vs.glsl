attribute float aSeed;
uniform float uTime, uMaria;
uniform vec4 uSize;
varying float vFade;
#include "dustMotion"
void main(){
  if(uMaria<.5){
    float visibility;
    vec3 pos = windGrain(position,aSeed,uTime,visibility);
    vec4 eye = viewMatrix*vec4(pos,1.);
    gl_Position = projectionMatrix*eye;
    float z = max(.1,-eye.z);
    float soft = 1.-smoothstep(.75,4.25,z);
    float size = (.031+.015*aSeed)*(1.+soft*.66);
    gl_PointSize = clamp(size*uSize.y/max(.72,z),1.5,76.);
    float sun = max(0.,dot(normalize(pos-uDustEye),normalize(vec3(-.474,.302,-1.))));
    float scatter = 1.+3.6*pow(sun,24.);
    vFade = visibility*scatter*1.52*smoothstep(.60,1.5,z)*(1.-.80*soft);
    return;
  }
  vec3 p = drift(position,aSeed,uTime);
  vec4 view = viewMatrix*vec4(p,1.);
  gl_Position = projectionMatrix*view;
  gl_PointSize = clamp((.018+.11*pow(aSeed,4.))*uSize.y/max(-view.z,1.),1.,32.);
  vFade = smoothstep(.4,3.,-view.z)*(.42+.32*sin(uTime*.85+position.z));
}
