export function criarPreloader() {
  const raiz = document.querySelector('[data-preloader]');
  const valor = document.querySelector('[data-preloader-value]');
  const preenchimento = document.querySelector('[data-preloader-fill]');

  function definir(valorPct) {
    const pct = Math.max(0, Math.min(100, Math.round(valorPct)));
    if (valor) valor.textContent = String(pct);
    if (preenchimento) preenchimento.style.width = `${pct}%`;
  }

  function concluir() {
    definir(100);
    raiz?.classList.add('is-done');
  }

  function falhar() {
    if (valor) valor.textContent = 'erro';
  }

  return { definir, concluir, falhar };
}
