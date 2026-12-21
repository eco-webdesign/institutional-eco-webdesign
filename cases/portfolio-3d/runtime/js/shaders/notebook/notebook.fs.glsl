uniform vec3 uEcoBlue;
uniform float uPoytara;
uniform sampler2D uStudio;
uniform float uMaria, uShowcase;
uniform vec3 uSun, uGlow;
varying vec3 vWorld, vNormal, vLocal;
void main(){
  vec3 v = normalize(cameraPosition-vWorld);
  vec3 n = normalize(vNormal);
  if(dot(n,v)<0.) n = -n;
  vec3 r = reflect(-v,n);
  vec2 uv = vec2(atan(r.z,r.x)*.159155+.5,asin(clamp(r.y,-1.,1.))*.31831+.5);
  vec3 env = texture2D(uStudio,uv,1.4).rgb;
  float edge = pow(max(0.,1.-dot(n,v)),3.);
  float key = max(0.,dot(n,normalize(vec3(-.6,.85,.5))));
  float strip = exp(-abs(r.x-.55)*12.);
  float brush = fract(sin(dot(floor(vWorld.xz*vec2(48.,1700.)),vec2(12.13,71.17)))*832.17);
  float edgeKey = smoothstep(-1.4,1.35,vWorld.x);
  vec3 body = vec3(.092,.113,.134)*(.28+key)*(.38+edgeKey*.88)+env*.17;
  body += vec3(.36,.55,.83)*.18*pow(1.-edgeKey,3.);
  body *= .97+.06*brush;
  body += vec3(.2,.38,.52)*exp(-9.*abs(r.z+.87))*.33;
  body += (.19+.46*edge)*uGlow*strip+uSun*.075*edge;
  body += uGlow*max(0.,-n.y)*.23;
  // Rebaixo do trackpad no espaço local da base (metros no GLB).
  if(vLocal.y>.011 && vLocal.z>.01){
    vec2 delta = abs(vLocal.xz-vec2(0.,.066)) - vec2(.067,.039);
    float d = length(max(delta,0.))+min(max(delta.x,delta.y),0.)-.005;
    float aa = max(.0002,fwidth(d));
    float groove = 1.-smoothstep(.0,aa+.00026,abs(d));
    body *= 1.-.64*groove-.09*(1.-smoothstep(-aa,aa,d));
    body += vec3(.04,.06,.08)*smoothstep(0.,.003,d)*(1.-smoothstep(.003,.025,d));
  }
  if(uMaria<.5){
    float sky = .15+.85*max(n.y,0.);
    float eco = uPoytara*(1.-uShowcase);
    vec3 zinc = mix(vec3(.105,.166,.273),vec3(.061)+uEcoBlue*.35,eco)*sky;
    zinc += mix(vec3(.044,.065,.115),uEcoBlue*.22,eco)*(edge+key*.27);
    float nearScreen = 1.-smoothstep(2.,7.,length(cameraPosition-vWorld));
    body = (.13*body+.055*env+zinc*vec3(.84,1.,1.05))*(1.-.54*nearScreen);
    body += vec3(.004,.034,.079)*(1.-nearScreen);
  }
  if (uShowcase>.5) {
    vec3 aluminium = mix(vec3(.065,.084,.13),vec3(.16,.187,.25),key);
    body = mix(body,aluminium,.52)*(.88+.065*brush)+env*.051;
  }
  gl_FragColor = vec4(body,1.);
}
