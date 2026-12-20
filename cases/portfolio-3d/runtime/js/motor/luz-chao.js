/**
 * Luz do chão do motor 3D da Eco Webdesign.
 * Monta as luzes da cena e aplica o visual da Poytara e da Maria.
 */
import * as THREE from 'three';

export function criarLuzChao() {
  const hemisferio = new THREE.HemisphereLight(0x9eb8d4, 0x0c1218, 0.34);
  const lua = new THREE.DirectionalLight(0xeaf3ff, 4.05);
  lua.position.set(5.4, 9.4, 2.2);
  const preenchimento = new THREE.DirectionalLight(0x6f93b4, 0.18);
  preenchimento.position.set(-3.4, 2.4, 6.8);
  const rocha = new THREE.PointLight(0xd7ebff, 6.2, 14);
  rocha.position.set(2.6, 6.1, -0.4);
  const contorno = new THREE.PointLight(0xeaf4ff, 0, 8);
  contorno.position.set(-0.4, 4.15, 2.35);
  const tela = new THREE.PointLight(0xd7ecff, 1.15, 7);

  function anexar(cena) {
    if (!cena) {
      throw new Error('LuzChao: falta a cena.');
    }
    cena.add(hemisferio, lua, preenchimento, rocha, contorno, tela);
  }

  function aplicarProjeto(maria) {
    lua.position.set(maria ? -7.2 : -5.1, maria ? 11.4 : 8.6, maria ? -1.8 : -6.8);
    lua.intensity = maria ? 5.4 : 4.6;
    lua.color.set(maria ? 0xd7e8fb : 0x9cc4ff);
    hemisferio.intensity = maria ? 0.26 : 0.42;
    hemisferio.color.set(maria ? 0x9eb8d4 : 0x80c1ff);
    preenchimento.intensity = maria ? 0.12 : 0.1;
    preenchimento.color.set(maria ? 0x6f93b4 : 0x8eb6dc);
    rocha.position.set(maria ? -2.4 : -3.4, maria ? 6.2 : 6.8, maria ? 0.6 : -2.4);
    rocha.intensity = maria ? 7.2 : 2.2;
    rocha.color.set(maria ? 0xd7ebff : 0x9cc4ff);
    contorno.intensity = maria ? 3.1 : 0;
    contorno.position.set(maria ? -1.1 : -0.4, maria ? 4.6 : 4.15, maria ? 1.8 : 2.35);
    tela.intensity = maria ? 1.15 : 1.55;
    tela.color.set(maria ? 0xd7ecff : 0xcfe4ff);
  }

  function seguirTela(posicao) {
    if (!posicao) return;
    tela.position.copy(posicao).add(new THREE.Vector3(0, 0.2, 0.8));
  }

  return {
    hemisferio,
    lua,
    preenchimento,
    rocha,
    contorno,
    tela,
    anexar,
    aplicarProjeto,
    seguirTela
  };
}
