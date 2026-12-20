# GL do runtime 8092

Camada fina sobre o Three.js deste pacote.
Não é o motor WebGL2 do estudo em 8091.

- `carregar-shaders.js` — baixa os GLSL de `runtime/shaders/`
- `material-shader.js` — monta `ShaderMaterial` com esses GLSL
- `textura.js` — carrega mapas com a base pública
- `renderizador.js` — cria o `WebGLRenderer` e ajusta o canvas

## Integração atual

Os adaptadores abaixo pertencem ao motor anterior. A cena ativa usa `runtime/js/gl/`, com buffers geridos em `runtime/js/engine/render-target.js`.
