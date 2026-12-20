varying vec2 vField;
void main() {
  vField = uv*2.-1.;
  gl_Position = vec4(position.xy,0.,1.);
}
