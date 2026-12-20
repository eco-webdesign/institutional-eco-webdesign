varying vec3 vWorld, vNormal, vLocal;
void main(){
  vLocal = position;
  vWorld = (modelMatrix*vec4(position,1.)).xyz;
  vNormal = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
