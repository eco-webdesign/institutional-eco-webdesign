/**
 * Terreno do motor 3D da Eco Webdesign.
 * Monta o relevo próximo e o horizonte da Poytara e da Maria Brasileira.
 */
import * as THREE from 'three';
import { carregarTextura } from '../../gl/textura.js';
import { sculptPoytaraHorizon, sculptPoytaraTerrain } from '../poytara-rock.js';

function enrolar01(valor) {
  return valor - Math.floor(valor);
}

function amostrarAltura(imagem, u, v) {
  const x = Math.min(imagem.width - 1, Math.max(0, Math.floor(enrolar01(u) * (imagem.width - 1))));
  const y = Math.min(imagem.height - 1, Math.max(0, Math.floor(enrolar01(v) * (imagem.height - 1))));
  const i = (y * imagem.width + x) * 4;
  return imagem.data[i] / 255;
}

function carregarMapaAltura() {
  return carregarTextura('assets/webgl/dark_rock_02/dark_rock_02_height_2k.webp');
}

function lerPixels(imagem) {
  if (!imagem || !imagem.width || !imagem.height) {
    throw new Error('Terreno: falta o mapa de altura.');
  }
  const canvas = document.createElement('canvas');
  canvas.width = imagem.width;
  canvas.height = imagem.height;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Terreno: o canvas 2D não está disponível.');
  }
  ctx.drawImage(imagem, 0, 0);
  return ctx.getImageData(0, 0, canvas.width, canvas.height);
}

function mediaPlanalto(geo, raio, reserva) {
  const pos = geo.attributes.position;
  let soma = 0;
  let conta = 0;
  for (let i = 0; i < pos.count; i++) {
    if (Math.hypot(pos.getX(i), pos.getZ(i)) < raio) {
      soma += pos.getY(i);
      conta += 1;
    }
  }
  return conta ? soma / conta : reserva;
}

function picoPlanalto(geo, raio, reserva) {
  const pos = geo.attributes.position;
  let topo = -Infinity;
  for (let i = 0; i < pos.count; i++) {
    if (Math.hypot(pos.getX(i), pos.getZ(i)) < raio) {
      topo = Math.max(topo, pos.getY(i));
    }
  }
  return Number.isFinite(topo) ? topo : reserva;
}

function aplicarUvsRocha(geo, escala) {
  const pos = geo.attributes.position;
  const nrm = geo.attributes.normal;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = Math.abs(nrm.getX(i));
    const ny = Math.abs(nrm.getY(i));
    const nz = Math.abs(nrm.getZ(i));
    if (ny >= nx && ny >= nz) uv.setXY(i, x * escala, z * escala);
    else if (nx >= nz) uv.setXY(i, z * escala, y * escala);
    else uv.setXY(i, x * escala, y * escala);
  }
  uv.needsUpdate = true;
}

function esculpirMaria(geo, pixels) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const u = x / 48 + 0.5;
    const v = z / 48 + 0.5;
    const rocha = amostrarAltura(pixels, u * 6.6, v * 6.4);
    const detalhe = amostrarAltura(pixels, u * 16.8 + 0.11, v * 15.4 + 0.08);
    const micro = amostrarAltura(pixels, u * 32.0 + 0.33, v * 29.0 + 0.21);
    const angulo = Math.atan2(z + 0.42, x);
    const desvio = (amostrarAltura(pixels, u * 1.6, v * 1.8) - 0.5) * 0.34
      + Math.sin(angulo * 2.7 + rocha * 1.8) * 0.16
      + Math.sin(angulo * 5.2 + 0.7) * 0.07
      + Math.cos(angulo * 1.8 - z * 0.28) * 0.05;
    const radial = Math.hypot(x * 1.12, (z + 0.22) * 1.16) + desvio;
    const planalto = 1 / (1 + Math.exp((radial - 1.42) * 5.6));
    const borda = Math.exp(-Math.pow(radial - 1.5, 2) * 4.6);
    const penhasco = 1 / (1 + Math.exp((2.18 - radial) * 4.4));
    const recorte = (rocha - 0.5) * 1.28 + (detalhe - 0.5) * 0.78 + (micro - 0.5) * 0.34;
    const crista = Math.sin(x * 0.68 + rocha * 3.8) * Math.cos(z * 0.52 + detalhe * 2.2) * 0.92;
    const estrato = Math.sin(z * 5.6 + rocha * 3.6) * 0.28 + Math.sin(x * 4.2 + detalhe * 2.4) * 0.12;
    const topo = 3.86 + rocha * 0.16 + detalhe * 0.1 + micro * 0.05 + recorte * 0.08;
    const face = 0.12 + rocha * 0.95 + detalhe * 0.5 + crista * 0.38 + recorte * 0.42 + estrato;
    const saliencia = Math.sin(radial * 16.0 + rocha * 5.0) * 0.09 + Math.sin(radial * 31.0 + detalhe * 3.0) * 0.04;
    const fundo = -0.92 + rocha * 0.58 + detalhe * 0.32 + recorte * 0.3 + estrato;
    const tras = 1 / (1 + Math.exp((z + 1.1) * 0.85));
    const camadas = tras * (0.42 + rocha * 0.95 + detalhe * 0.5 + crista * 0.7 + recorte * 0.28 + Math.max(0, -z - 2.0) * 0.06);
    const vaoLateral = Math.exp(-Math.pow(Math.abs(x) - 2.8, 2) * 0.28) * (1 - planalto) * 0.42;
    const faceProxima = 1 / (1 + Math.exp((3.4 - z) * 1.35)) * (1 - planalto);
    const y = topo * planalto
      + (face * (1 - penhasco) + fundo * penhasco) * (1 - planalto)
      + borda * (0.42 + Math.abs(recorte) * 0.18)
      + camadas * (1 - planalto)
      - vaoLateral
      + penhasco * (1 - planalto) * saliencia
      + faceProxima * (0.18 + rocha * 0.48 + detalhe * 0.26 + recorte * 0.22);
    pos.setY(i, y);
  }
}

