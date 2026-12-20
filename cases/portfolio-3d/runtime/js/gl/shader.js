export function expand(files, path, chain = []) {
  if (chain.includes(path)) throw Error('Ciclo GLSL em ' + [...chain, path].join(' → '));
  const source = files.get(path);
  if (!source?.trim()) throw Error('Fonte GLSL ausente em ' + path);
  return source.replace(/^\s*#include "(\w+)"\s*$/gm, (_, chunk) =>
    expand(files, 'includes/' + chunk + '.glsl', [...chain, path]));
}
