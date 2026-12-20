export function atualizarCarrossel() {
  const secao = document.querySelector('.carousel');
  if (!secao) return;
  const faixa = secao.querySelector('.carousel__row');
  const legenda = secao.querySelector('.carousel__caption');
  const conta = secao.querySelector('.carousel__count');
  if (!faixa) return;
  const rect = secao.getBoundingClientRect();
  const alcance = Math.max(1, secao.offsetHeight - window.innerHeight);
  const progresso = Math.max(0, Math.min(1, -rect.top / alcance));
  const maximo = Math.max(0, faixa.scrollWidth - window.innerWidth + 36);
  faixa.style.transform = `translate3d(${-progresso * maximo}px, 0, 0)`;
  const cards = [...secao.querySelectorAll('.carousel__card')];
  const deslocamento = progresso * maximo;
  let indice = 0;
  let melhor = Infinity;
  cards.forEach((card, i) => {
    const ponto = Math.max(0, card.offsetLeft - 30);
    const dist = Math.abs(ponto - deslocamento);
    if (dist < melhor) {
      melhor = dist;
      indice = i;
    }
  });
  if (legenda) legenda.textContent = cards[indice]?.dataset.caption || '';
  if (conta) conta.textContent = `${String(indice + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
}
