import { material } from '../gl/material.js';

export function shaderFactory(program, shared) {
  const instances = new Set();
  function create(name, params, options) {
    const shader = material(program(name), shared, params, options);
    instances.add(shader);
    shader.addEventListener('dispose', () => instances.delete(shader));
    return shader;
  }
  create.dispose = () => instances.forEach(item => item.dispose());
  return create;
}
