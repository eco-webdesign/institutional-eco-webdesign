uniform sampler2D uPositions;
varying float vEnergy;
void main(){
  vec3 p = (texture2D(uPositions,uv).xyz-.5)*12.;
  gl_Position = vec4(p.xz/8.,0.,1.);
  vEnergy = exp(-abs(p.y-.65)*1.6);
  gl_PointSize = 15.+10.*p.y;
}
