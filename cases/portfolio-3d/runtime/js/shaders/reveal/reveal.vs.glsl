varying vec2 vUv;
void main(){
  vUv = uv;
  vec3 p = position;
  gl_Position = vec4(p.xy,0.,1.);
}
