import { WebGLRenderer, Texture, VideoTexture, Mesh, OrthographicCamera, Vector2, LinearFilter } from 'three';
import { material } from '../gl/material.js';
import { screenPass } from '../gl/constants.js';
import { quad } from '../engine/geometry.js';
import { report } from '../lib/log.js';

// Um único contexto para as mídias, inclusive quando duas entram na tela
// juntas. Cada quadro só ocupa a área visível da janela.
export function imageLayer(program, signal, compact = false) {
  const camera = new OrthographicCamera(-1,1,1,-1,0,2);
  const maps = new Map(), effects = {};
  const failed = new WeakSet();
  let renderer, plane, disabled = false;
  function init() {
    renderer = new WebGLRenderer({ alpha:true, premultipliedAlpha:true, antialias:false });
    renderer.setClearColor(0,0);
    renderer.autoClear = false;
    renderer.debug.onShaderError = (gl, program, vertex, fragment) => {
      throw Error(gl.getProgramInfoLog(program)+gl.getShaderInfoLog(vertex)+gl.getShaderInfoLog(fragment));
    };
    const canvas = renderer.domElement;
    canvas.className = 'eco-overlay';
    canvas.setAttribute('aria-hidden','true');
    canvas.addEventListener('webglcontextlost',()=>{ disabled=true; clear(); },{signal});
    canvas.addEventListener('webglcontextrestored',()=>{ disabled=false; },{signal});
    for (const name of ['reveal','carousel']) {
      effects[name] = material(program(name),{},{
        uImage:null,uVelocity:0,uReveal:0,uFit:new Vector2(),uPointer:new Vector2(),
        uHover:0,uClock:0,uAspect:1,uScreen:new Vector2()
      },screenPass);
    }
    plane = new Mesh(quad(),effects.reveal);
    plane.frustumCulled = false;
  }
  function forget(image) {
    image.style.opacity = '';
    const source = maps.get(image);
    for (const fx of Object.values(effects)) {
      if (fx.uniforms.uImage.value===source) fx.uniforms.uImage.value=null;
    }
    source.dispose();
    maps.delete(image);
  }
  function clear() {
    for (const item of maps.keys()) forget(item);
    renderer?.domElement.remove();
  }
  function render(items,now) {
    if (disabled || !items.length) return clear();
    if (!renderer) init();
    const canvas = renderer.domElement;
    if (!canvas.isConnected) items[0].image.closest('[data-case]').append(canvas);
    // innerWidth pode incluir a barra de rolagem. Usar a área CSS efetiva
    // evita que a imagem salte de lado ao voltar para o elemento nativo.
    const viewport = canvas.getBoundingClientRect();
    const { width, height } = viewport;
    if (!width || !height) return clear();
    const scale = Math.min(devicePixelRatio,compact ? 1 : 2,
      Math.sqrt((compact ? 900000 : 3840000)/(width*height)));
    const w = Math.round(width*scale), h = Math.round(height*scale);
    if (canvas.width!==w || canvas.height!==h) renderer.setSize(w,h,false);
    renderer.setScissorTest(false);
    renderer.clear();
    const seen = new Set();
    for (const item of items) {
      const { image,rect,amount,hover,pointer,mode } = item;
      const video = image instanceof HTMLVideoElement;
      const x = video ? image.videoWidth : image.naturalWidth;
      const y = video ? image.videoHeight : image.naturalHeight;
      if (!x || !y || !rect.width || !rect.height || failed.has(image) ||
          image.hasAttribute('data-native-only') || image.crossOrigin !== 'anonymous' ||
          (video ? image.readyState < 2 || image.error : !image.complete)) continue;
      if (!maps.has(image)) {
        const texture = video ? new VideoTexture(image) : new Texture(image);
        texture.minFilter = LinearFilter;
        texture.generateMipmaps = false;
        texture.needsUpdate = true;
        // Testar o envio antes de esconder o elemento original. O Three captura
        // alguns erros da API internamente. Isolar uma falha por mídia.
        const gl = renderer.getContext();
        try {
          renderer.initTexture(texture);
          if (gl.isContextLost() || gl.getError() !== gl.NO_ERROR) throw Error('Textura indisponível');
          maps.set(image,texture);
        } catch (error) {
          texture.dispose();
          if (!gl.isContextLost()) {
            failed.add(image);
            report('Textura do case',error);
          }
          continue;
        }
      }
      seen.add(image);
      const ratio = x*rect.height/(y*rect.width);
      plane.material = effects[mode];
      const u = plane.material.uniforms;
      u.uImage.value = maps.get(image);
      u.uFit.value.set(Math.min(1,1/ratio),Math.min(1,ratio));
      u.uVelocity.value = u.uReveal.value = amount;
      u.uHover.value = hover;
      u.uClock.value = now*.001;
      u.uAspect.value = rect.width/rect.height;
      u.uScreen.value.set((rect.x-viewport.x)/width,rect.width/width);
      u.uPointer.value.set(pointer.x,pointer.y);
      // A faixa precisa de espaço acima e abaixo para ambas as bordas
      // acompanharem a curva. O quad de reveal ocupa somente a mídia.
      const pad = mode==='carousel' ? .09*rect.height : 0;
      const left = Math.round((rect.left-viewport.left)*w/width);
      const right = Math.round((rect.right-viewport.left)*w/width);
      const top = Math.round((rect.top-pad-viewport.top)*h/height);
      const bottom = Math.round((rect.bottom+pad-viewport.top)*h/height);
      renderer.setViewport(left,h-bottom,right-left,bottom-top);
      renderer.render(plane,camera);
      image.style.opacity = '0';
    }
    for (const image of maps.keys()) if (!seen.has(image)) forget(image);
  }
  signal.addEventListener('abort',() => {
    clear();
    for (const item of Object.values(effects)) item.dispose();
    plane?.geometry.dispose();
    renderer?.dispose();
  },{ once:true });
  return { clear,render };
}
