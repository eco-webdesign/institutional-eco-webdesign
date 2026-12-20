/**
 * Shaders e materiais da primeira cena da Maria Brasileira.
 * Código independente: Three.js + mapas CC0 dark_rock_02.
 */
import * as THREE from 'three';
import { criarMaterialShader } from '../gl/material-shader.js';

export function normalMapFromHeight(pixels, strength = 7.2) {
  const { width, height, data } = pixels;
  const out = new Uint8Array(width * height * 4);
  const sample = (x, y) => {
    const sx = (x + width) % width;
    const sy = (y + height) % height;
    return data[(sy * width + sx) * 4] / 255;
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const dx = sample(x + 1, y) - sample(x - 1, y);
      const dy = sample(x, y + 1) - sample(x, y - 1);
      const nx = -dx * strength;
      const ny = -dy * strength;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz) || 1;
      const i = (y * width + x) * 4;
      out[i] = Math.round((nx / len * 0.5 + 0.5) * 255);
      out[i + 1] = Math.round((ny / len * 0.5 + 0.5) * 255);
      out[i + 2] = Math.round((nz / len * 0.5 + 0.5) * 255);
      out[i + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(out, width, height, THREE.RGBAFormat);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.needsUpdate = true;
  tex.colorSpace = THREE.NoColorSpace;
  return tex;
}

export function createMariaRockMaterial({ col, rough, height, normal }) {
  col.wrapS = col.wrapT = THREE.RepeatWrapping;
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
  height.wrapS = height.wrapT = THREE.RepeatWrapping;
  normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
  return criarMaterialShader({
    vert: 'maria/rocha.vert.glsl',
    frag: 'maria/rocha.frag.glsl',
    uniforms: {
      uCol: { value: col },
      uRough: { value: rough },
      uHeight: { value: height },
      uNormal: { value: normal },
      uMoonDir: { value: new THREE.Vector3(-0.62, 0.68, 0.22).normalize() },
      uMoonColor: { value: new THREE.Color('#c5daf0') },
      uAmbient: { value: new THREE.Color('#0b1826') },
      uCamPos: { value: new THREE.Vector3() },
      uFogColor: { value: new THREE.Color('#0c2740') },
      uFogDensity: { value: 0.052 },
      uScale: { value: 1.28 },
      uTime: { value: 0 }
    }
  });
}

export function createMariaSkyMaterial() {
  return criarMaterialShader({
    vert: 'maria/ceu.vert.glsl',
    frag: 'maria/ceu.frag.glsl',
    extras: {
      side: THREE.BackSide,
      depthWrite: false
    },
    uniforms: {
      uTop: { value: new THREE.Color('#030e18') },
      uMid: { value: new THREE.Color('#0c2744') },
      uHorizon: { value: new THREE.Color('#184868') },
      uMoonDir: { value: new THREE.Vector3(-0.28, 0.48, -0.83).normalize() },
      uTime: { value: 0 }
    }
  });
}

export function createMariaMoonMaterial() {
  return criarMaterialShader({
    vert: 'maria/lua.vert.glsl',
    frag: 'maria/lua.frag.glsl',
    extras: {
      transparent: true,
      depthWrite: false
    },
    uniforms: {
      uTime: { value: 0 }
    }
  });
}

export function createMariaHazeMaterial() {
  return criarMaterialShader({
    vert: 'maria/nevoa.vert.glsl',
    frag: 'maria/nevoa.frag.glsl',
    extras: {
      transparent: true,
      depthWrite: false
    },
    uniforms: {
      uTime: { value: 0 }
    }
  });
}

export function createMariaParticleMaterial() {
  return criarMaterialShader({
    vert: 'maria/particulas.vert.glsl',
    frag: 'maria/particulas.frag.glsl',
    extras: {
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    },
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) }
    }
  });
}

export function updateMariaLookUniforms(material, camera, time) {
  if (!material?.uniforms) return;
  if (material.uniforms.uCamPos) material.uniforms.uCamPos.value.copy(camera.position);
  if (material.uniforms.uTime) material.uniforms.uTime.value = time;
}
