# Hospedagem local e caminhos previstos

Este pacote é o ambiente 3D da Eco Webdesign destinado à produção no Interago.
A cena e o código próprios foram montados do zero. Copyright © 2026 Eco Webdesign.
Ver `NOTICE.md`. Ainda não foi publicado.

## Servir localmente

Na pasta `institutional-eco-webdesign-3d-publicacao`:

```bash
python3 -m http.server 8092
```

- `/` e `/poytara/` abrem a Poytara
- `/maria-brasileira/` abre a Maria Brasileira
- No Interago, as rotas públicas são `/vitrine-de-projetos/<case>`

## Caminhos para o GitHub, quando a publicação for autorizada

Repositório previsto: `eco-webdesign/institutional-eco-webdesign`

### Estrutura ativa

- A entrada pública `runtime/js/boot.js` carrega `runtime/js/main.js`.
- `runtime/css/portfolio.css` reúne `style.css` e `case.css`.
- `runtime/js/projects.js` contém os cinco cases. `effects.js` define a paleta e o enquadramento.
- `runtime/js/engine/` reúne cena, câmera, notebook, terreno, partículas e pós-processamento.
- `runtime/js/gl/`, `runtime/js/shaders/` e `runtime/js/lib/` implementam a camada gráfica.
- `runtime/js/ui/` integra a navegação e usa também `runtime/ui/` e `runtime/lib/` da Eco.
- `runtime/vendor/three/` e `runtime/js/vendor/gsap/` contêm as dependências locais.
- `assets/data/scene.json` define os planos da câmera. Modelos, imagens, mapas, vídeos e fontes permanecem em `assets/`.

Preserve o diretório `runtime/` completo. A implementação anterior continua disponível para consulta em `runtime/js/motor/`, `runtime/gl/` e `runtime/shaders/`. A entrada nova usa o motor em `runtime/js/engine/`.

### Caminhos equivalentes na raiz

Os 137 caminhos de `js/` e `css/` na raiz também existem sob `runtime/`. Cada par usa um link físico local, inteiramente dentro do projeto da Eco. Não há vínculo com outra pasta. A entrada preferencial para manutenção é `runtime/`. Ferramentas de edição com salvamento atômico podem separar o par. Git e arquivos ZIP podem materializar duas cópias. Antes de empacotar, compare os bytes de cada par e atualize os caminhos da raiz a partir de `runtime/` se necessário.

Para abrir pela raiz, use os dois estilos `css/style.css` e `css/case.css`, o mesmo mapa de importação e o módulo `js/main.js`. Use apenas uma entrada por página. As três páginas locais já usam o contrato do Interago.

### Testes locais

- `/?lite` reduz pixels, grade e partículas e desliga o bloom e a camada WebGL de imagens.
- `/?stats` exibe as métricas de renderização. `/?gyro` oferece inclinação em dispositivos compatíveis mediante ação do visitante.
- O navegador sem WebGL2 recebe imagem do case e navegação em HTML. A preferência de movimento reduzido interrompe a animação contínua.
- A ordem dos cases é Poytara, Maria Brasileira, Duckbill, American Cookies e Newline. No fim de um case, a prévia do seguinte sobe com imagem e título; o scroll contínuo troca para o título grande do próximo, com fundo contínuo e URL nova. Newline é o último. A roda para cima no início de um case mostra a prévia do anterior e depois volta.

## Carga pelas páginas do Interago

A página do Interago deve definir a base pública dos arquivos e carregar o módulo:

```html
<meta name="eco-asset-base" content="https://SEU-HOST/">
<link rel="stylesheet" href="https://SEU-HOST/runtime/css/portfolio.css">
<script type="importmap">
{
  "imports": {
    "three": "https://SEU-HOST/runtime/vendor/three/build/three.module.js",
    "three/addons/": "https://SEU-HOST/runtime/vendor/three/addons/"
  }
}
</script>
<script type="module" src="https://SEU-HOST/runtime/js/boot.js"></script>
```

`SEU-HOST` aponta para a tag fixa no jsDelivr. As URLs de projeto no Interago são `/vitrine-de-projetos/poytara`, `/vitrine-de-projetos/maria-brasileira`, `/vitrine-de-projetos/duckbill`, `/vitrine-de-projetos/american-cookies` e `/vitrine-de-projetos/newline`. A LP `/maria-brasileira` permanece independente.

Além dos módulos, mantenha a estrutura HTML dos exemplos locais, inclusive os atributos `data-*`, os contêineres da cena e a área dos cases. `window.ECO_ASSET_BASE` tem precedência sobre a meta. Para outra origem, configure CORS para módulos, fontes, vídeos, texturas, GLB, JSON e GLSL. Preserve os tipos MIME dos módulos JavaScript. Valide o host real antes da publicação.

O documento emite `eco:pronto` e `eco:projeto` com o identificador e o caminho do case. `eco:diagnostico` informa indisponibilidade de um recurso.
