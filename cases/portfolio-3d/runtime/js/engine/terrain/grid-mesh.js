import { PlaneGeometry } from 'three';

// Uma célula por intervalo de UV. O eixo v do campo cresce com +z.
export function islandGrid(segments) {
  const geo = new PlaneGeometry(40,40,segments,segments).rotateX(-Math.PI/2);
  const uv = geo.getAttribute('uv');
  for (let i=0;i<uv.count;i++) uv.setY(i,1-uv.getY(i));
  return geo;
}
