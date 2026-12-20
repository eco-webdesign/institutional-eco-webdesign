# Dependências locais

- Three.js 0.187.0 está em `runtime/vendor/three/`. O mapa de importação resolve `three` e `three/addons/`. A licença MIT acompanha a biblioteca.
- O GSAP 3.12.7 está em `runtime/js/vendor/gsap/`. O carregamento dispensa CDN. CSSPlugin integra o núcleo, ScrollTrigger coordena a entrada dos textos e importa Observer. Os três módulos de utilitários permanecem disponíveis para importação sob demanda.
- A galeria usa a rolagem nativa. O documento `LICENCAS.md` identifica as licenças e os avisos que acompanham o pacote.
