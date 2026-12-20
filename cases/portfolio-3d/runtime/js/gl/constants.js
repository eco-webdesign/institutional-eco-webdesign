import { AdditiveBlending, NoBlending } from 'three';
export const screenPass = Object.freeze({ depthTest: false, depthWrite: false, blending: NoBlending });
export const emission = Object.freeze({ transparent: true, blending: AdditiveBlending, depthWrite: false });
export const transparentSurface = Object.freeze({ transparent: true, depthWrite: false });
