// O centro do vale fica 4 m atrás do pedestal. Todos os passes usam
// o mesmo referencial e a mesma unidade, inclusive a projeção da poeira.
const float span = 40.0;
const float tiles = 8.0;
const vec2 valleyCenter = vec2(0.,4.);
vec2 terrainUV(vec2 xz) { return .5+(xz-valleyCenter)/span; }
vec2 rockUV(vec2 field) { return (1.-field)*tiles; }
float altitude(float red) { return red*6.-5.; }

vec3 strata(sampler2D tex, vec3 p, vec3 n) {
  vec3 weight = pow(abs(n),vec3(4.));
  weight /= max(dot(weight,vec3(1.)),.0001);
  return texture2D(tex,p.yz).rgb*weight.x + texture2D(tex,p.xz).rgb*weight.y
    + texture2D(tex,p.xy).rgb*weight.z;
}
