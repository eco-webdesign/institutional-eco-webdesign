/**
 * Baixa os GLSL do runtime antes de montar os materiais.
 */
const FONTES = {};

const ARQUIVOS = [
  'poytara/rocha.vert.glsl',
  'poytara/rocha.frag.glsl',
  'poytara/ceu.vert.glsl',
  'poytara/ceu.frag.glsl',
  'maria/rocha.vert.glsl',
  'maria/rocha.frag.glsl',
  'maria/ceu.vert.glsl',
  'maria/ceu.frag.glsl',
  'maria/lua.vert.glsl',
  'maria/lua.frag.glsl',
  'maria/nevoa.vert.glsl',
  'maria/nevoa.frag.glsl',
  'maria/particulas.vert.glsl',
  'maria/particulas.frag.glsl'
];

export async function carregarShaders(base = new URL('../shaders/', import.meta.url)) {
  await Promise.all(ARQUIVOS.map(async (arquivo) => {
    const resposta = await fetch(new URL(arquivo, base));
    if (!resposta.ok) {
      throw new Error(`Shader não encontrado: ${arquivo}`);
    }
    FONTES[arquivo] = await resposta.text();
  }));
  return FONTES;
}

export function fonteShader(arquivo) {
  const fonte = FONTES[arquivo];
  if (!fonte) {
    throw new Error(`Shader ainda não carregado: ${arquivo}`);
  }
  return fonte;
}

export function shadersProntos() {
  return ARQUIVOS.every((arquivo) => Boolean(FONTES[arquivo]));
}
