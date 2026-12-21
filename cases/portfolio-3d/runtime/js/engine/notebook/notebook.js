import { EquirectangularReflectionMapping, PlaneGeometry, Vector3 } from 'three';
import { stage, looks } from '../../effects.js';
import { normalize } from '../transform.js';
import { orientation } from '../math/quat.js';
import { place } from '../../gl/mesh.js';
import { videoTexture } from '../../gl/texture.js';
import { assetUrl } from '../../lib/asset-url.js';
import { cubicInOut } from '../easing.js';
import { clamp, mix, smooth } from '../../lib/math.js';

export function notebook(ctx, glb, studio) {
  const { model, base, lid, screen } = glb;
  const frame = normalize(model,base,stage.screenWidth);
  ctx.scene.add(frame);
  studio.mapping = EquirectangularReflectionMapping;
  ctx.scene.environment = studio;
  ctx.scene.environmentIntensity = .38;
  const metal = ctx.mat.surface('notebook',{ uStudio:studio });
  model.traverse(object => {
    if (!object.isMesh || object === screen) return;
    const mat = object.material;
    if (mat.name === 'Space_Grey') object.material = metal;
    else if (mat.name.startsWith('Keys')) {
      mat.emissiveIntensity = .32;
      mat.color.set('#7e94a3');
    }
  });
  const display = ctx.mat.surface('notebookScreen',{
    uVideo:null, uPoster:null, uRatio:1.6, uPosterRatio:1.6, uPlaying:0
  });
  const u = display.uniforms;
  screen.material = display;
  const ring = place(ctx.world,'Halo',new PlaneGeometry(5.35,4.2),ctx.mat.light('notebookLight'),{ order:1 });
  ring.rotation.x = -Math.PI/2;
  ring.position.y = .875;
  const basalt = looks.basalt;
  const scale = 2.84 / stage.screenWidth;
  const angle = Math.PI/180;
  const openAngle = 110*angle;
  const level = -1.034 + .85;
  frame.scale.setScalar(scale);
  frame.position.y = level;
  orientation(basalt.yaw,basalt.tilt,-1.5*angle,frame.quaternion);
  lid.rotation.x = -openAngle;
  frame.updateMatrixWorld(true);
  screen.geometry.computeBoundingBox();
  const box = screen.geometry.boundingBox, dimensions = box.getSize(new Vector3());
  const pixel = new Vector3().setFromMatrixScale(screen.matrixWorld);
  const target = {
    center:screen.localToWorld(box.getCenter(new Vector3())),
    up:new Vector3(0,0,1).transformDirection(screen.matrixWorld),
    normal:new Vector3(0,-1,0).transformDirection(screen.matrixWorld),
    hw:dimensions.x*pixel.x/2, hh:dimensions.z*pixel.z/2
  };
  const hinge = frame.worldToLocal(lid.getWorldPosition(new Vector3()));
  // O indicador de câmera do GLB está deslocado para fora da tampa.
  const cameraLight = lid.getObjectByProperty('name','lid_4');
  const details = new Map();
  model.traverse(o => {
    const m = o.material;
    if (m?.emissive && !details.has(m)) details.set(m,m.emissive.clone());
  });
  const sample = document.createElement('canvas');
  sample.width = sample.height = 4;
  const meter = sample.getContext('2d',{ willReadFrequently:true });
  let video, source, triggered, lastSample, readLight, shaded;
  function exposure(seconds) {
    if (!readLight || seconds-lastSample < .18 || video.readyState < 2) return;
    lastSample = seconds;
    try {
      meter.drawImage(video,0,0,4,4);
      const rgba = meter.getImageData(0,0,4,4).data;
      let value = 0;
      for (let i=0;i<rgba.length;i+=4) value += .21*rgba[i]+.72*rgba[i+1]+.07*rgba[i+2];
      ctx.shared.uLuma.value = mix(ctx.shared.uLuma.value,value/(16*255),.52);
    } catch { readLight = false; }
  }

  function clear() {
    if (!video) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.remove();
    source.dispose();
  }
  function select(project, poster, settled = false) {
    clear();
    running = false;
    triggered = settled ? 0 : null;
    readLight = true;
    lastSample = -1;
    ring.visible = project.landscape === 'lagoon';
    video = Object.assign(document.createElement('video'),{
      muted:true, loop:true, playsInline:true, crossOrigin:'anonymous', preload:'auto'
    });
    video.dataset.notebookVideo = '';
    video.className = 'eco-screen-source';
    video.setAttribute('aria-hidden','true');
    const preferWebm = project.videoWebm && !video.canPlayType('video/mp4');
    video.src = assetUrl(preferWebm ? project.videoWebm : project.video);
    document.body.append(video);
    source = videoTexture(video);
    u.uVideo.value = source;
    u.uPoster.value = poster;
    u.uPosterRatio.value = poster.image.width/poster.image.height;
    u.uPlaying.value = 0;
    u.uRatio.value = 1.6;
  }
  let running = false;
  function play(enabled) {
    if (!video || running === enabled) return;
    running = enabled;
    if (enabled) video.play().catch(() => {});
    else video.pause();
  }
  function pose({ time, intro, progress, opening, specs, look, motion, seconds }) {
    const floating = look === basalt && !specs;
    frame.scale.setScalar(floating ? scale : 1);
    frame.position.set(0,0,0);
    if (cameraLight?.material?.name==='Camera_Light') cameraLight.visible = !specs;
    if (shaded!==floating) {
      shaded = floating;
      for (const [m,original] of details) {
        m.emissive.copy(original);
        // A névoa no teclado não deve desbotar a moldura de vidro.
        const keys = m.name.startsWith('Keys');
        const fog = !specs && (!floating || keys);
        if (m.fog!==fog) { m.fog = fog; m.needsUpdate = true; }
        if (keys) m.emissiveIntensity = floating ? .78 : .32;
      }
    }
    if (floating) {
      for (const m of details.keys()) {
        const keys = m.name.startsWith('Keys');
        const amount = keys ? .09-.07*smooth(progress,.33,.82) : .024-.017*progress;
        m.emissive.setRGB(.49*amount,.85*amount,1.3*amount);
      }
      const t = seconds, sway = motion ? (1-.8*cubicInOut(progress)) : 0;
      const phase = (t+.04)*Math.PI*2;
      const wave = (period,shift) => Math.sin(phase/period+shift)*sway;
      const lift = (1-clamp((t-.87)/2.4))**3;
      const pitch = look.tilt+angle*1.8*wave(6.4,.7);
      const roll = angle*(-1.5+2.2*wave(7.8,2.45));
      const yaw = look.yaw+angle*(2.5*wave(8.5,-2.7)-14*lift);
      orientation(yaw,pitch,roll,frame.quaternion);
      const bob = .064*wave(5,0)+.016*wave(2.65,1.3);
      const minY = level-.6+1.733*Math.sin(Math.abs(pitch)+Math.abs(roll));
      frame.position.set(-.06*wave(8.9,4),Math.max(minY,level+bob-.60*lift),.04*wave(7.2,0));
      if (triggered == null && t>=1.42 && (video.readyState>=2 || t>=5.42)) triggered = t+.8;
      if (progress>.04 && (triggered==null || triggered>t)) triggered=t;
      const fraction = !motion ? 1 : triggered==null ? 0 : clamp((t-triggered)/1.8);
      opening = Math.max(cubicInOut(fraction),cubicInOut(progress));
      const settle = Math.sin(Math.PI*clamp((fraction-.58)/.42))*3*angle;
      lid.rotation.x = -mix(.5*angle,openAngle,opening)-settle;
      exposure(seconds);
    } else if (specs) {
      // Manter o painel voltado para quem lê enquanto a base desce.
      // A rotação do conjunto compensa a da tampa ao redor do mesmo eixo.
      const phase = motion ? time*.82 : 0;
      const lidAngle = mix(.5*angle,openAngle,opening);
      const pitch = lidAngle-Math.PI/2+.117;
      const bank = -.009+.006*Math.cos(phase);
      orientation(.137+.011*Math.sin(phase),pitch,bank,frame.quaternion);
      frame.position.copy(hinge).applyQuaternion(frame.quaternion).negate();
      frame.position.y += .018*Math.sin(phase*1.35);
      lid.rotation.x = -lidAngle;
    } else {
      const direction = Math.sign(look.yaw);
      const yaw = look.yaw*(1-progress)+direction*(1-intro)*.32;
      const tilt = mix(look.tilt,.04,progress);
      orientation(yaw,tilt,-yaw*.065,frame.quaternion);
      frame.position.y = stage.floatHeight + (motion ? Math.sin(time*1.15)*.042 : 0);
      lid.rotation.x = -stage.lidAngle*opening;
    }
    u.uOpen.value = opening;
    if (!video || video.error || video.readyState < 2) u.uPlaying.value = 0;
    else if (video.videoHeight) {
      u.uRatio.value = video.videoWidth/video.videoHeight;
      u.uPlaying.value = motion || video.currentTime > 0 ? 1 : 0;
    }
  }
  return { select, play, pose, target, dispose:clear };
}
