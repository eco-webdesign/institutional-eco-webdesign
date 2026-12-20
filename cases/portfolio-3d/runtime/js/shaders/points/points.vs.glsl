uniform sampler2D uPositions;
uniform float uTime;
uniform vec4 uSize;
varying float vPulse;
void main(){
  vec4 samplePos = texture2D(uPositions,uv);
  vec4 eye = viewMatrix*vec4((samplePos.xyz-.5)*12.,1.);
  vPulse = .55+.45*sin(uTime*1.3+samplePos.w*127.);
  gl_Position = projectionMatrix*eye;
  gl_PointSize = clamp((.019+.065*pow(samplePos.w,7.))*uSize.y/max(1.,-eye.z),1.,23.);
}
