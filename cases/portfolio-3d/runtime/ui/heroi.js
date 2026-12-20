import { urlArquivo } from '../lib/url-arquivo.js';

export function criarHeroi() {
  const palavras = document.querySelector('[data-hero-words]');
  const logoCliente = document.querySelector('[data-client-logo]');

  function aplicarProjeto(projeto) {
    document.title = projeto.title;
    document.documentElement.dataset.project = projeto.id;
    definirMarca(projeto);
  }

  function definirMarca(projeto) {
    if (palavras) {
      palavras.innerHTML = projeto.words.map((palavra) => `<li class="hero__word">${palavra}</li>`).join('');
    }
    if (logoCliente) {
      logoCliente.src = urlArquivo(projeto.clientLogo);
      logoCliente.alt = projeto.clientAlt;
    }
  }

  function definirFade(valor) {
    document.documentElement.style.setProperty('--hero-fade', String(valor));
  }

  return { aplicarProjeto, definirMarca, definirFade };
}