function esculpirHorizonteMaria(geo, pixels) {
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const z = pos.getZ(i);
    const rocha = amostrarAltura(pixels, x / 110 + 0.5, z / 36 + 0.5);
    const detalhe = amostrarAltura(pixels, x / 26 + 0.18, z / 16 + 0.12);
    const micro = amostrarAltura(pixels, x / 12 + 0.41, z / 10 + 0.27);
    const camada = Math.sin(z * 0.42 + rocha * 2.4) * 0.72
      + Math.sin(x * 0.16 + z * 0.21) * 0.95
      + Math.cos(x * 0.09 - z * 0.33 + detalhe) * 0.55;
    const prateleira = Math.max(0, -z) * 0.035;
    pos.setY(i, 0.2 + rocha * 1.45 + detalhe * 0.78 + micro * 0.36 + camada * 1.15 + prateleira);
  }
}

export async function criarTerreno(opcoes = {}) {
  const mapaAltura = await carregarMapaAltura();
  if (typeof opcoes.aoPasso === 'function') opcoes.aoPasso();
  const pixels = lerPixels(mapaAltura.image);

  const geometriaPoytara = new THREE.PlaneGeometry(96, 96, 480, 480);
  geometriaPoytara.rotateX(-Math.PI / 2);
  sculptPoytaraTerrain(geometriaPoytara, pixels);
  geometriaPoytara.computeVertexNormals();

  const geometriaMaria = new THREE.PlaneGeometry(48, 48, 360, 360);
  geometriaMaria.rotateX(-Math.PI / 2);
  esculpirMaria(geometriaMaria, pixels);
  geometriaMaria.computeVertexNormals();
  aplicarUvsRocha(geometriaMaria, 1.22);

  const geometriaHorizontePoytara = new THREE.PlaneGeometry(160, 96, 280, 180);
  geometriaHorizontePoytara.rotateX(-Math.PI / 2);
  sculptPoytaraHorizon(geometriaHorizontePoytara, pixels, 0, -96.0);
  geometriaHorizontePoytara.computeVertexNormals();

  const geometriaHorizonteMaria = new THREE.PlaneGeometry(110, 36, 140, 56);
  geometriaHorizonteMaria.rotateX(-Math.PI / 2);
  esculpirHorizonteMaria(geometriaHorizonteMaria, pixels);
  geometriaHorizonteMaria.computeVertexNormals();
  aplicarUvsRocha(geometriaHorizonteMaria, 0.4);

  return {
    pixels,
    mapaAltura,
    geometriaPoytara,
    geometriaMaria,
    geometriaHorizontePoytara,
    geometriaHorizonteMaria,
    pedestalPoytara: mediaPlanalto(geometriaPoytara, 1.15, 3.02),
    picoPoytara: picoPlanalto(geometriaPoytara, 1.35, 3.02),
    pedestalMaria: mediaPlanalto(geometriaMaria, 0.7, 3.86)
  };
}
