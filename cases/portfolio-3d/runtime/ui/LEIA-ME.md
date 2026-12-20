# UI do runtime 8092

Interface da página, extraída do `boot.js`.

- `preloader.js` — percentual e fechamento da tela de carga
- `heroi.js` — palavras, logo do cliente e fade do herói
- `fumaca.js` — cobertura 2D da transição
- `case.js` — blocos do case, vídeo e especificações
- `carrossel.js` — faixa de telas pela rolagem
- `lightbox.js` — ampliação de uma tela do carrossel

## Integração atual

A entrada ativa usa os componentes `preloader.js`, `heroi.js`, `case.js` e `lightbox.js` desta pasta. A navegação, o carrossel e as transições são coordenados por `runtime/js/ui/`.
