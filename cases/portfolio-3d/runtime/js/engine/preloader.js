import { pairs } from '../shaders/shader-sources.js';
export function preloader(adapter) {
  const bar = document.querySelector('[data-preloader]');
  const count = pairs.length*2 + 8 + 12;
  let done = 0;
  bar?.setAttribute('role','progressbar');
  bar?.setAttribute('aria-label','Carregando portfólio');
  function set(percent) {
    bar?.setAttribute('aria-valuenow',String(percent));
    adapter.definir(percent);
  }
  set(2);
  return {
    step() { set(Math.min(96,Math.round(++done/count*96))); },
    async finish() {
      set(100);
      if (document.body.classList.contains('is-rock-scene') &&
          !matchMedia('(prefers-reduced-motion: reduce)').matches) {
        // O palco já foi desenhado, inclusive os passes fora da tela.
        await new Promise(resolve => setTimeout(resolve,670));
      }
      adapter.concluir();
      document.documentElement.classList.add('eco-ready');
    }
  };
}
