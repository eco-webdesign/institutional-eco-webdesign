/**
 * Pós-processo do motor 3D da Eco Webdesign.
 * Monta o composer, o bloom e a exposição da Poytara e da Maria.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

export function criarPos(renderizador, cena, camera) {
  if (!renderizador || !cena || !camera) {
    throw new Error('Pos: faltam o renderizador, a cena ou a câmera.');
  }

  const composer = new EffectComposer(renderizador);
  composer.addPass(new RenderPass(cena, camera));
  const bloom = new UnrealBloomPass(
    new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.28,
    0.48,
    0.72
  );
  composer.addPass(bloom);
  renderizador.toneMappingExposure = 0.9;

  function aplicarProjeto(maria) {
    renderizador.toneMappingExposure = maria ? 0.8 : 0.86;
    bloom.strength = maria ? 0.26 : 0.48;
    bloom.radius = maria ? 0.58 : 0.7;
    bloom.threshold = maria ? 0.7 : 0.46;
  }

  function renderizar() {
    composer.render();
  }

  function redimensionar() {
    composer.setSize(window.innerWidth, window.innerHeight);
  }

  return {
    composer,
    bloom,
    aplicarProjeto,
    renderizar,
    redimensionar
  };
}
