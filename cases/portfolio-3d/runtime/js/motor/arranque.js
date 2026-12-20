/**
 * Arranque do motor 3D da Eco Webdesign.
 * Cria o canvas WebGL, ajusta o tamanho e conduz o laço de quadros.
 */
import { criarRenderizador } from '../../gl/renderizador.js';

export function criarArranque(hospedeiro, opcoes = {}) {
  if (!hospedeiro) {
    throw new Error('Arranque: falta o elemento do canvas.');
  }

  const { renderer, redimensionar } = criarRenderizador(hospedeiro, opcoes);

  let quadro = 0;
  let ativo = false;

  function iniciarLaco(passo) {
    if (typeof passo !== 'function') {
      throw new Error('Arranque: o laço precisa de uma função de quadro.');
    }
    if (ativo) return;
    ativo = true;
    const tick = () => {
      if (!ativo) return;
      passo();
      quadro = requestAnimationFrame(tick);
    };
    quadro = requestAnimationFrame(tick);
  }

  function pararLaco() {
    ativo = false;
    if (quadro) cancelAnimationFrame(quadro);
    quadro = 0;
  }

  return {
    renderer,
    redimensionar,
    iniciarLaco,
    pararLaco
  };
}
