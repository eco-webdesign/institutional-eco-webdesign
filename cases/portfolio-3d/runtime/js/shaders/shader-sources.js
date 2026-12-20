import { registry } from '../gl/shader-registry.js';
import { loadText } from '../engine/loaders.js';

const names = ['bloom','carousel','dust','dust/dustLight','heightMap','lightBake','model',
  'notebook','notebook/notebookLight','notebook/notebookScreen','particleLightMap','points',
  'reveal','sky','terrain','transition','updatePositions'];
const chunks = ['airFog','dustMotion','hash','noise','simplex34','skyInclude','textureBlend','tonemap'];
export const pairs = names.map(entry => {
  const [folder, name = folder] = entry.split('/');
  const base = folder + '/' + name;
  return { name, vertex: base + '.vs.glsl', fragment: base + '.fs.glsl' };
});

export async function loadShaders(step) {
  const paths = pairs.flatMap(pair => [pair.vertex, pair.fragment]).concat(chunks.map(name => 'includes/' + name + '.glsl'));
  const files = await Promise.all(paths.map(async path => {
    const text = await loadText(new URL(path, import.meta.url));
    step?.();
    return [path, text];
  }));
  return registry(new Map(files), pairs);
}
