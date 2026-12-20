/** Conteúdo dos projetos. Só ativos já publicados no portfólio. */

export const PROJECT_ORDER = ['poytara', 'maria-brasileira'];

export const PROJECTS = {
  poytara: {
    id: 'poytara',
    landscape: 'basalt',
    path: '/vitrine-de-projetos/poytara',
    title: 'Eco Webdesign — Poytara',
    words: [
      'Dezembro de 2020',
      'Desenvolvimento de site personalizado',
      'Desenho e prototipação de UX & UI',
      'SEO avançado'
    ],
    clientLogo: 'assets/brand/client-logo-v2.svg',
    clientAlt: 'Poytara',
    video: 'assets/screen/poytara-scroll.mp4',
    videoWebm: 'assets/screen/poytara-scroll.webm',
    sections: [
      {
        layout: 'left',
        video: 'assets/screen/poytara-scroll.mp4',
        poster: 'assets/case-poytara/poytara-home.jpg',
        alt: 'Navegação pelo site da Poytara',
        label: 'Poytara',
        title: 'A Poytara é uma marca de rações premium para peixes e répteis que busca revolucionar através de pesquisa e desenvolvimento para criar produtos naturais e de baixo impacto ambiental.'
      },
      {
        layout: 'right',
        image: 'assets/case-poytara/poytara-home.jpg',
        alt: 'Página inicial do site da Poytara',
        label: 'O projeto',
        meta: [
          ['Data', 'Dezembro de 2020'],
          ['Cliente', 'Poytara Indústria, Comércio, Importação e Exportação de Rações e Equipamentos Ltda.'],
          ['Serviços', ['Desenvolvimento de site personalizado', 'Desenho e prototipação de UX & UI', 'SEO Avançado']],
          ['Tempo de desenvolvimento', '6 meses'],
          ['Link', 'poytara.com.br', 'https://www.poytara.com.br/']
        ]
      },
      {
        layout: 'wide',
        image: 'assets/case-poytara/poytara-produtos.jpg',
        alt: 'Catálogo de produtos do site da Poytara',
        label: 'Objetivo',
        title: 'Ilustrar e destacar cada detalhe que compõe um produto',
        text: 'O principal objetivo no webdesign da Poytara foi apresentar seus produtos buscando ilustrar e destacar cada detalhe que compõe um produto, desde as embalagens, ingredientes das rações até a sua forma final.'
      }
    ],
    carousel: [
      ['assets/case-poytara/carousel/home-desktop.jpg', 'Home'],
      ['assets/case-poytara/carousel/catalogo-desktop.jpg', 'Catálogo'],
      ['assets/case-poytara/carousel/catalogo-black-desktop.jpg', 'Busca Black'],
      ['assets/case-poytara/carousel/home-mobile.jpg', 'Home'],
      ['assets/case-poytara/carousel/catalogo-mobile.jpg', 'Catálogo'],
      ['assets/case-poytara/carousel/produto-betta-desktop.jpg', 'Produto Betta'],
      ['assets/case-poytara/carousel/pets-mobile.jpg', 'Pets'],
      ['assets/case-poytara/carousel/nossa-historia-mobile.jpg', 'Nossa História'],
      ['assets/case-poytara/carousel/produto-kinguio-desktop.jpg', 'Produto Kinguio'],
      ['assets/case-poytara/carousel/pets-desktop.jpg', 'Pets'],
      ['assets/case-poytara/carousel/produto-betta-mobile.jpg', 'Produto Betta'],
      ['assets/case-poytara/carousel/catalogo-black-mobile.jpg', 'Busca Black'],
      ['assets/case-poytara/carousel/nossa-historia-desktop.jpg', 'Nossa História'],
      ['assets/case-poytara/carousel/produto-kinguio-mobile.jpg', 'Produto Kinguio'],
      ['assets/case-poytara/carousel/onde-comprar-mobile.jpg', 'Onde Comprar'],
      ['assets/case-poytara/carousel/onde-comprar-desktop.jpg', 'Onde Comprar']
    ],
    specs: [
      { title: '02 Cores', colors: [['#075B2D', 'Primária'], ['#000000', 'Secundária']] },
      { title: '02 Fontes', items: ['Cabeçalhos - Montserrat', 'Parágrafos - Akrobat'] },
      { title: 'Animações e Conceitos', items: ['Smooth Scroll', 'Parallax', 'Carrosseis'] }
    ]
  },
  'maria-brasileira': {
    id: 'maria-brasileira',
    landscape: 'basalt',
    path: '/vitrine-de-projetos/maria-brasileira',
    title: 'Maria Brasileira — Eco Webdesign',
    words: [
      'Limpeza Residencial',
      'Limpeza Empresarial',
      'Passadoria',
      'Limpeza de Vidros'
    ],
    clientLogo: 'assets/case-maria/logo-maria-brasileira-verde.svg',
    clientAlt: 'Maria Brasileira',
    video: 'assets/case-maria/video-limpeza-residencial-1080.mp4',
    sections: [
      {
        layout: 'left',
        video: 'assets/case-maria/video-limpeza-residencial-1080.mp4',
        poster: 'assets/case-maria/imagem-limpeza-residencial.jpg',
        alt: 'Limpeza residencial Maria Brasileira',
        label: 'Maria Brasileira',
        title: 'Limpeza que transforma, confiança que conquista.',
        text: 'A Maria Brasileira transforma limpeza em cuidado, com profissionais preparados e um padrão que você pode confiar.'
      },
      {
        layout: 'right',
        image: 'assets/case-maria/maria.jpg',
        alt: 'Maria Brasileira',
        label: 'O projeto',
        meta: [
          ['Cliente', 'Maria Brasileira Franchising Ltda.'],
          ['Link', 'mariabrasileira.com.br', 'https://www.mariabrasileira.com.br/']
        ]
      },
      {
        layout: 'wide',
        image: 'assets/case-maria/imagem-limpeza-empresarial.jpg',
        alt: 'Limpeza empresarial Maria Brasileira',
        label: 'Serviços',
        title: 'Serviços da Maria Brasileira',
        text: 'Limpeza Residencial. Limpeza Empresarial. Passadoria. Limpeza de Vidros.'
      }
    ],
    carousel: [],
    specs: []
  }
};

