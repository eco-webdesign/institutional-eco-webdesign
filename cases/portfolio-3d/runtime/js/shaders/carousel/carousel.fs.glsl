varying vec2 vUv;
uniform sampler2D uImage;
uniform float uVelocity;
uniform vec2 uFit, uScreen;

void main(){
  // Reconstruir o cartão dentro do viewport com a folga de 9% do renderer.
  float x = 2.*(uScreen.x+vUv.x*uScreen.y)-1.;
  vec2 pos = vec2(vUv.x,(vUv.y-.5)*1.18+.5);
  pos.y += .08*x*x*uVelocity;
  float distanceToEdge = min(pos.y,1.-pos.y);
  float aa = max(fwidth(pos.y),.0001);
  float opacity = smoothstep(-.5*aa,.5*aa,distanceToEdge);

  // O centro da imagem fica ligeiramente atrás da faixa. O recorte e
  // a separação de canais se anulam no repouso, inclusive na volta.
  float lag = .05*uVelocity*sin(3.141593*clamp(pos.y,0.,1.));
  pos.x -= lag;
  vec2 anchor = vec2(.5,1.);
  vec2 p = (pos-anchor)*uFit+anchor;
  vec2 offset = vec2(.005*uVelocity,0.);
  vec3 rgb = vec3(texture2D(uImage,p+offset).r,texture2D(uImage,p).g,texture2D(uImage,p-offset).b);
  gl_FragColor = vec4(rgb*opacity,opacity);
}
