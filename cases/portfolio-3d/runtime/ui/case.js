import { urlArquivo } from '../lib/url-arquivo.js';
import { abrirLightbox } from './lightbox.js';

export function montarCase(hospedeiro, projeto) {
  if (!hospedeiro) return;
  const terceiro = projeto.sections[2]?.label || 'Objetivo';
  const rotulos = [
    '01 — ' + (projeto.clientAlt || projeto.sections[0]?.label || ''),
    '02 — O projeto',
    '03 — ' + terceiro
  ];
  const secoes = projeto.sections.map((secao, indice) => {
    const midia = secao.video
      ? `<div class="case-media"><video crossorigin="anonymous" src="${urlArquivo(secao.video)}" poster="${urlArquivo(secao.poster || '')}" muted loop playsinline autoplay></video><button type="button" class="case-play" aria-pressed="true" aria-label="Pausar vídeo"><span class="case-play__ico" aria-hidden="true"></span></button></div>`
      : `<img crossorigin="anonymous" src="${urlArquivo(secao.image)}" alt="${secao.alt || ''}">`;
    const meta = secao.meta
      ? `<dl class="meta">${secao.meta.map((linha) => `<div><dt>${linha[0]}</dt>${[linha[1]].flat().map(valor => `<dd>${linha[2] ? `<a href="${linha[2]}">${valor}</a>` : valor}</dd>`).join('')}</div>`).join('')}</dl>`
      : '';
    const rotulo = rotulos[indice] || secao.label;
    const texto = `<div class="case-copy"><p class="case-label">${rotulo || ''}</p>${secao.title ? `<h2>${secao.title}</h2>` : ''}${secao.text ? `<p>${secao.text}</p>` : ''}${meta}</div>`;
    const layout = secao.layout === 'right' ? 'case-block--right' : secao.layout === 'wide' ? 'case-block--wide' : '';
    return `<article class="case-block ${layout}">${midia}${texto}</article>`;
  }).join('');

  const carrossel = projeto.carousel.length
    ? `<section class="carousel"><div class="carousel__pin"><header class="carousel__header"><div><p class="case-label">04 — As telas</p><h2>UX e UI pensada para todos os dispositivos.</h2></div><p class="case-hint">Role a página para passar pelas telas. Clique numa tela para ampliar.</p></header><div class="carousel__track"><div class="carousel__row">${projeto.carousel.map(([src, legenda], indice) => {
        const phone = src.includes('mobile') ? ' is-phone' : '';
        return `<button type="button" class="carousel__card${phone}" data-caption="${legenda}" data-index="${indice}" aria-label="Ampliar tela ${indice + 1} de ${projeto.carousel.length}: ${legenda}"><img crossorigin="anonymous" src="${urlArquivo(src)}" alt="${legenda}"><span class="carousel__card-caption">${legenda}</span></button>`;
      }).join('')}</div></div><div class="carousel__meta"><progress max="1" value="0" aria-label="Progresso da galeria"></progress><p class="carousel__count">01 / ${String(projeto.carousel.length).padStart(2, '0')}</p></div></div></section>`
    : '';

  const specs = projeto.specs.length
    ? `<section class="specs-scroller"><div class="specs-stage"><div class="specs-panels"><p class="case-label">05 — Especificações</p><h2>Especificações</h2>${projeto.specs.map((bloco) => {
        const corpo = bloco.colors
          ? bloco.colors.map(([hex, nome]) => `<p><span class="swatch" style="background:${hex}"></span>${hex} <span>${nome}</span></p>`).join('')
          : `<ul>${bloco.items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
        return `<div><h3>${bloco.title}</h3>${corpo}</div>`;
      }).join('')}</div></div></section>`
    : '';

  hospedeiro.innerHTML = secoes + carrossel + specs;
  // Se o servidor recusar CORS, a mídia ainda pode ser exibida pelo HTML.
  // Uma única nova tentativa, sem enviar a resposta opaca ao WebGL.
  for (const item of hospedeiro.querySelectorAll('img[crossorigin],video[crossorigin]')) {
    item.addEventListener('error', () => {
      if (!item.isConnected || !item.src || new URL(item.src).origin === location.origin) return;
      const url = item.src;
      item.dataset.nativeOnly = '';
      item.style.opacity = '';
      item.removeAttribute('crossorigin');
      item.src = url;
    }, { once:true });
  }
  hospedeiro.querySelectorAll('.carousel__card').forEach((card) => {
    card.addEventListener('click', () => abrirLightbox(card.querySelector('img')));
  });
  hospedeiro.querySelectorAll('.case-play').forEach((botao) => {
    const video = botao.parentElement?.querySelector('video');
    if (!video) return;
    botao.addEventListener('click', () => {
      if (video.paused) video.play().catch(() => {});
      else video.pause();
      const tocando = !video.paused;
      botao.setAttribute('aria-pressed', tocando ? 'true' : 'false');
      botao.setAttribute('aria-label', tocando ? 'Pausar vídeo' : 'Reproduzir vídeo');
      botao.classList.toggle('is-paused', !tocando);
    });
  });
}

export function criarVeuCase() {
  const veu = document.createElement('div');
  veu.className = 'case-veil';
  veu.setAttribute('data-case-veil', '');
  document.body.appendChild(veu);
  return veu;
}
