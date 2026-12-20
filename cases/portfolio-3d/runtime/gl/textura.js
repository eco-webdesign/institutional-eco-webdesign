import * as THREE from 'three';
import { urlArquivo } from '../lib/url-arquivo.js';

export function carregarTextura(caminho, espacoCor) {
  return new Promise((resolve, reject) => {
    new THREE.TextureLoader().load(urlArquivo(caminho), (mapa) => {
      mapa.colorSpace = espacoCor || THREE.NoColorSpace;
      mapa.wrapS = mapa.wrapT = THREE.RepeatWrapping;
      mapa.anisotropy = 4;
      resolve(mapa);
    }, undefined, reject);
  });
}
