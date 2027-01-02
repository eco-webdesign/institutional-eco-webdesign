import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// ImageBitmapLoader busca blob: ; o preview do painel declara connect-src sem blob.
// TextureLoader usa <img>, e img-src já permite blob:. Sem isso o GLB inteiro falha
// se a CSP do preview passar de relatório para bloqueio.
export async function loadGltf(url) {
  const original = globalThis.createImageBitmap;
  try {
    globalThis.createImageBitmap = undefined;
    return await new GLTFLoader().loadAsync(url);
  } finally {
    globalThis.createImageBitmap = original;
  }
}
