export function abrirLightbox(img) {
  const row = img?.closest('.carousel__row');
  if (!row || document.querySelector('dialog[open]')) return;
  const items = [...row.querySelectorAll('img')];
  let index = items.indexOf(img);
  const dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  dialog.setAttribute('aria-label','Telas do projeto');
  dialog.innerHTML = '<button type="button" class="lb-close" aria-label="Fechar" autofocus>×</button>'+
    '<button type="button" class="lb-back" aria-label="Tela anterior"></button>'+
    '<img alt="" draggable="false"><button type="button" class="lb-forward" aria-label="Próxima tela"></button>'+
    '<p aria-live="polite" aria-atomic="true"><span></span><span></span></p>';
  const picture = dialog.querySelector('img');
  const [counter,caption] = dialog.querySelectorAll('p span');
  const number = n => String(n).padStart(2,'0');
  const motion = !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function show(direction) {
    index = (index+items.length+direction)%items.length;
    const source = items[index];
    picture.src = source.currentSrc || source.src;
    picture.alt = caption.textContent = source.alt;
    counter.textContent = number(index+1)+' / '+number(items.length);
    if (motion && direction) picture.animate([
      {opacity:.22,transform:'translateX('+direction*30+'px)'},{opacity:1,transform:'none'}
    ],{duration:220,easing:'ease-out'});
  }
  dialog.querySelector('.lb-close').onclick = () => dialog.close();
  dialog.querySelector('.lb-back').onclick = () => show(-1);
  dialog.querySelector('.lb-forward').onclick = () => show(1);
  dialog.onkeydown = e => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    show(e.key === 'ArrowRight' ? 1 : -1);
  };
  let start, swiped = false;
  dialog.onpointerdown = e => { start = e.clientX; swiped = false; };
  dialog.onpointerup = e => {
    if (start == null || Math.abs(e.clientX-start)<46) return;
    swiped = true;
    show(e.clientX<start ? 1 : -1);
    start = null;
  };
  dialog.onpointercancel = () => { start = null; };
  dialog.onclick = e => {
    if (swiped) { swiped=false; return; }
    if (e.target === dialog || e.target === picture) dialog.close();
  };
  dialog.onclose = () => {
    dialog.remove();
    if (row.isConnected) row.dispatchEvent(new CustomEvent('galleryreturn',{detail:index}));
  };
  document.body.append(dialog);
  show(0);
  dialog.showModal();
  if (motion) {
    const a = img.getBoundingClientRect(), b = picture.getBoundingClientRect();
    const dx = a.left+a.width/2-innerWidth/2, dy = a.top+a.height/2-innerHeight/2;
    if (b.width) picture.animate([
      {transform:'translate('+dx+'px,'+dy+'px) scale('+a.width/b.width+')'},
      {transform:'none'}
    ],{duration:370,easing:'cubic-bezier(.18,.72,.29,1)'});
  }
}
