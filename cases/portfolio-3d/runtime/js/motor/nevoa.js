/**
 * Névoa do motor 3D da Eco Webdesign.
 * Monta o fog da cena e as faixas de neblina da Poytara e da Maria.
 */
import * as THREE from 'three';
import { createMariaHazeMaterial, updateMariaLookUniforms } from '../maria-shaders.js';

function criarFaixaPoytara() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradiente = ctx.createLinearGradient(0, 0, 0, 128);
  gradiente.addColorStop(0, 'rgba(120, 164, 210, 0)');
  gradiente.addColorStop(0.42, 'rgba(150, 190, 220, 0.46)');
  gradiente.addColorStop(1, 'rgba(70, 118, 160, 0)');
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, 256, 128);
  const faixa = new THREE.Mesh(
    new THREE.PlaneGeometry(40, 11),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(canvas),
      transparent: true,
      depthWrite: false,
      opacity: 0.52
    })
  );
  faixa.position.set(0, 3.05, -9.2);
  faixa.scale.set(1.25, 1.15, 1);
  return faixa;
}

export function criarNevoa() {
  const neblina = new THREE.FogExp2(0x0b2236, 0.048);
  const faixaPoytara = criarFaixaPoytara();
  const faixaMaria = new THREE.Mesh(new THREE.PlaneGeometry(42, 13), createMariaHazeMaterial());
  faixaMaria.position.set(0, 3.35, -7.6);
  faixaMaria.visible = false;

  function anexar(cena) {
    if (!cena) {
      throw new Error('Nevoa: falta a cena.');
    }
    cena.fog = neblina;
    cena.add(faixaPoytara, faixaMaria);
  }

  function aplicarProjeto(maria) {
    neblina.density = maria ? 0.046 : 0.05;
    neblina.color.set(maria ? '#0a2238' : '#4a7eaa');
    faixaPoytara.visible = !maria;
    faixaMaria.visible = maria;
  }

  function aplicarSpecs() {
    neblina.color.set('#0a2c34');
  }

  function aplicarHeroi(maria) {
    neblina.color.set(maria ? '#0a2238' : '#4a7eaa');
  }

  function definirVisivel(ligado, maria) {
    faixaPoytara.visible = ligado && !maria;
    faixaMaria.visible = ligado && maria;
  }

  function atualizarMaria(camera, tempo) {
    updateMariaLookUniforms(faixaMaria.material, camera, tempo);
  }

  return {
    neblina,
    faixaPoytara,
    faixaMaria,
    anexar,
    aplicarProjeto,
    aplicarSpecs,
    aplicarHeroi,
    definirVisivel,
    atualizarMaria
  };
}
