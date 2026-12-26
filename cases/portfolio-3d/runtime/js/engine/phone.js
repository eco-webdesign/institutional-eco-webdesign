import { Group, MeshBasicMaterial } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { assetUrl } from '../lib/asset-url.js';
import { loadTexture, videoTexture } from '../gl/texture.js';
import { lensShift } from './math/projection.js';
import { mix } from '../lib/math.js';

// Mint • Editable Screen Handset, CC0. A origem do GLB fica na base.
// No desktop o Mint ocupa a coluna à direita dos cartões. Em telas
// empilhadas, o espaço da tela é medido a partir do fim do painel.
export function framePhone(camera, pivot, state, seconds) {
  const { stacked, opening, specOffset, motion } = state;
  const panelEnd = Number.isFinite(state.panelEnd) ? state.panelEnd : 0;
  const t = motion ? seconds : 0;
  const room = stacked ? Math.max(.08,1-panelEnd) : 1;
  const height = stacked ? Math.min(room*.88,camera.aspect*1.4) : .77;
  const span = height*mix(.88,1,opening);
  camera.fov = 24;
  camera.position.set(0,0,.075/(span*Math.tan(camera.fov*Math.PI/360)));
  camera.lookAt(0,0,0);
  const lift = .007*Math.sin(.92*t)*room;
  const centerY = stacked ? -panelEnd*.5 : .01;
  lensShift(camera,stacked ? 0 : .17,centerY-specOffset+lift);
  const side = stacked ? 1 : -1;
  pivot.rotation.set(
    mix(-.24,-.055,opening),
    side*(mix(.78,.16,opening)+.028*Math.sin(.7*t)),
    side*(mix(-.14,-.024,opening)+.009*Math.sin(.56*t)),
    'YXZ'
  );
}

function release(model) {
  const assets = new Set();
  model.traverse(obj => {
    if (obj.isMesh) {
      assets.add(obj.geometry);
      assets.add(obj.material);
      if (obj.material.map) assets.add(obj.material.map);
    }
  });
  for (const item of assets) item.dispose();
}

function fitPoster(poster) {
  // As coordenadas glTF começam no alto. A captura mantém a largura inteira.
  poster.flipY = false;
  poster.repeat.y = Math.min(1,2*poster.image.width/poster.image.height);
  return poster;
}

export async function loadPhone(ctx, signal) {
  const directory = 'assets/webgl/phone/';
  const { scene:model } = await new GLTFLoader().loadAsync(assetUrl(directory+'editable-screen-handset.glb'));
  if (signal.aborted) { release(model); return; }
  let screen;
  model.traverse(part => {
    if (!part.isMesh) return;
    const material = part.material;
    material.fog = false;
    if (material.name.startsWith('Screen') && part.geometry.hasAttribute('uv')) screen = part;
    if (material.name === 'Anodized titanium') {
      material.color.set('#94b5d9');
      material.envMapIntensity = 1.65;
    }
  });
  if (!screen) { release(model); throw Error('Mint sem superfície de tela'); }

  screen.material.map?.image?.close?.();
  screen.material.map?.dispose();
  screen.material.dispose();
  const display = new MeshBasicMaterial({ fog:false, toneMapped:false });
  display.color.setScalar(1.12);
  screen.material = display;
  // A tela está a apenas 0,04 mm do vidro. Separar os planos em GPUs móveis.
  screen.position.z += .00015;
  const pivot = new Group();
  model.position.y = -.075;
  pivot.add(model);
  pivot.visible = false;
  ctx.scene.add(pivot);

  // O cartaz permanece até haver um quadro decodificado. Nenhum vídeo
  // adicional em movimento reduzido, economia de dados ou fora da ficha.
  let poster, video, texture, playing = false, blocked = false;
  let posterPath = '', videoPath = '', picking = 0;

  function ensureVideo() {
    if (video) return;
    video = Object.assign(document.createElement('video'),{
      muted:true, defaultMuted:true, playsInline:true, loop:true, crossOrigin:'anonymous'
    });
    video.className = 'eco-screen-source';
    video.setAttribute('aria-hidden','true');
    video.dataset.phoneVideo = '';
    video.addEventListener('error',() => { blocked = true; },{ signal });
    document.body.append(video);
    texture = videoTexture(video);
    texture.flipY = false;
  }

  function play(enabled) {
    enabled = enabled && !blocked && poster && videoPath && !navigator.connection?.saveData;
    if (enabled === playing) return;
    playing = enabled;
    if (!enabled) { video?.pause(); return; }
    ensureVideo();
    if (video.getAttribute('src') !== assetUrl(videoPath)) {
      video.src = assetUrl(videoPath);
    }
    video.play().catch(error => {
      if (error.name !== 'AbortError') blocked = true;
    });
  }

  async function select(project) {
    const nextPoster = project?.phonePoster || '';
    const nextVideo = project?.phoneVideo || '';
    if (nextPoster === posterPath && nextVideo === videoPath) return;
    posterPath = nextPoster;
    videoPath = nextVideo;
    blocked = false;
    playing = false;
    video?.pause();
    if (video && nextVideo) {
      video.src = assetUrl(nextVideo);
      video.load();
    }
    if (!nextPoster) return;
    const ticket = ++picking;
    let next;
    try { next = fitPoster(await loadTexture(nextPoster,{ color:true })); }
    catch (error) { return; }
    if (signal.aborted || ticket !== picking) { next.dispose(); return; }
    const previous = poster;
    poster = next;
    display.map = poster;
    display.needsUpdate = true;
    previous?.dispose();
  }

  function update(visible,state,seconds) {
    pivot.visible = visible && !!poster;
    play(visible && state.motion && state.opening>.65 && state.specFade>.5 && !document.hidden);
    if (!visible || !poster) return;
    // Ao inverter a rolagem, segure o último quadro em vez de saltar à home.
    const frameReady = state.motion && !blocked && video?.readyState>=2 && video.currentTime>0;
    const source = frameReady ? texture : poster;
    if (display.map !== source) {
      display.map = source;
      // Three.js decodifica sRGB de vídeo em uma variante própria.
      display.needsUpdate = true;
    }
    framePhone(ctx.camera,pivot,state,seconds);
  }
  function pause() { play(false); }
  function dispose() {
    pause();
    if (video) {
      video.removeAttribute('src');
      video.load();
      video.remove();
      texture.dispose();
    }
    display.map = poster;
    poster?.dispose();
    pivot.removeFromParent();
    release(model);
  }
  return { update, pause, dispose, select };
}
