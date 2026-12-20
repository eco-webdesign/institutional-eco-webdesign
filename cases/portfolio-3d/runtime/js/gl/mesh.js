import { Mesh, Points } from 'three';

export function place(scene, name, geometry, material, { points = false, order = 0, cull = true } = {}) {
  const mesh = points ? new Points(geometry, material) : new Mesh(geometry, material);
  mesh.name = name;
  mesh.renderOrder = order;
  mesh.frustumCulled = cull;
  scene.add(mesh);
  return mesh;
}
