import { expand } from './shader.js';

export function registry(files, pairs) {
  const programs = new Map();
  for (const { name, vertex, fragment } of pairs) {
    if (programs.has(name)) throw Error('Programa duplicado em ' + name);
    programs.set(name, Object.freeze({
      name, vertexShader: expand(files, vertex), fragmentShader: expand(files, fragment)
    }));
  }
  return name => {
    if (!programs.has(name)) throw Error('Programa desconhecido ' + name);
    return programs.get(name);
  };
}
