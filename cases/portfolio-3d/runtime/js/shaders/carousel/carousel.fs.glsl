varying vec2 vUv;
uniform sampler2D uImage;
uniform float uVelocity;
uniform vec2 uFit, uScreen;
void main() {
  // A curvatura acompanha toda a faixa, sem reiniciar entre cartões.
  float screenX = (uScreen.x+vUv.x*uScreen.y)*2.-1.;
  float bow = screenX*screenX*uVelocity*.08;
  vec2 uv = vUv;
  uv.y += bow;
  float inside = step(0.,uv.y)*step(uv.y,1.);
  uv.x += .05*uVelocity*(1.-screenX*screenX)*sin(3.141593*uv.x);
  // object-position: top nos cartões altos, alinhado à imagem sem shader.
  vec2 p = (uv-vec2(.5,1.))*uFit+vec2(.5,1.);
  vec2 prism = vec2(.005*uVelocity,0.);
  vec3 rgb = vec3(texture2D(uImage,p+prism).r,texture2D(uImage,p).g,texture2D(uImage,p-prism).b);
  gl_FragColor = vec4(rgb*inside,inside);
}
