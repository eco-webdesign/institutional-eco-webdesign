vec3 aerial(vec3 color, vec3 world, vec3 eye) {
  float d = max(length(world-eye)-7.,0.);
  float density = exp(-max(0.,world.y)*.85);
  float extinction = exp(-d*(.035+.11*density));
  return mix(.56*uHaze+.05*uSun, color, extinction);
}
