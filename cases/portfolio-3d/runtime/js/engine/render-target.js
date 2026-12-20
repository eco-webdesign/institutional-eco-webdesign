import { ShaderMaterial, WebGLRenderTarget, OrthographicCamera, Mesh } from 'three';
import { targetFormat } from '../gl/texture-formats.js';
import { quad } from './geometry.js';

export function targets(renderer) {
  const buffers = [];
  const camera = new OrthographicCamera(-1,1,1,-1,0,2);
  const plane = new Mesh(quad(), null);
  plane.frustumCulled = false;

  function allocate(width, height = width, options = {}) {
    const buffer = new WebGLRenderTarget(width,height,{
      ...targetFormat(renderer,options.data), depthBuffer: !!options.depth, stencilBuffer: false
    });
    if (options.depth && renderer.capabilities.maxSamples >= 2 && options.msaa) buffer.samples = 2;
    buffers.push(buffer);
    return buffer;
  }

  function draw(destination, object, view = camera) {
    const previous = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(destination);
      if (object.isMaterial) {
        plane.material = object;
        renderer.render(plane,camera);
      } else renderer.render(object,view);
    } finally {
      renderer.setRenderTarget(previous);
    }
  }

  // Copiar as alturas dos vértices uma vez, sem baixar o alvo de 3072².
  // Dois bytes por altura permitem ler o mesmo valor em GPUs sem readFloat.
  function sampleGrid(map,side) {
    const copy = new WebGLRenderTarget(side,side,{depthBuffer:false});
    const material = new ShaderMaterial({
      depthTest:false, depthWrite:false,
      uniforms:{field:{value:map}, intervals:{value:side-1}},
      vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:`
        uniform sampler2D field;
        uniform float intervals;
        void main(){
          vec2 uv = (gl_FragCoord.xy-.5)/intervals;
          float packedY = floor(textureLod(field,uv,0.).r*65535.+.5);
          gl_FragColor = vec4(floor(packedY/256.),mod(packedY,256.),0.,255.)/255.;
        }`
    });
    const rgba = new Uint8Array(side*side*4);
    const vertices = new Float32Array(side*side);
    try {
      draw(copy,material);
      renderer.readRenderTargetPixels(copy,0,0,side,side,rgba);
      for (let i=0;i<vertices.length;i++) vertices[i]=(rgba[i*4]*256+rgba[i*4+1])*6/65535-5;
      return vertices;
    } finally {
      material.dispose();
      copy.dispose();
    }
  }

  function pair(side) {
    let first = allocate(side,side,{ data:true }), second = allocate(side,side,{ data:true });
    return {
      get current() { return first.texture; },
      swap(program) {
        draw(second,program);
        [first,second] = [second,first];
      }
    };
  }
  function dispose() {
    buffers.forEach(buffer => buffer.dispose());
    plane.geometry.dispose();
  }
  function alpha(value) {
    if (value === undefined) return renderer.getClearAlpha();
    renderer.setClearAlpha(value);
  }
  return { allocate, draw, pair, sampleGrid, dispose, alpha };
}
