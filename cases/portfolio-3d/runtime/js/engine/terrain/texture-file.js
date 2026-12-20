import { loadTexture } from '../../gl/texture.js';

export async function rockTextures(quality, step) {
  const path = 'assets/webgl/dark_rock_02/dark_rock_02_';
  async function channel(name, size, color = false) {
    const map = await loadTexture(path + name + '_' + size + '.webp',{ repeat:true, color });
    step();
    return map;
  }
  const [uDiffuse,uRough,uRock] = await Promise.all([
    channel('col',quality.texture,true), channel('rough',quality.texture), channel('height','2k')
  ]);
  return { uDiffuse, uRough, uRock };
}
