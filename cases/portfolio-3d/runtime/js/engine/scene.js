import { Scene, Group, HemisphereLight, DirectionalLight, Color, FogExp2 } from 'three';
import { createCamera } from './camera.js';
import { sceneParams } from './params.js';
import { shaderFactory } from './shader-material.js';
import { materials } from './scene-material.js';
import { targets } from './render-target.js';
import { looks } from '../effects.js';

export function composition(renderer, program, quality) {
  const scene = new Scene(), world = new Group();
  const params = sceneParams(looks.basalt);
  const shaders = shaderFactory(program,params.shared);
  const rt = targets(renderer);
  const camera = createCamera();
  const sun = new DirectionalLight(0xfff2dc,1.6);
  const fill = new HemisphereLight(0xbde8ff,0x294665,.8);
  sun.position.set(3,5,4);
  scene.add(world,sun,fill);
  scene.background = new Color('#071922');

  function select(landscape) {
    const water = landscape === 'lagoon';
    const look = looks[landscape];
    params.select(look,water);
    sun.position.set(water ? -3 : -4,5,water ? 4 : -6);
    // Os materiais nativos do GLB também recebem a dispersão da atmosfera.
    scene.fog = water ? null : new FogExp2(0x80a8cc,.078);
    fill.intensity = water ? .8 : 1.45;
    sun.intensity = water ? 1.6 : 2.1;
    sun.color.set(look.colors.uSun);
    return look;
  }
  function dispose() {
    const seen = new Set();
    scene.traverse(object => {
      for (const resource of [object.geometry,object.material,object.material?.map]) {
        if (resource?.dispose && !seen.has(resource)) {
          resource.dispose();
          seen.add(resource);
        }
      }
    });
    rt.dispose();
    shaders.dispose();
  }
  return { ...camera, scene, world, rt, mat:materials(shaders), shared:params.shared, quality, select, dispose };
}
