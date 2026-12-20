import { assetUrl } from '../lib/asset-url.js';
import { tween } from '../engine/tween.js';
import { reduced } from '../lib/reduced-motion.js';

export function smokeCover(canvas) {
  const image = new Image();
  image.crossOrigin = 'anonymous';
  image.src = assetUrl('assets/webgl/transition/eco-perlin.png');
  const ctx = canvas.getContext('2d');
  function prepare() {
    canvas.width = 720;
    canvas.height = Math.round(720*innerHeight/innerWidth);
    ctx.fillStyle = '#05151f';
    ctx.fillRect(0,0,canvas.width,canvas.height);
    if (image.naturalWidth) {
      ctx.globalAlpha = .09;
      ctx.drawImage(image,0,0,canvas.width,canvas.height);
    }
  }
  return (hide, signal) => {
    if (hide) prepare();
    return tween(reduced() ? 0 : 480,t => {
      const amount = hide ? t : 1-t;
      canvas.style.opacity = String(amount);
      canvas.style.transform = 'scale(' + (1.25-.25*amount) + ')';
    },signal);
  };
}
