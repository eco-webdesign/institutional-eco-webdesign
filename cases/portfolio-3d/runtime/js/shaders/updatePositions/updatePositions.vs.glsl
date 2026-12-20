varying vec2 vIndex;
void main(){
  vIndex = uv;
  gl_Position = vec4(position.xy,0.,1.);
}
