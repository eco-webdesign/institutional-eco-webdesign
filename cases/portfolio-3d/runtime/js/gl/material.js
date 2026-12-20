import { ShaderMaterial } from 'three';
export function uniforms(values) {
  return Object.fromEntries(Object.entries(values).map(([key, value]) => [key, { value }]));
}

export function material(program, shared, params = {}, options = {}) {
  return new ShaderMaterial({
    ...program, ...options, toneMapped: false, uniforms: { ...shared, ...uniforms(params) }
  });
}
