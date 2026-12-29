import { createRenderer } from '../gl/renderer.js';
import { loadTexture } from '../gl/texture.js';
import { assetUrl } from '../lib/asset-url.js';
import { report } from '../lib/log.js';
import { quality } from '../lib/lite-mode.js';
import { screenSize } from '../lib/vec4.js';
import { stats } from '../lib/debug-stats.js';
import { PROJECTS } from '../projects.js';
import { stage } from '../effects.js';
import { loadShaders } from '../shaders/shader-sources.js';
import { composition } from './scene.js';
import { loadScene } from './loaders.js';
import { sky } from './sky.js';
import { lagoon } from './model.js';
import { particles } from './particles/particles.js';
import { terrain } from './terrain/terrain.js';
import { rockTextures } from './terrain/texture-file.js';
import { loadNotebook } from './notebook/glb.js';
import { notebook } from './notebook/notebook.js';
import { postProcess } from './post-process.js';
import { animatedCamera } from './animated-camera.js';
import { orbit } from './orbit-controls.js';
import { handleContext } from './webgl-event.js';
import { manageCanvas } from './canvas-manager.js';
import { smooth } from '../lib/math.js';
import { release } from './easing.js';
import { studioView } from '../ui/specs-notebook-gl.js';

export async function hero(host, step, availability, signal) {
  const renderer = createRenderer(host);
  const level = quality(renderer.capabilities.maxTextureSize);
  const meter = stats(renderer);
  const tracked = promise => promise.then(value => { step(); return value; });
  const [program, script, maps, glb, studio, mist, grain, erosion, dots, posters] = await Promise.all([
    loadShaders(step),
    tracked(loadScene(assetUrl('assets/data/scene.json'))),
    rockTextures(level,step),
    tracked(loadNotebook()),
    tracked(loadTexture('assets/webgl/notebook/studio_ibl.png',{ color:true })),
    tracked(loadTexture('assets/webgl/transition/eco-perlin.png',{ repeat:true })),
    tracked(loadTexture('assets/webgl/transition/eco-blue-noise.png',{ repeat:true })),
    tracked(loadTexture('assets/webgl/transition/eco-datatexture.png',{ repeat:true })),
    tracked(loadTexture('assets/webgl/transition/eco-dot.png',{ repeat:true })),
    Promise.all(Object.values(PROJECTS).map(async project =>
      [project.id,await tracked(loadTexture(project.sections[0].poster,{ color:true }))]))
  ]);
  if (signal.aborted) {
    for (const texture of [studio,mist,grain,erosion,dots,...posters.map(pair => pair[1]),...Object.values(maps)]) texture.dispose();
    renderer.dispose();
    throw Error('Carregamento cancelado');
  }
  const screens = new Map(posters);
  const ctx = composition(renderer,program,level);
  const { shared, camera } = ctx;
  sky(ctx, mist, maps.uRough);
  const water = lagoon(ctx);
  const sparks = particles(ctx);
  const { bake,surface,field } = terrain(ctx,maps,sparks.light);
  const laptop = notebook(ctx,glb,studio);
  const post = postProcess(ctx,{ mist,grain,erosion,dots });
  const move = animatedCamera(camera,script.shots);
  const controls = orbit(host,shared,signal,surface);
  let look, introTime = 0, available = true, dirty = true;

  let phone, requested = false, shown;
  const usesPhone = project => Boolean(project?.phonePoster && project?.phoneVideo);
  function preparePhone() {
    if (requested) return;
    requested = true;
    import('./phone.js').then(module => {
      if (!signal.aborted) return module.loadPhone(ctx,signal);
    }).then(device => {
      if (signal.aborted) { device?.dispose(); return; }
      phone = device;
      if (shown) phone.select(shown);
      dirty = true;
    }).catch(error => {
      if (signal.aborted) return;
      report('Celular 3D',error);
    });
  }

  function select(project, settled = false) {
    shown = project;
    look = ctx.select(project.landscape);
    // Cena Mint Solo (planetas, galáxia e luz ciano) em todos os cases.
    shared.uPoytara.value = 1;
    water.visible = project.landscape === 'lagoon';
    shared.uLuma.value = .3;
    sparks.enable(water.visible);
    controls.reset();
    introTime = settled ? 6 : 0;
    laptop.select(project,screens.get(project.id),settled);
    phone?.select(project);
    if (available) bake();
    sparks.reset();
    dirty = true;
  }

  manageCanvas(host,renderer,level,size => {
    ctx.resize(size);
    post.resize(size);
    screenSize(size.x,size.y,shared.uSize.value);
    dirty = true;
  },signal);
  handleContext(renderer.domElement,() => {
    available = false;
    laptop.play(false);
    phone?.pause();
    availability(false);
  },() => {
    bake(true);
    sparks.reset();
    dirty = available = true;
    availability(true);
  },signal);

  let lastKey = '';
  function draw(state, time, now) {
    if (!available) return;
    const handset = usesPhone(shown);
    if (handset && (state.page>2 || state.specs)) preparePhone();
    // A abertura usa o notebook. Na ficha o celular permanece oculto
    // mesmo se a carga do Mint ainda estiver em andamento.
    const showPhone = handset && state.specs && state.visible;
    laptop.play(!showPhone && state.visible && state.cover<1 && state.motion && !document.hidden);
    if (!showPhone) phone?.update(false,state,time.elapsed);
    glb.model.visible = !showPhone;
    if (!state.visible) { dirty = true; return; }
    const key = [state.motion,showPhone,state.specs,state.cover,state.progress,state.specProgress,state.page,shown?.id].join('/');
    if (!dirty && !state.motion && lastKey === key) return;
    dirty = false;
    lastKey = key;
    renderer.info.reset();
    introTime = state.motion ? introTime+time.delta : Math.max(introTime,6);
    const intro = release(introTime/stage.intro);
    const lunar = !water.visible && !state.specs;
    const seconds = introTime;
    camera.fov = stage.cameraFov;
    if (!lunar) camera.updateProjectionMatrix();
    shared.uTime.value = lunar ? introTime : time.elapsed;
    shared.uPage.value = state.page;
    shared.uAirTime.value = time.elapsed;
    shared.uTravel.value = lunar ? state.progress : 0;
    shared.uVelocity.value = lunar ? state.speed : 0;
    shared.uArrival.value = lunar ? Math.max(smooth(seconds,.31,1.72),state.progress) : 1;
    shared.uDt.value = time.delta;
    if (state.specs || state.cover>=1) controls.reset();
    if (lunar && state.cover>=1) {
      // Enquanto o conteúdo está em primeiro plano só há o fundo animado.
      post.render(1,0);
      return;
    }
    controls.steer(camera,time.delta,state.motion);
    ctx.world.visible = !state.specs;
    shared.uShowcase.value = state.specs ? 1 : 0;
    let opening = Math.max(intro,state.progress);
    if (showPhone) phone?.update(true,state,time.elapsed);
    else if (state.specs) opening = studioView(camera,state);
    else {
      move({ ...state, intro, seconds, target:lunar ? laptop.target : null,
        poytara:shared.uPoytara.value > .5 },shared.uPointer.value);
      if (lunar) {
        controls.illuminate(camera,time.delta,state.motion);
        sparks.illuminate(field,camera);
      } else sparks.tick();
    }
    if (!showPhone) laptop.pose({ ...state,time:time.elapsed,seconds,look,opening,intro });
    post.render(state.cover,state.specs ? .06 : look.bloom);
    meter?.(now);
  }
  document.addEventListener('visibilitychange',() => {
    if (document.hidden) {
      laptop.play(false);
      phone?.pause();
    } else dirty = true;
  },{ signal });
  signal.addEventListener('abort', () => {
    phone?.dispose();
    laptop.dispose();
    ctx.dispose();
    for (const map of [studio,mist,grain,erosion,dots,...screens.values(),...Object.values(maps)]) map.dispose();
    renderer.dispose();
  },{ once:true });
  return { select, draw, program, lite:level.lite };
}
