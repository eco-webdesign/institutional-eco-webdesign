import { Float32BufferAttribute, Vector3 } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { assetUrl } from '../../lib/asset-url.js';

export async function loadNotebook() {
  const { scene:model } = await new GLTFLoader().loadAsync(assetUrl('assets/webgl/notebook/macbook-timblewee.glb'));
  const base = model.getObjectByName('base'), lid = model.getObjectByName('lid');
  const screen = model.getObjectByName('screen');
  if (!base || !lid || !screen?.isMesh) throw Error('GLB sem base, tampa ou tela');
  const geo = screen.geometry;
  if (!geo.hasAttribute('uv')) {
    geo.computeBoundingBox();
    const { min } = geo.boundingBox;
    const size = geo.boundingBox.getSize(new Vector3());
    const pos = geo.getAttribute('position');
    const uv = new Float32Array(pos.count*2);
    for (let i=0; i<pos.count; i++) {
      uv[i*2] = (pos.getX(i)-min.x)/size.x;
      uv[i*2+1] = (pos.getZ(i)-min.z)/size.z;
    }
    geo.setAttribute('uv',new Float32BufferAttribute(uv,2));
  }
  return { model, base, lid, screen };
}
