import * as THREE from 'three';
import { fonteShader } from './carregar-shaders.js';

export function criarMaterialShader({
  vert,
  frag,
  uniforms = {},
  extras = {}
}) {
  return new THREE.ShaderMaterial({
    uniforms,
    vertexShader: fonteShader(vert),
    fragmentShader: fonteShader(frag),
    ...extras
  });
}
