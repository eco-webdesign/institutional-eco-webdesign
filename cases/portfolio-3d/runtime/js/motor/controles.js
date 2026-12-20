/**
 * Controles do motor 3D da Eco Webdesign.
 * Troca de projeto pela rolagem, pela roda e pelo histórico.
 */
import {
  PROJECTS,
  nextProjectId,
  prevProjectId,
  projectIdFromPath
} from '../projects.js';

function fimRolagem() {
  const specs = document.querySelector('.specs-scroller');
  if (specs) {
    return specs.getBoundingClientRect().top + window.scrollY + specs.offsetHeight - window.innerHeight - 8;
  }
  const retorno = document.querySelector('[data-project-return]');
  if (retorno) return retorno.getBoundingClientRect().top + window.scrollY + retorno.offsetHeight - window.innerHeight;
  return Math.max(0, document.body.scrollHeight - window.innerHeight);
}

export function criarControles(opcoes = {}) {
  const estado = opcoes.estado;
  const cena = opcoes.cena;
  if (!estado || !cena) {
    throw new Error('Controles: faltam o estado ou a cena.');
  }
  if (typeof opcoes.aoPreencher !== 'function') {
    throw new Error('Controles: falta a função de preencher o projeto.');
  }

  function definirCaminho(id, empurrar) {
    const caminho = PROJECTS[id].path;
    if (empurrar && location.pathname !== caminho) history.pushState({ project: id }, '', caminho);
  }

  async function trocarPara(id, pouso) {
    if (estado.swapping) return;
    estado.swapping = true;
    const inicio = performance.now();
    await new Promise((resolve) => {
      const tick = (agora) => {
        estado.smoke = Math.min(1, (agora - inicio) / 700);
        if (estado.smoke < 1) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
    opcoes.aoPreencher(id);
    definirCaminho(id, true);
    estado.lid = cena.definirAberturaTampa(pouso === 'end' ? 1 : 0);
    window.scrollTo(0, pouso === 'end' ? fimRolagem() : 0);
    const abertura = performance.now();
    await new Promise((resolve) => {
      const tick = (agora) => {
        estado.smoke = Math.max(0, 1 - (agora - abertura) / 700);
        if (estado.smoke > 0) requestAnimationFrame(tick);
        else resolve();
      };
      requestAnimationFrame(tick);
    });
    estado.swapping = false;
  }

  function aoRolar() {
    if (estado.swapping || !estado.ready) return;
    const proximo = nextProjectId(estado.projectId);
    const maximo = document.body.scrollHeight - window.innerHeight;
    if (proximo && window.scrollY >= maximo - 4) trocarPara(proximo, 'hero');
  }

  function aoRoda(evento) {
    if (estado.swapping) {
      evento.preventDefault();
      return;
    }
    const anterior = prevProjectId(estado.projectId);
    if (anterior && window.scrollY <= 0 && evento.deltaY < 0) {
      evento.preventDefault();
      trocarPara(anterior, 'end');
    }
  }

  function sincronizarCaminho() {
    const id = projectIdFromPath();
    if (!estado.ready) {
      estado.projectId = id;
      return;
    }
    if (id !== estado.projectId) opcoes.aoPreencher(id);
  }

  function ligar() {
    window.addEventListener('scroll', aoRolar, { passive: true });
    window.addEventListener('wheel', aoRoda, { passive: false });
    window.addEventListener('popstate', () => {
      sincronizarCaminho();
      window.scrollTo(0, 0);
    });
    window.addEventListener('pageshow', () => {
      sincronizarCaminho();
    });
  }

  return {
    trocarPara,
    definirCaminho,
    fimRolagem,
    ligar
  };
}
