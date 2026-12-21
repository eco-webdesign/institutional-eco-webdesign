import { Vector2, Vector3 } from 'three';
import { pointerNDC } from '../lib/vec2.js';
import { gyro } from './gyroscope.js';
import { lampRay, terrainRay } from './ray.js';
import { damp, progress, smooth } from '../lib/math.js';

export function orbit(host, shared, signal, surface) {
  const goal = new Vector2(), prior = new Vector2(), lamp = new Vector3(-2,.72,0);
  const cast = lampRay(), pick = terrainRay(surface);
  const fine = matchMedia('(any-pointer: fine)');
  const ring = document.querySelector('.eco-pointer');
  const viewHit = new Vector3();
  let proximity = .5;
  let active = false, mouse = false, tracked = false, energy = 0, visibility = 0;
  window.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return;
    pointerNDC(event,host.getBoundingClientRect(),goal);
    mouse = event.pointerType === 'mouse' && fine.matches;
    if (!active) prior.copy(goal);
    active = true;
  }, { signal, passive:true });
  function leave() {
    goal.set(0,0);
    mouse = active = false;
  }
  document.documentElement.addEventListener('pointerleave',leave,{signal});
  window.addEventListener('blur',leave,{signal});
  // O gesto desloca a câmera em relação ao ponto inicial. Os eventos
  // passivos deixam a rolagem, o zoom e o clique no indicador a cargo do navegador.
  const touchOrigin = new Vector2();
  let touching = false;
  function endTouch() {
    if (touching) leave();
    touching = false;
  }
  window.addEventListener('touchstart', event => {
    if (event.touches.length!==1 || !document.documentElement.classList.contains('eco-poytara-intro')) {
      endTouch();
      return;
    }
    touchOrigin.set(event.touches[0].clientX,event.touches[0].clientY);
    touching = true;
  },{signal,passive:true});
  window.addEventListener('touchmove', event => {
    if (!touching) return;
    if (event.touches.length!==1 || !document.documentElement.classList.contains('eco-poytara-intro')) return endTouch();
    const point = event.touches[0];
    goal.set(2*(point.clientX-touchOrigin.x)/innerWidth,2*(touchOrigin.y-point.clientY)/innerHeight).clampScalar(-1,1);
    active = true;
    mouse = false;
  },{signal,passive:true});
  window.addEventListener('touchend',endTouch,{signal,passive:true});
  window.addEventListener('touchcancel',endTouch,{signal,passive:true});
  gyro(goal,signal);

  function reset() {
    if (proximity !== .5) {
      proximity = .5;
      ring?.style.removeProperty('--eco-proximity');
    }
    tracked = false;
    prior.copy(goal);
    energy = visibility = shared.uLampPower.value = 0;
  }
  function steer(camera,dt,motion) {
    const pointer = shared.uPointer.value;
    if (!motion) pointer.set(0,0);
    else pointer.lerp(goal,1-Math.exp(-4*dt));
    if (!shared.uMaria.value) return;
    if (active && motion) cast(camera,pointer,lamp);
    else lamp.set(-2,.72,0);
    shared.uLamp.value.lerp(lamp,1-Math.exp(-6*dt));
  }
  // Use o primeiro ponto da pedra, antes de elevar e amortecer a lanterna.
  // A profundidade na câmera evita encolher o anel só por ir para os lados.
  function sizeRing(camera,hit,dt) {
    if (!mouse || !ring || ring.hidden || !document.documentElement.classList.contains('eco-poytara-intro')) return;
    const depth = hit ? -viewHit.copy(lamp).applyMatrix4(camera.matrixWorldInverse).z : 20;
    const target = progress(1/Math.max(depth,1),1/20,1/5.5);
    proximity = damp(proximity,target,16,dt);
    const value = proximity.toFixed(3);
    if (ring.style.getPropertyValue('--eco-proximity') !== value) {
      ring.style.setProperty('--eco-proximity',value);
    }
  }
  // A lanterna recebe o mouse real após atualizar a câmera. O amortecimento
  // da paralaxe permanece independente do atraso da luz no espaço da cena.
  function illuminate(camera,dt,motion) {
    if (!motion) return reset();
    const hit = mouse && pick(camera,goal,lamp);
    sizeRing(camera,hit,dt);
    const speed = hit ? Math.min(1,goal.distanceTo(prior)/Math.max(.001,1.2*dt)) : 0;
    prior.copy(goal);
    energy = damp(energy,speed,1/(speed>energy ? .15 : .9),dt);
    visibility = damp(visibility,hit ? 1 : 0,1/.35,dt);
    const focus = shared.uLamp.value;
    if (hit) {
      // Afastar o foco da parede exposta e elevá-lo sobre o piso.
      const step = .13;
      const slopeX = surface(lamp.x+step,lamp.z)-surface(lamp.x-step,lamp.z);
      const slopeZ = surface(lamp.x,lamp.z+step)-surface(lamp.x,lamp.z-step);
      const steep = smooth(Math.hypot(slopeX,slopeZ),.23,.75);
      lamp.lerp(camera.position,(.10+.025*steep)/Math.max(.5,lamp.distanceTo(camera.position)));
      lamp.y += .48-.03*steep;
      if (!tracked) focus.copy(lamp);
      else focus.lerp(lamp,1-Math.exp(-dt/.14));
      tracked = true;
    } else if (visibility<.01) tracked = false;
    const far = smooth(focus.distanceTo(camera.position),4,14);
    shared.uLampPower.value = tracked ? visibility*energy*(1-.55*far) : 0;
  }
  return { steer,illuminate,reset };
}
