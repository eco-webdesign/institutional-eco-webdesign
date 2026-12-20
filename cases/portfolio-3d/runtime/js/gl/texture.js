import { RepeatWrapping, SRGBColorSpace, VideoTexture, TextureLoader } from 'three';
import { assetUrl } from '../lib/asset-url.js';

export async function loadTexture(file, { color = false, repeat = false } = {}) {
  const tex = await new TextureLoader().setCrossOrigin('anonymous').loadAsync(assetUrl(file));
  if (color) tex.colorSpace = SRGBColorSpace;
  if (repeat) {
    tex.wrapS = tex.wrapT = RepeatWrapping;
    tex.anisotropy = 4;
  }
  return tex;
}

export function videoTexture(video) {
  const tex = new VideoTexture(video);
  tex.colorSpace = SRGBColorSpace;
  tex.generateMipmaps = false;
  return tex;
}
