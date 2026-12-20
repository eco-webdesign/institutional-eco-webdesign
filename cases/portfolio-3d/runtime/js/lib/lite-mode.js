import { capabilities } from './device.js';

export function quality(maxTextureSize = 3072) {
  const device = capabilities();
  const lite = new URLSearchParams(location.search).has('lite') || device.saveData ||
    (device.compact && device.touch) || navigator.hardwareConcurrency <= 4;
  // A luz estática tem um alvo próprio. Aumentar a resolução do relevo
  // não precisa multiplicar o custo do cálculo das sombras.
  const compact = device.compact;
  const resolution = lite || compact ? 1024 : device.touch ? 2048 : 3072;
  const fieldSize = Math.min(maxTextureSize,resolution);
  return Object.freeze(lite
    ? { lite, fieldSize, pixels:800000, grid:256, bake:512, side:16, dust:220, texture:'1k' }
    : { lite, fieldSize, pixels:3840000, grid:512, bake:1024, side:32, dust:720, texture:compact ? '1k':'2k' });
}
