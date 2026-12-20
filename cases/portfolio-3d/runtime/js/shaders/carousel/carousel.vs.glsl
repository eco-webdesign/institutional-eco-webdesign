varying vec2 vUv;
void main(){
  vec2 p = position.xy;
  vUv = uv;
  gl_Position = vec4(p,0.,1.);
}
