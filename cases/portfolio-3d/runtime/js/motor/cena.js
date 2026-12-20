/**
 * Cena do motor 3D da Eco Webdesign.
 * Câmera, abertura da tampa na intro e poses ligadas à rolagem.
 */
import * as THREE from 'three';

export function criarCena(opcoes = {}) {
  const camera = new THREE.PerspectiveCamera(
    opcoes.campoVisao ?? 34,
    window.innerWidth / window.innerHeight,
    opcoes.perto ?? 0.1,
    opcoes.longe ?? 200
  );
  camera.position.set(0.05, 5.05, 8.55);

  let aberturaTampa = 0;
  let pronta = false;

  function redimensionar() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  }

  function definirCampoVisao(campoVisao) {
    camera.fov = campoVisao;
    camera.updateProjectionMatrix();
  }

  function marcarPronta() {
    pronta = true;
  }

  function definirAberturaTampa(valor) {
    aberturaTampa = Math.max(0, Math.min(1, valor));
    return aberturaTampa;
  }

  function avancarIntro(pausada) {
    if (pronta && !pausada) {
      aberturaTampa = Math.min(1, aberturaTampa + 0.018);
    }
    return aberturaTampa;
  }

  function progressoHeroi() {
    const spacer = document.querySelector('[data-hero-spacer]');
    const fim = spacer
      ? spacer.offsetTop + spacer.offsetHeight - window.innerHeight
      : window.innerHeight * 2;
    return Math.max(0, Math.min(1, window.scrollY / Math.max(1, fim)));
  }

  function progressoSpecs() {
    const scroller = document.querySelector('.specs-scroller');
    if (!scroller) return 0;
    const rect = scroller.getBoundingClientRect();
    const span = Math.max(1, scroller.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -rect.top / span));
  }

  function aplicarPoseSpecs(pedestalY) {
    camera.position.set(0.02, pedestalY + 2.35, 5.1);
    camera.lookAt(0.02, pedestalY + 1.95, 0.1);
  }

  function aplicarPoseHeroi({ maria, pedestalY, emRetorno, progressoRetorno }) {
    const t = Math.max(0, Math.min(1, window.scrollY / 700));
    const aproximacao = maria ? (1 - Math.pow(1 - t, 2.85)) : Math.pow(t, 0.68);
    const y = emRetorno
      ? 4.05 - progressoRetorno * 0.08
      : (maria ? 4.92 - aproximacao * 0.08 : 5.38 - aproximacao * 0.95);
    const z = emRetorno
      ? 3.85 - progressoRetorno * 0.22
      : (maria ? 7.85 - aproximacao * 4.95 : 9.2 - aproximacao * 5.35);
    const x = emRetorno
      ? 0.04
      : (maria ? 0.08 - aproximacao * 0.05 : 0.04 - aproximacao * 0.22);
    camera.position.set(x, y, z);
    camera.lookAt(
      0.03,
      pedestalY + (maria ? 0.5 : 0.22) + (emRetorno ? 0.95 : aproximacao * (maria ? 0.92 : 1.28)),
      maria ? -0.12 : 0.04
    );
    return aproximacao;
  }

  return {
    camera,
    redimensionar,
    definirCampoVisao,
    marcarPronta,
    definirAberturaTampa,
    avancarIntro,
    progressoHeroi,
    progressoSpecs,
    aplicarPoseSpecs,
    aplicarPoseHeroi,
    get aberturaTampa() {
      return aberturaTampa;
    },
    get pronta() {
      return pronta;
    }
  };
}
