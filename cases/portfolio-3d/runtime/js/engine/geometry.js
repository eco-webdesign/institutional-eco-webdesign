import { PlaneGeometry, BufferGeometry, Float32BufferAttribute } from 'three';

export const quad = () => new PlaneGeometry(2,2);
export function pointField(side) {
  const count = side * side;
  const uv = new Float32Array(count * 2);
  for (let i = 0; i < count; i++) {
    uv[2*i] = (i % side + .5) / side;
    uv[2*i+1] = (Math.floor(i/side) + .5) / side;
  }
  const geo = new BufferGeometry();
  geo.setAttribute('position', new Float32BufferAttribute(new Float32Array(count*3), 3));
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  return geo;
}
