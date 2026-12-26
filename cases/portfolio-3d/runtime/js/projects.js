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
    phonePoster: 'assets/case-poytara/carousel/home-mobile.jpg',
    phoneVideo: 'assets/webgl/phone/poytara-mobile-preview.mp4',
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
    title: 'Eco Webdesign | Maria Brasileira',
    words: [
      'Maio de 2026',
      'Consultoria Digital e Webdesign Profissional',
      'Estudos de UX / UI e Sistema de Compras',
      'SEO, Manutenção e Acompanhamento'
    ],
    clientLogo: 'assets/brand/maria-brasileira-logo-white.svg',
    clientAlt: 'Maria Brasileira',
    video: 'assets/screen/maria-scroll.mp4',
    videoWebm: 'assets/screen/maria-scroll.webm',
    phonePoster: 'assets/case-maria/carousel/home-mobile.jpg',
    phoneVideo: 'assets/webgl/phone/maria-mobile-preview.mp4',
    sections: [
      {
        layout: 'left',
        video: 'assets/screen/maria-scroll.mp4',
        poster: 'assets/case-maria/maria-home.jpg',
        alt: 'Navegação pelo site da Maria Brasileira',
        label: 'Maria Brasileira',
        title: 'A Maria Brasileira é a maior rede de limpeza residencial e empresarial do Brasil, com mais de 500 unidades presentes em todos os estados e mais de 1 milhão de atendimentos por ano, unindo praticidade, profissionais treinados e contratação online.'
      },
      {
        layout: 'right',
        image: 'assets/case-maria/maria-home.jpg',
        alt: 'Página inicial do site da Maria Brasileira',
        label: 'O projeto',
        meta: [
          ['Data', 'Maio de 2026'],
          ['Cliente', 'Maria Brasileira Franchising Ltda.'],
          [
            'Serviços',
            [
              'Consultoria Digital',
              'Sistema de Compras',
              'SEO',
              'Webdesign Profissional',
              'Estudos de UX / UI',
              'Manutenção e Acompanhamento'
            ]
          ],
          ['Tempo de desenvolvimento', '12 meses'],
          ['Link', 'mariabrasileira.com.br', 'https://www.mariabrasileira.com.br/']
        ]
      },
      {
        layout: 'wide',
        image: 'assets/case-maria/maria-unidades.jpg',
        alt: 'Busca de unidades e contratação online no site da Maria Brasileira',
        label: 'Objetivo',
        title: 'Conectar clientes à unidade mais próxima e simplificar a contratação online',
        text: 'O principal objetivo no webdesign da Maria Brasileira foi organizar o portfólio completo de serviços e transformar a busca em contratação rápida, conectando cada cliente à unidade mais próxima por geolocalização, CEP ou cidade em uma navegação leve e confiável.'
      }
    ],
    carousel: [
      ['assets/case-maria/carousel/home-desktop.jpg', 'Home'],
      ['assets/case-maria/carousel/servicos-desktop.jpg', 'Serviços'],
      ['assets/case-maria/carousel/unidades-desktop.jpg', 'Unidades'],
      ['assets/case-maria/carousel/home-mobile.jpg', 'Home'],
      ['assets/case-maria/carousel/servicos-mobile.jpg', 'Serviços'],
      ['assets/case-maria/carousel/limpeza-residencial-desktop.jpg', 'Limpeza Residencial'],
      ['assets/case-maria/carousel/unidades-mobile.jpg', 'Unidades'],
      ['assets/case-maria/carousel/sobre-nos-mobile.jpg', 'Sobre Nós'],
      ['assets/case-maria/carousel/limpeza-empresarial-desktop.jpg', 'Limpeza Empresarial'],
      ['assets/case-maria/carousel/passadoria-desktop.jpg', 'Passadoria'],
      ['assets/case-maria/carousel/limpeza-residencial-mobile.jpg', 'Limpeza Residencial'],
      ['assets/case-maria/carousel/limpeza-empresarial-mobile.jpg', 'Limpeza Empresarial'],
      ['assets/case-maria/carousel/sobre-nos-desktop.jpg', 'Sobre Nós'],
      ['assets/case-maria/carousel/passadoria-mobile.jpg', 'Passadoria'],
      ['assets/case-maria/carousel/seja-profissional-mobile.jpg', 'Seja Profissional'],
      ['assets/case-maria/carousel/seja-profissional-desktop.jpg', 'Seja Profissional']
    ],
    specs: [
      {
        title: '03 Cores',
        colors: [
          ['#006A42', 'Primária'],
          ['#FDC738', 'Secundária'],
          ['#104C7C', 'Apoio']
        ]
      },
      {
        title: 'Tipografia',
        items: ['Cabeçalhos - Sua (Bold / Black)', 'Parágrafos - Sua (Regular)']
      },
      {
        title: 'Animações e Conceitos',
        items: ['Smooth Scroll', 'ScrollTrigger & AOS', 'Carrosseis', 'Geolocalização & Checkout Online']
      }
    ]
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
