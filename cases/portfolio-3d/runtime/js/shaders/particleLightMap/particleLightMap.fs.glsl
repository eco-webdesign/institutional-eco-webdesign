varying float vEnergy;
void main(){
  vec2 d = gl_PointCoord-.5;
  gl_FragColor = vec4(vec3(vEnergy*.18),exp(-22.*dot(d,d)));
}
