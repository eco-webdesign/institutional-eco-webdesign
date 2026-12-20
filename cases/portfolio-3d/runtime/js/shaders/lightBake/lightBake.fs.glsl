uniform sampler2D uField;
#include "textureBlend"
uniform float uTexel;
varying vec2 vUv;
uniform float uMaria;
float heightAt(vec2 p){
  float y = textureLod(uField,p,0.).r;
  return uMaria<.5 ? altitude(y) : y*2.-.5;
}
void main(){
  vec2 d = vec2(uTexel,0.);
  float h = heightAt(vUv);
  vec2 xz = vec2(heightAt(vUv-d)-heightAt(vUv+d),heightAt(vUv-d.yx)-heightAt(vUv+d.yx));
  vec3 normal = normalize(vec3(xz.x,mix(80.,48.,uMaria)*uTexel,xz.y));
  float cover = 0.;
  for(int i=0; i<8; ++i){
    float a = .785398*float(i);
    vec2 dir = vec2(cos(a),sin(a));
    float rise = max((heightAt(vUv+dir*.007)-h)*4.,(heightAt(vUv+dir*.024)-h)*1.65);
    if(uMaria<.5) rise = max(rise,(heightAt(vUv+dir*.003)-h)*6.);
    cover += clamp(rise,0.,1.);
  }
  if(uMaria<.5){
    // Visibilidade da luz rasante a partir de cada texel. Só no bake.
    float obstruction = 0.;
    for(int i=0;i<20;i++){
      float distanceToSample = .09*pow(1.29,float(i));
      vec2 uv = vUv+normalize(vec2(-.47,-1.))*distanceToSample/span;
      obstruction = max(obstruction,(heightAt(uv)-h)/distanceToSample);
    }
    float shadow = smoothstep(.16,.46,obstruction);
    float access = (1.-.090*cover)*(1.-.41*shadow);
    gl_FragColor = vec4(.5+.5*normal,access);
    return;
  }
  gl_FragColor = vec4(.5+.5*normal,1.-.12*cover);
}
