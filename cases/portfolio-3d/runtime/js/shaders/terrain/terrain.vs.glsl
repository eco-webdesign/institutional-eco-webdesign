uniform sampler2D uField;
uniform float uMaria;
varying vec3 vWorld;
varying vec2 vField;
#include "textureBlend"
void main(){
  vField = uv;
  vec2 xz = (uv-.5)*24.;
  if (uMaria<.5) xz = (uv-.5)*span+valleyCenter;
  float sampleY = textureLod(uField,uv,0.).r;
  float y = uMaria<.5 ? altitude(sampleY) : sampleY*2.-.5;
  vWorld = vec3(xz.x,y,xz.y);
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
