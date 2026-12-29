# institutional-eco-webdesign

Material para website institucional da Eco Webdesign.

## Assets via jsDelivr (tag fixa)

Padrão de URL:

```
https://cdn.jsdelivr.net/gh/eco-webdesign/institutional-eco-webdesign@TAG/caminho/do/arquivo
```

Exemplo (notebook Poytara):

```
https://cdn.jsdelivr.net/gh/eco-webdesign/institutional-eco-webdesign@v0.1.0/cases/poytara/notebook/macbook-only.glb
https://cdn.jsdelivr.net/gh/eco-webdesign/institutional-eco-webdesign@v0.1.0/cases/poytara/notebook/lid-poses.json
```

Use sempre uma tag de release (`@vX.Y.Z`), não `@main`, para cache estável.

## Créditos

- MacBook GLB (Sketchfab → Codrops): **CC-BY-4.0** — timblewee
- Demo Codrops / runtime base: **MIT** — Palash Bansal (repalash)

Ver `cases/poytara/notebook/ATTRIBUTION.md` e `cases/poytara/notebook/LICENSE-MIT-repalash.txt`.


## Portfólio 3D (Poytara, Maria Brasileira, Duckbill, American Cookies e Newline)

Pacote em `cases/portfolio-3d/`. Base jsDelivr (tag fixa):

```
https://cdn.jsdelivr.net/gh/eco-webdesign/institutional-eco-webdesign@v0.8.10/cases/portfolio-3d/
```

As páginas Interago carregam `runtime/css/portfolio.css`, o importmap de Three.js e `runtime/js/boot.js` a partir dessa base. Rotas públicas: `/vitrine-de-projetos/poytara`, `/vitrine-de-projetos/maria-brasileira`, `/vitrine-de-projetos/duckbill`, `/vitrine-de-projetos/american-cookies` e `/vitrine-de-projetos/newline`.

## Interago module

`cases/poytara/notebook/scene.mjs` — ES module for the Poytara notebook opening (Three.js). Loads GLB/poses from this same tag via jsDelivr. Include with:

```
<script type="module" src="https://cdn.jsdelivr.net/gh/eco-webdesign/institutional-eco-webdesign@v0.1.1/cases/poytara/notebook/scene.mjs"></script>
```

Os binários da caverna e do notebook antigos permanecem na tag `v0.7.2`. A `main` atual prioriza o portfólio 3D em `cases/portfolio-3d/`.
