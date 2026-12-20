/**
 * Céu do motor 3D da Eco Webdesign.
 * Monta o céu, a lua e o brilho da Poytara e da Maria.
 */
import * as THREE from 'three';
import {
  createMariaMoonMaterial,
  createMariaSkyMaterial,
  updateMariaLookUniforms
} from '../maria-shaders.js';
import { criarMaterialShader } from '../../gl/material-shader.js';

function criarBrilhoPoytara() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const gradiente = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  gradiente.addColorStop(0, 'rgba(255, 252, 255, 0.95)');
  gradiente.addColorStop(0.1, 'rgba(210, 230, 255, 0.48)');
  gradiente.addColorStop(0.34, 'rgba(156, 196, 255, 0.16)');
  gradiente.addColorStop(1, 'rgba(128, 176, 230, 0)');
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}

function criarBrilhoMaria() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const gradiente = ctx.createRadialGradient(128, 128, 4, 128, 128, 124);
  gradiente.addColorStop(0, 'rgba(236, 246, 255, 0.95)');
  gradiente.addColorStop(0.12, 'rgba(186, 216, 242, 0.42)');
  gradiente.addColorStop(0.34, 'rgba(120, 168, 214, 0.16)');
  gradiente.addColorStop(0.68, 'rgba(70, 118, 164, 0.05)');
  gradiente.addColorStop(1, 'rgba(40, 80, 120, 0)');
  ctx.fillStyle = gradiente;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(canvas);
}

export function criarCeu() {
  const materialPoytara = criarMaterialShader({
    vert: 'poytara/ceu.vert.glsl',
    frag: 'poytara/ceu.frag.glsl',
    extras: {
      side: THREE.BackSide,
      depthWrite: false
    },
    uniforms: {
      top: { value: new THREE.Color('#040c18') },
      horizon: { value: new THREE.Color('#3d78a8') }
    }
  });

  const grupo = new THREE.Group();
  const malhaPoytara = new THREE.Mesh(new THREE.SphereGeometry(80, 24, 16), materialPoytara);
  grupo.add(malhaPoytara);

  const materialMaria = createMariaSkyMaterial();
  const malhaMaria = new THREE.Mesh(new THREE.SphereGeometry(80, 32, 20), materialMaria);
  malhaMaria.visible = false;
  grupo.add(malhaMaria);

  const lua = new THREE.Mesh(
    new THREE.SphereGeometry(0.145, 24, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff })
  );
  lua.userData.poytaraMat = lua.material;
  const materialLuaMaria = createMariaMoonMaterial();
  lua.position.set(-4.55, 7.85, -13.8);
  grupo.add(lua);

  const brilhoPoytara = new THREE.Sprite(new THREE.SpriteMaterial({
    map: criarBrilhoPoytara(),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  }));
  brilhoPoytara.scale.set(0.95, 0.95, 1);
  brilhoPoytara.position.copy(lua.position);
  grupo.add(brilhoPoytara);

  const brilhoMaria = new THREE.Sprite(new THREE.SpriteMaterial({
    map: criarBrilhoMaria(),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    opacity: 0.86
  }));
  brilhoMaria.scale.set(4.8, 4.8, 1);
  brilhoMaria.visible = false;
  grupo.add(brilhoMaria);

  function anexar(cena) {
    if (!cena) {
      throw new Error('Ceu: falta a cena.');
    }
    cena.add(grupo);
  }

  function aplicarProjeto(maria) {
    lua.position.set(maria ? -2.55 : -4.55, maria ? 7.15 : 7.85, maria ? -12.2 : -13.8);
    lua.scale.setScalar(maria ? 1.55 : 4.55);
    lua.visible = true;
    if (lua.userData.poytaraMat) lua.userData.poytaraMat.toneMapped = false;
    lua.material = maria ? materialLuaMaria : lua.userData.poytaraMat;
    brilhoPoytara.position.copy(lua.position);
    brilhoPoytara.scale.set(maria ? 2.8 : 8.4, maria ? 2.8 : 8.4, 1);
    brilhoPoytara.visible = true;
    brilhoPoytara.material.opacity = maria ? 0.8 : 1;
    brilhoMaria.position.copy(lua.position);
    brilhoMaria.visible = maria;
    malhaPoytara.visible = !maria;
    malhaMaria.visible = maria;
    if (materialMaria.uniforms?.uMoonDir) {
      materialMaria.uniforms.uMoonDir.value.copy(lua.position).normalize();
    }
  }

  function definirVisivel(ligado, maria) {
    grupo.visible = ligado;
    brilhoMaria.visible = ligado && maria;
  }

  function atualizarMaria(camera, tempo) {
    updateMariaLookUniforms(materialMaria, camera, tempo);
    updateMariaLookUniforms(materialLuaMaria, camera, tempo);
  }

  return {
    grupo,
    lua,
    materialMaria,
    materialLuaMaria,
    anexar,
    aplicarProjeto,
    definirVisivel,
    atualizarMaria
  };
}
