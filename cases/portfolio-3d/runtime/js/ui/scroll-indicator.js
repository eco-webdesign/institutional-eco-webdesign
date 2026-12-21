import { jumpTo } from './smooth-scroll.js';

export function indicator(node, section) {
  const button = document.createElement('button');
  button.className = 'hero__scroll';
  button.type = 'button';
  button.innerHTML = '<span aria-hidden="true">↓</span><b>Explorar projeto</b>';
  const prompt = document.createElement('span');
  prompt.className = 'eco-descent';
  prompt.textContent = 'Desça para continuar';
  prompt.insertAdjacentHTML('beforeend','<svg viewBox="0 0 20 52" preserveAspectRatio="none" aria-hidden="true"><path d="M10 0V52" stroke="currentColor" stroke-width="1.5" fill="none"/></svg>');
  button.append(prompt);
  const wave = prompt.querySelector('svg');
  const path = wave.querySelector('path');
  button.onclick = () => jumpTo(section);
  node.replaceWith(button);
  let straightLine = false;
  return (progress,seconds,poytara) => {
    if (straightLine !== poytara) {
      straightLine = poytara;
      button.classList.toggle('hero__scroll--line',straightLine);
      if (straightLine) wave.remove();
      else prompt.append(wave);
    }
    if (!straightLine && document.body.classList.contains('is-rock-scene') && progress<.3) {
      const cursor = (seconds%1.8)/1.8;
      const bump = 7*Math.sin(cursor*Math.PI*2)*Math.sin(cursor*Math.PI);
      const y = 80*cursor-14;
      path.setAttribute('d',`M10 0V${y-14}Q${10+bump} ${y-7} 10 ${y}T10 ${y+14}V52`);
    }
    button.style.setProperty('--arc',Math.round(progress*360)+'deg');
    button.tabIndex = progress > .3 ? -1 : 0;
  };
}
