varying vec2 vIndex;
uniform sampler2D uPrevious;
uniform vec3 uLamp;
uniform float uTime,uDt,uInit;
#include "hash"
#include "simplex34"
void main(){
  float id = seed2(vIndex);
  float t = uTime*.17;
  float phase = 6.283*id+t*(.45+id);
  float r = .8+seed2(vIndex+73.)*4.;
  vec3 target = vec3(r*cos(phase), .35+3.1*seed2(vIndex-1.),r*.67*sin(phase));
  target.y += .55*simplex4(target*.8,t);
  target.xz += vec2(.35*sin(2.*phase),.28*cos(3.*phase));
  if(id<.075) target = vec3(uLamp.x,.95,uLamp.z)+target*.21;
  vec3 prev = texture2D(uPrevious,vIndex).xyz;
  vec3 encoded = target/12.+.5;
  gl_FragColor = vec4(mix(prev,encoded,max(uInit,1.-exp(-3.4*uDt))),id);
}