const INTERAGO_PATHS = {
  poytara: '/vitrine-de-projetos/poytara',
  'maria-brasileira': '/vitrine-de-projetos/maria-brasileira'
};

function normalizePath(pathname) {
  return String(pathname || '/').replace(/\/+$/, '') || '/';
}

function hintedProject() {
  if (typeof document === 'undefined') return null;
  const hinted = document.documentElement.getAttribute('data-project');
  return hinted === 'maria-brasileira' || hinted === 'poytara' ? hinted : null;
}

export function isPortfolioPath(pathname = (typeof location === 'undefined' ? '/' : location.pathname)) {
  const path = normalizePath(pathname);
  return path === INTERAGO_PATHS.poytara || path === INTERAGO_PATHS['maria-brasileira']
    || path.endsWith(INTERAGO_PATHS.poytara) || path.endsWith(INTERAGO_PATHS['maria-brasileira']);
}

export function projectPath(id) {
  if (typeof location !== 'undefined' && !isPortfolioPath(location.pathname)) return null;
  return INTERAGO_PATHS[id] || INTERAGO_PATHS.poytara;
}

export function projectIdFromPath(pathname = location.pathname) {
  const path = normalizePath(pathname);
  if (path === INTERAGO_PATHS['maria-brasileira'] || path.endsWith(INTERAGO_PATHS['maria-brasileira'])) {
    return 'maria-brasileira';
  }
  if (path === INTERAGO_PATHS.poytara || path.endsWith(INTERAGO_PATHS.poytara)) return 'poytara';
  const hinted = hintedProject();
  if (hinted) return hinted;
  return 'poytara';
}

export function nextProjectId(id) {
  const i = PROJECT_ORDER.indexOf(id);
  return i >= 0 && i < PROJECT_ORDER.length - 1 ? PROJECT_ORDER[i + 1] : null;
}

export function prevProjectId(id) {
  const i = PROJECT_ORDER.indexOf(id);
  return i > 0 ? PROJECT_ORDER[i - 1] : null;
}
