import { clamp, damp } from '../lib/math.js';
import { report } from '../lib/log.js';

export function reveal(root, layer, signal) {
  const pictures = [...root.querySelectorAll('.case-block > img,.case-media video')];
  for (const image of pictures) {
    if (image.tagName!=='IMG') continue;
    const container = document.createElement('div');
    container.className = 'case-figure';
    image.replaceWith(container);
    container.append(image);
  }
  const mouse = {x:-1,y:-1};
  const fine = matchMedia('(pointer:fine)');
  document.addEventListener('pointermove',e=>{
    if (e.pointerType==='touch') return;
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  },{passive:true,signal});
  document.documentElement.addEventListener('pointerleave',()=>{ mouse.x=-1; },{signal});
  const panels = pictures.map(image=>({
    image,amount:0,from:0,goal:0,elapsed:0,hover:0,pointer:{x:.5,y:.5},mode:'reveal'
  }));
  function draw(motion,card,dt) {
    if (!layer) return;
    if (!motion) return layer.clear();
    const visible = [];
    for (const panel of panels) {
      const r = panel.image.getBoundingClientRect();
      const ready = panel.image.tagName==='VIDEO'
        ? panel.image.readyState>=2 : panel.image.complete && panel.image.naturalWidth>0;
      const goal = ready && r.top<innerHeight && r.bottom>0 ? 1 : 0;
      if (goal!==panel.goal) {
        panel.goal = goal;
        panel.from = panel.amount;
        panel.elapsed = 0;
      }
      // Na inversão de uma rolagem curta, continuar do quadro que já apareceu.
      panel.elapsed += dt;
      panel.amount = panel.from+(goal-panel.from)*clamp(panel.elapsed/1.5);
      if (!goal) {
        panel.hover = 0;
        continue;
      }
      panel.rect = r;
      const x = (mouse.x-r.x)/r.width, y = 1-(mouse.y-r.y)/r.height;
      const over = fine.matches && panel.amount===1 && x>=0 && y>=0 && x<=1 && y<=1;
      if (over) {
        panel.pointer.x = damp(panel.pointer.x,x,14,dt);
        panel.pointer.y = damp(panel.pointer.y,y,14,dt);
      }
      panel.hover = damp(panel.hover,over?1:0,over?9:5,dt);
      if (panel.amount<1 || panel.hover>.001) visible.push(panel);
    }
    if (card) {
      for (const image of card.images) {
        const rect = image.getBoundingClientRect();
        if (rect.right<=0 || rect.left>=innerWidth || rect.bottom<=0 || rect.top>=innerHeight) continue;
        visible.push({image,rect,mode:'carousel',hover:0,pointer:mouse,amount:card.velocity});
      }
    }
    layer.render(visible,performance.now());
  }
  return (motion,card,dt) => {
    try { draw(motion,card,dt); }
    catch (error) {
      layer?.clear();
      layer = null;
      report('Efeito de imagem',error);
    }
  };
}
