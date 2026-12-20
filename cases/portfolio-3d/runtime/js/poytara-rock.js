/**
 * Solo da primeira cena da Poytara: relevo em placas, fendas e horizonte.
 * Código próprio. Usa só os mapas CC0 dark_rock_02 já presentes neste pacote.
 */
import * as THREE from 'three';
import { criarMaterialShader } from '../gl/material-shader.js';

const HEIGHT_SCALE = 0.118;
const COLOR_SCALE = 0.236;

function wrap01(t) {
  return t - Math.floor(t);
}

export function samplePoytaraHeight(pixels, u, v) {
  const x = wrap01(u) * (pixels.width - 1);
  const y = wrap01(v) * (pixels.height - 1);
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.min(pixels.width - 1, x0 + 1);
  const y1 = Math.min(pixels.height - 1, y0 + 1);
  const tx = x - x0;
  const ty = y - y0;
  const a = pixels.data[(y0 * pixels.width + x0) * 4] / 255;
  const b = pixels.data[(y0 * pixels.width + x1) * 4] / 255;
  const c = pixels.data[(y1 * pixels.width + x0) * 4] / 255;
  const d = pixels.data[(y1 * pixels.width + x1) * 4] / 255;
  return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
}

function hash21(x, z) {
  const n = Math.sin(x * 127.1 + z * 311.7) * 43758.5453;
  return n - Math.floor(n);
}

function valueNoise(x, z) {
  const x0 = Math.floor(x);
  const z0 = Math.floor(z);
  const tx = x - x0;
  const tz = z - z0;
  const sx = tx * tx * (3 - 2 * tx);
  const sz = tz * tz * (3 - 2 * tz);
  const a = hash21(x0, z0);
  const b = hash21(x0 + 1, z0);
  const c = hash21(x0, z0 + 1);
  const d = hash21(x0 + 1, z0 + 1);
  return a + (b - a) * sx + (c - a) * sz + (a - b - c + d) * sx * sz;
}

function plateSample(pixels, x, z, scale) {
  const h = samplePoytaraHeight(pixels, x * scale + 0.17, z * scale - 0.09);
  const hx = samplePoytaraHeight(pixels, (x + 0.18) * scale + 0.17, z * scale - 0.09);
  const hz = samplePoytaraHeight(pixels, x * scale + 0.17, (z + 0.18) * scale - 0.09);
  const slope = Math.hypot(hx - h, hz - h);
  const crack = Math.max(0, 0.52 - h) * 1.15 + Math.max(0, slope - 0.035) * 2.4;
  return { h, slope, crack };
}

function floorHeight(pixels, x, z, amp) {
  const field = plateSample(pixels, x, z, HEIGHT_SCALE);
  const broad = (valueNoise(x * 0.045, z * 0.045) - 0.5) * 0.1;
  return {
    field,
    y: 0.36 + (field.h - 0.5) * amp + broad - field.crack * 0.18
  };
}

export function sculptPoytaraTerrain(geo, pixels) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const ground = floorHeight(pixels, x, z, 0.48);
    const ang = Math.atan2(z + 0.06, x);
    const warp = (valueNoise(x * 0.16, z * 0.16) - 0.5) * 0.24
      + Math.sin(ang * 2.0 + 0.2) * 0.16
      + Math.sin(ang * 4.8 - 0.6) * 0.1
      + Math.sin(ang * 7.1 + 1.1) * 0.05;
    const radial = Math.hypot(x * 0.84, (z + 0.04) * 1.12) + warp;
    const valley = 1 / (1 + Math.exp((radial - 6.6) * 0.48));
    const lobe = valueNoise(Math.cos(ang) * 1.5 + 2.4, Math.sin(ang) * 1.5 + 0.9) - 0.5;
    const chip = valueNoise(Math.cos(ang) * 4.6 + 0.8, Math.sin(ang) * 4.6 + 2.2);
    const radius = Math.max(1.78, 2.14 + lobe * 0.42 + Math.sin(ang * 2.6 - 0.4) * 0.14 + (chip - 0.5) * 0.18);
    const edge = 0.5;
    const t = Math.max(0, Math.min(1, (radial - radius) / edge));
    const wall = 1 - t * t * (3 - 2 * t);
    const strata = wall * 5.1
      + (valueNoise(Math.cos(ang) * 2.2, Math.sin(ang) * 2.2) - 0.5) * wall * (1 - wall) * 3.1
      + (ground.field.h - 0.5) * wall * 0.9;
    const stepped = (Math.floor(strata) + Math.max(0, (strata % 1) - 0.18) / 0.82) / 5.1;
    const profile = Math.max(wall * 0.74, Math.max(0, Math.min(1, stepped)) * wall);
    const footT = Math.max(0, Math.min(1, (radial - radius - edge * 0.1) / 1.15));
    const foot = (1 - footT) * (1 - footT);

    const floor = ground.y - valley * 0.22;
    const rimBreak = Math.max(0, radial - radius * 0.48) * 0.28;
    const topChip = (valueNoise(x * 1.85 + 0.4, z * 1.9 - 0.2) - 0.5) * 0.26
      + (valueNoise(x * 4.6 - 1.1, z * 4.4 + 0.7) - 0.5) * 0.12
      + (ground.field.h - 0.5) * 0.16
      - ground.field.crack * 0.18
      - rimBreak * (0.7 + chip * 0.5);
    const top = 3.02 + topChip;
    const wallY = floor * (1 - profile) + top * profile;
    const footY = floor + foot * 0.26 + ground.field.h * foot * 0.07;
    pos.setY(i, Math.max(floor, wallY, footY));
  }
}

export function sculptPoytaraHorizon(geo, pixels, offsetX = 0, offsetZ = 0) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) + offsetX;
    const z = pos.getZ(i) + offsetZ;
    const ground = floorHeight(pixels, x, z, 0.6);
    const fade = Math.min(1, Math.max(0, (-z - 48) / 80));
    pos.setY(i, ground.y - fade * 0.03);
  }
}

export function makePoytaraNormalMap(pixels, strength = 7.2) {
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

export function createPoytaraRockMaterial({ col, rough, height, normal }) {
  col.wrapS = col.wrapT = THREE.RepeatWrapping;
  rough.wrapS = rough.wrapT = THREE.RepeatWrapping;
  height.wrapS = height.wrapT = THREE.RepeatWrapping;
  normal.wrapS = normal.wrapT = THREE.RepeatWrapping;
  return criarMaterialShader({
    vert: 'poytara/rocha.vert.glsl',
    frag: 'poytara/rocha.frag.glsl',
    uniforms: {
      uCol: { value: col },
      uRough: { value: rough },
      uHeight: { value: height },
      uNormal: { value: normal },
      uMoonDir: { value: new THREE.Vector3(0.42, 0.78, 0.18).normalize() },
      uMoonColor: { value: new THREE.Color('#9cc4ff') },
      uFillColor: { value: new THREE.Color('#8eb6dc') },
      uAmbient: { value: new THREE.Color('#1c4068') },
      uCamPos: { value: new THREE.Vector3() },
      uFogColor: { value: new THREE.Color('#4a7eaa') },
      uFogDensity: { value: 0.04 },
      uScale: { value: COLOR_SCALE }
    }
  });
}

export function updatePoytaraRockUniforms(material, camera, moonLight) {
  if (!material?.uniforms) return;
  if (material.uniforms.uCamPos) material.uniforms.uCamPos.value.copy(camera.position);
  if (material.uniforms.uMoonDir && moonLight) {
    material.uniforms.uMoonDir.value.copy(moonLight.position).normalize();
  }
}
