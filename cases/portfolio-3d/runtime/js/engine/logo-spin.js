import { gsap } from '../vendor/gsap/index.js';

export function revealBrand(node, motion) {
  if (!node) return;
  gsap.killTweensOf(node);
  if (!motion) return gsap.set(node,{ clearProps:'transform,opacity' });
  return gsap.fromTo(node,{ rotationY:-65, y:6, opacity:0 },
    { rotationY:0, y:0, opacity:1, duration:.75, ease:'power3.out', clearProps:'transform,opacity' });
}
