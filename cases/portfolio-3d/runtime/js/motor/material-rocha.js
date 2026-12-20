/**
 * Material de rocha do motor 3D da Eco Webdesign.
 * Carrega os mapas CC0 dark_rock_02 e monta os materiais da Poytara e da Maria.
 */
import * as THREE from 'three';
import { carregarTextura } from '../../gl/textura.js';
import { telaPequena } from '../../lib/dispositivo.js';
import {
  createMariaRockMaterial,
  normalMapFromHeight,
  updateMariaLookUniforms
} from '../maria-shaders.js';
import {
  createPoytaraRockMaterial,
  makePoytaraNormalMap,
  updatePoytaraRockUniforms
} from '../poytara-rock.js';

export function criarMaterialRocha() {
  let cor = null;
  let rugosidade = null;
  let poytara = null;
  let poytaraLonge = null;
  let maria = null;
  let mariaLonge = null;

  async function carregarMapas(opcoes = {}) {
    const pequeno = opcoes.pequeno ?? telaPequena();
    cor = await carregarTextura(
      pequeno
        ? 'assets/webgl/dark_rock_02/dark_rock_02_col_1k.webp'
        : 'assets/webgl/dark_rock_02/dark_rock_02_col_2k.webp',
      THREE.SRGBColorSpace
    );
    if (typeof opcoes.aoPasso === 'function') opcoes.aoPasso();
    rugosidade = await carregarTextura(
      pequeno
        ? 'assets/webgl/dark_rock_02/dark_rock_02_rough_1k.webp'
        : 'assets/webgl/dark_rock_02/dark_rock_02_rough_2k.webp'
    );
    if (typeof opcoes.aoPasso === 'function') opcoes.aoPasso();
    cor.repeat.set(1, 1);
    cor.offset.set(0, 0);
    rugosidade.repeat.set(1, 1);
    rugosidade.offset.set(0, 0);
  }

  function montar({ pixels, mapaAltura } = {}) {
    if (!cor || !rugosidade) {
      throw new Error('MaterialRocha: faltam os mapas de cor e rugosidade.');
    }
    if (!pixels || !mapaAltura) {
      throw new Error('MaterialRocha: falta o mapa de altura do terreno.');
    }
    const normalPoytara = makePoytaraNormalMap(pixels, 5.4);
    poytara = createPoytaraRockMaterial({
      col: cor,
      rough: rugosidade,
      height: mapaAltura,
      normal: normalPoytara
    });
    poytaraLonge = poytara.clone();
    const normalMaria = normalMapFromHeight(pixels, 7.4);
    maria = createMariaRockMaterial({
      col: cor,
      rough: rugosidade,
      height: mapaAltura,
      normal: normalMaria
    });
    mariaLonge = maria.clone();
    return { poytara, poytaraLonge, maria, mariaLonge };
  }

  function apontarLuaMaria(luzLua) {
    if (!luzLua) return;
    if (maria?.uniforms?.uMoonDir) {
      maria.uniforms.uMoonDir.value.copy(luzLua.position).normalize();
    }
    if (mariaLonge?.uniforms?.uMoonDir) {
      mariaLonge.uniforms.uMoonDir.value.copy(luzLua.position).normalize();
    }
  }

  function atualizarPoytara(camera, luzLua) {
    updatePoytaraRockUniforms(poytara, camera, luzLua);
    updatePoytaraRockUniforms(poytaraLonge, camera, luzLua);
  }

  function atualizarMaria(camera, tempo) {
    updateMariaLookUniforms(maria, camera, tempo);
    updateMariaLookUniforms(mariaLonge, camera, tempo);
  }

  return {
    carregarMapas,
    montar,
    apontarLuaMaria,
    atualizarPoytara,
    atualizarMaria,
    get poytara() {
      return poytara;
    },
    get poytaraLonge() {
      return poytaraLonge;
    },
    get maria() {
      return maria;
    },
    get mariaLonge() {
      return mariaLonge;
    },
    get mapasProntos() {
      return Boolean(cor && rugosidade);
    }
  };
}
