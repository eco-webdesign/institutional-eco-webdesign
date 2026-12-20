/**
 * Camada fina sobre o WebGLRenderer do Three.js.
 * Não é o motor WebGL2 do estudo 8091.
 */
import * as THREE from 'three';
import { razaoPixel } from '../lib/dispositivo.js';

export function criarRenderizador(hospedeiro, opcoes = {}) {
  if (!hospedeiro) {
    throw new Error('Renderizador: falta o elemento do canvas.');
  }

  const tetoPixel = opcoes.tetoPixel ?? 2;
  const renderer = new THREE.WebGLRenderer({
    antialias: opcoes.antialias ?? true,
    alpha: opcoes.alpha ?? false,
    preserveDrawingBuffer: opcoes.preserveDrawingBuffer ?? true
  });

  function redimensionar() {
    renderer.setPixelRatio(razaoPixel(tetoPixel));
    renderer.setSize(window.innerWidth, window.innerHeight);
  }

  redimensionar();
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  hospedeiro.appendChild(renderer.domElement);

  return {
    renderer,
    redimensionar
  };
}
