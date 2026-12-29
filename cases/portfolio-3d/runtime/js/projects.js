/** Conteúdo dos projetos. Só ativos já publicados no portfólio. */

const MARIA_MC = 'https://cdn-app.interago.com.br/img/jpg/w_0_h_0_q_8/792/mc/cases/maria-brasileira/case-3d/';
const MC_FILE = 'https://cdn-app.interago.com.br/file/792/mc/cases/';

export const PROJECT_ORDER = ['poytara', 'maria-brasileira', 'duckbill', 'american-cookies', 'newline'];

export const PAGE_IDS = {
  poytara: '10507',
  'maria-brasileira': '10510',
  duckbill: '10511',
  'american-cookies': '10512',
  newline: '10509'
};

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
    logoPlain: true,
    titleCompact: true,
    video: 'assets/screen/maria-scroll.mp4',
    videoWebm: 'assets/screen/maria-scroll.webm',
    phonePoster: MARIA_MC + 'home-mobile',
    phoneVideo: 'assets/webgl/phone/maria-mobile-preview.mp4',
    sections: [
      {
        layout: 'left',
        video: 'assets/screen/maria-scroll.mp4',
        poster: MARIA_MC + 'maria-home',
        alt: 'Navegação pelo site da Maria Brasileira',
        label: 'Maria Brasileira',
        title: 'A Maria Brasileira é a maior rede de limpeza residencial e empresarial do Brasil, com mais de 500 unidades presentes em todos os estados e mais de 1 milhão de atendimentos por ano, unindo praticidade, profissionais treinados e contratação online.'
      },
      {
        layout: 'right',
        image: MARIA_MC + 'maria-home',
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
        image: MARIA_MC + 'maria-unidades',
        alt: 'Busca de unidades e contratação online no site da Maria Brasileira',
        label: 'Serviços',
        title: 'Conectar clientes à unidade mais próxima e simplificar a contratação online',
        text: 'O principal objetivo no webdesign da Maria Brasileira foi organizar o portfólio completo de serviços e transformar a busca em contratação rápida, conectando cada cliente à unidade mais próxima por geolocalização, CEP ou cidade em uma navegação leve e confiável.'
      }
    ],
    carousel: [
      [MARIA_MC + 'home-desktop', 'Home'],
      [MARIA_MC + 'servicos-desktop', 'Serviços'],
      [MARIA_MC + 'unidades-desktop', 'Unidades'],
      [MARIA_MC + 'home-mobile', 'Home'],
      [MARIA_MC + 'servicos-mobile', 'Serviços'],
      [MARIA_MC + 'limpeza-residencial-desktop', 'Limpeza Residencial'],
      [MARIA_MC + 'unidades-mobile', 'Unidades'],
      [MARIA_MC + 'sobre-nos-mobile', 'Sobre Nós'],
      [MARIA_MC + 'limpeza-empresarial-desktop', 'Limpeza Empresarial'],
      [MARIA_MC + 'passadoria-desktop', 'Passadoria'],
      [MARIA_MC + 'limpeza-residencial-mobile', 'Limpeza Residencial'],
      [MARIA_MC + 'limpeza-empresarial-mobile', 'Limpeza Empresarial'],
      [MARIA_MC + 'sobre-nos-desktop', 'Sobre Nós'],
      [MARIA_MC + 'passadoria-mobile', 'Passadoria'],
      [MARIA_MC + 'seja-profissional-mobile', 'Seja Profissional'],
      [MARIA_MC + 'seja-profissional-desktop', 'Seja Profissional']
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
  },
  duckbill: {
    id: 'duckbill',
    landscape: 'basalt',
    path: '/vitrine-de-projetos/duckbill',
    title: 'Eco Webdesign | Duckbill',
    words: [
      'Website personalizado',
      'Cardápio e unidades',
      'Awwwards Nominee'
    ],
    clientLogo: 'assets/brand/duckbill-logo-white.svg',
    clientAlt: 'Duckbill',
    logoPlain: true,
    video: MC_FILE + 'duckbill/duckbill-navegacao.mp4',
    videoWebm: MC_FILE + 'duckbill/duckbill-navegacao.webm',
    phonePoster: 'assets/case-duckbill/carousel/home-mobile.jpg',
    phoneVideo: 'assets/webgl/phone/duckbill-mobile-preview.mp4',
    sections: [
      {
        layout: 'left',
        video: MC_FILE + 'duckbill/duckbill-navegacao.mp4',
        poster: 'assets/case-duckbill/duckbill-home.jpg',
        alt: 'Navegação pelo site da Duckbill Cookies e Cafés',
        label: 'Duckbill',
        title: 'A Duckbill Cookies e Cafés apresenta a Casa do Melhor Cookie do Brasil, com cardápio de produtos, caminho até as unidades e a apresentação da franquia.'
      },
      {
        layout: 'right',
        image: 'assets/case-duckbill/duckbill-home.jpg',
        alt: 'Página inicial do site da Duckbill',
        label: 'O projeto',
        meta: [
          ['Data', '[CONFIRMAR]'],
          ['Cliente', 'Duckbill Franchising Ltda.'],
          ['Serviços', ['Website personalizado']],
          ['Tempo de desenvolvimento', '[CONFIRMAR]'],
          ['Link', 'duckbillcookies.com.br', 'https://www.duckbillcookies.com.br/']
        ]
      },
      {
        layout: 'wide',
        image: 'assets/case-duckbill/duckbill-destaque.jpg',
        alt: 'Catálogo de produtos do site da Duckbill',
        label: 'Objetivo',
        title: 'Levar o cardápio e as unidades para cada tela',
        text: 'O webdesign da Duckbill apresenta o cardápio de produtos e oferece o caminho até as unidades. O case registra o reconhecimento Awwwards Nominee.'
      }
    ],
    carousel: [
      ['assets/case-duckbill/carousel/home-desktop.jpg', 'Home'],
      ['assets/case-duckbill/carousel/produtos-desktop.jpg', 'Produtos'],
      ['assets/case-duckbill/carousel/cookie-pistache-desktop.jpg', 'Cookie Pistache'],
      ['assets/case-duckbill/carousel/home-mobile.jpg', 'Home'],
      ['assets/case-duckbill/carousel/produtos-mobile.jpg', 'Produtos'],
      ['assets/case-duckbill/carousel/cookie-ao-leite-desktop.jpg', 'Cookie ao Leite'],
      ['assets/case-duckbill/carousel/unidades-mobile.jpg', 'Unidades'],
      ['assets/case-duckbill/carousel/cookie-pistache-mobile.jpg', 'Cookie Pistache'],
      ['assets/case-duckbill/carousel/unidades-desktop.jpg', 'Unidades'],
      ['assets/case-duckbill/carousel/fale-conosco-desktop.jpg', 'Fale Conosco'],
      ['assets/case-duckbill/carousel/cookie-ao-leite-mobile.jpg', 'Cookie ao Leite'],
      ['assets/case-duckbill/carousel/cookie-ovomaltine-mobile.jpg', 'Cookie Ovomaltine'],
      ['assets/case-duckbill/carousel/trabalhe-conosco-desktop.jpg', 'Trabalhe Conosco'],
      ['assets/case-duckbill/carousel/fale-conosco-mobile.jpg', 'Fale Conosco'],
      ['assets/case-duckbill/carousel/trabalhe-conosco-mobile.jpg', 'Trabalhe Conosco'],
      ['assets/case-duckbill/carousel/cookie-ovomaltine-desktop.jpg', 'Cookie Ovomaltine'],
      ['assets/case-duckbill/carousel/cookie-duo-desktop.jpg', 'Cookie Duo'],
      ['assets/case-duckbill/carousel/cookie-duo-mobile.jpg', 'Cookie Duo']
    ],
    specs: [
      {
        title: '03 Cores',
        colors: [
          ['#DE313B', 'Primária'],
          ['#171717', 'Secundária'],
          ['#f0e5dc', 'Apoio']
        ]
      },
      {
        title: 'Tipografia',
        items: ['Cabeçalhos - Monstro / Abuget', 'Parágrafos - Lato']
      },
      {
        title: 'Animações e Conceitos',
        items: ['Smooth Scroll', 'ScrollTrigger & GSAP', 'Flickity', 'Lenis']
      }
    ]
  },
  'american-cookies': {
    id: 'american-cookies',
    landscape: 'basalt',
    path: '/vitrine-de-projetos/american-cookies',
    title: 'Eco Webdesign | American Cookies',
    words: [
      'Website personalizado',
      'Cardápio e unidades',
      'Expansão da franquia'
    ],
    clientLogo: 'assets/brand/american-cookies-logo.png',
    clientAlt: 'American Cookies',
    logoPlain: true,
    titleCompact: true,
    video: MC_FILE + 'american-cookies/american-cookies-navegacao.mp4',
    videoWebm: MC_FILE + 'american-cookies/american-cookies-navegacao.webm',
    phonePoster: 'assets/case-american-cookies/carousel/home-mobile.jpg',
    phoneVideo: 'assets/webgl/phone/american-cookies-mobile-preview.mp4',
    sections: [
      {
        layout: 'left',
        video: MC_FILE + 'american-cookies/american-cookies-navegacao.mp4',
        poster: 'assets/case-american-cookies/american-cookies-home.jpg',
        alt: 'Navegação pelo site da American Cookies',
        label: 'American Cookies',
        title: 'A American Cookies é uma franquia de cookies artesanais, cafés e bebidas. O site institucional apoia a expansão da marca e a captação de novos franqueados.'
      },
      {
        layout: 'right',
        image: 'assets/case-american-cookies/american-cookies-home.jpg',
        alt: 'Página inicial do site da American Cookies',
        label: 'O projeto',
        meta: [
          ['Data', '[CONFIRMAR]'],
          ['Cliente', 'American Cookies'],
          ['Serviços', ['Website personalizado']],
          ['Tempo de desenvolvimento', '[CONFIRMAR]'],
          ['Link', 'americancookiesbrasil.com.br', 'https://www.americancookiesbrasil.com.br/']
        ]
      },
      {
        layout: 'wide',
        image: 'assets/case-american-cookies/american-cookies-destaque.jpg',
        alt: 'Cardápio de produtos do site da American Cookies',
        label: 'Objetivo',
        title: 'Mostrar o cardápio, a unidade próxima e o convite para franquear',
        text: 'O site apresenta cookies clássicos e recheados, shakes e cafés, ajuda o visitante a encontrar uma unidade e convida a investir na franquia.'
      }
    ],
    carousel: [
      ['assets/case-american-cookies/carousel/home-desktop.jpg', 'Home'],
      ['assets/case-american-cookies/carousel/produtos-desktop.jpg', 'Produtos'],
      ['assets/case-american-cookies/carousel/cookies-desktop.jpg', 'Cookies clássicos'],
      ['assets/case-american-cookies/carousel/home-mobile.jpg', 'Home'],
      ['assets/case-american-cookies/carousel/produtos-mobile.jpg', 'Produtos'],
      ['assets/case-american-cookies/carousel/american-cookie-desktop.jpg', 'American Cookie'],
      ['assets/case-american-cookies/carousel/unidades-mobile.jpg', 'Unidades'],
      ['assets/case-american-cookies/carousel/quem-somos-mobile.jpg', 'Nossa História'],
      ['assets/case-american-cookies/carousel/unidades-desktop.jpg', 'Unidades'],
      ['assets/case-american-cookies/carousel/seja-franqueado-desktop.jpg', 'Seja Franqueado'],
      ['assets/case-american-cookies/carousel/cookies-mobile.jpg', 'Cookies clássicos'],
      ['assets/case-american-cookies/carousel/american-cookie-mobile.jpg', 'American Cookie'],
      ['assets/case-american-cookies/carousel/quem-somos-desktop.jpg', 'Nossa História'],
      ['assets/case-american-cookies/carousel/contato-mobile.jpg', 'Contato'],
      ['assets/case-american-cookies/carousel/seja-franqueado-mobile.jpg', 'Seja Franqueado'],
      ['assets/case-american-cookies/carousel/contato-desktop.jpg', 'Contato']
    ],
    specs: [
      {
        title: '05 Cores',
        colors: [
          ['#1f40a0', 'Primária'],
          ['#d7282f', 'Secundária'],
          ['#3897f1', 'Apoio'],
          ['#15346b', 'Texto'],
          ['#ffd166', 'Destaque']
        ]
      },
      {
        title: 'Tipografia',
        items: ['Cabeçalhos - Patua One / Bloc W01', 'Apoio - Ballet', 'Parágrafos - Alright Sans / Raleway']
      },
      {
        title: 'Animações e Conceitos',
        items: ['Smooth Scroll', 'ScrollTrigger, GSAP & AOS', 'Flickity', 'Lenis']
      }
    ]
  },
  newline: {
    id: 'newline',
    landscape: 'basalt',
    path: '/vitrine-de-projetos/newline',
    title: 'Eco Webdesign | Newline',
    words: [
      'Site institucional',
      'Catálogo de produtos',
      'Onde encontrar'
    ],
    clientLogo: 'assets/brand/newline-logo-header.png',
    clientAlt: 'Newline',
    logoPlain: true,
    video: MC_FILE + 'newline/newline-navegacao.mp4',
    videoWebm: MC_FILE + 'newline/newline-navegacao.webm',
    phonePoster: 'assets/case-newline/carousel/home-mobile.jpg',
    phoneVideo: 'assets/webgl/phone/newline-mobile-preview.mp4',
    sections: [
      {
        layout: 'left',
        video: MC_FILE + 'newline/newline-navegacao.mp4',
        poster: 'assets/case-newline/newline-home.jpg',
        alt: 'Navegação pelo site da Newline Iluminação',
        label: 'Newline',
        title: 'A Newline Iluminação trabalha design exclusivo e inovação em luzes. O site institucional apresenta o catálogo, as linhas de produto e o caminho para encontrar a marca.'
      },
      {
        layout: 'right',
        image: 'assets/case-newline/newline-home.jpg',
        alt: 'Página inicial do site da Newline Iluminação',
        label: 'O projeto',
        meta: [
          ['Data', '[CONFIRMAR]'],
          ['Cliente', 'Newline Iluminação'],
          ['Serviços', ['Site institucional', 'Landing pages']],
          ['Tempo de desenvolvimento', '[CONFIRMAR]'],
          ['Link', 'newline.ind.br', 'https://newline.ind.br/']
        ]
      },
      {
        layout: 'wide',
        image: 'assets/case-newline/newline-destaque.jpg',
        alt: 'Catálogo de produtos do site da Newline Iluminação',
        label: 'Objetivo',
        title: 'Organizar o catálogo e as linhas de produto em uma navegação clara',
        text: 'O site publicado em newline.ind.br reúne a apresentação institucional, o catálogo com centenas de produtos e páginas de linhas como sistemas e lançamentos.'
      }
    ],
    carousel: [
      ['assets/case-newline/carousel/home-desktop.jpg', 'Home'],
      ['assets/case-newline/carousel/produtos-desktop.jpg', 'Produtos'],
      ['assets/case-newline/carousel/sistemas-desktop.jpg', 'Sistemas'],
      ['assets/case-newline/carousel/home-mobile.jpg', 'Home'],
      ['assets/case-newline/carousel/produtos-mobile.jpg', 'Produtos'],
      ['assets/case-newline/carousel/produto-lisse-desktop.jpg', 'Pendente Lisse'],
      ['assets/case-newline/carousel/quem-somos-mobile.jpg', 'Quem Somos'],
      ['assets/case-newline/carousel/downloads-mobile.jpg', 'Downloads'],
      ['assets/case-newline/carousel/quem-somos-desktop.jpg', 'Quem Somos'],
      ['assets/case-newline/carousel/onde-encontrar-desktop.jpg', 'Onde Encontrar'],
      ['assets/case-newline/carousel/produto-lisse-mobile.jpg', 'Pendente Lisse'],
      ['assets/case-newline/carousel/sistemas-mobile.jpg', 'Sistemas'],
      ['assets/case-newline/carousel/downloads-desktop.jpg', 'Downloads'],
      ['assets/case-newline/carousel/contato-mobile.jpg', 'Contato'],
      ['assets/case-newline/carousel/onde-encontrar-mobile.jpg', 'Onde Encontrar'],
      ['assets/case-newline/carousel/contato-desktop.jpg', 'Contato']
    ],
    specs: [
      {
        title: '02 Cores',
        colors: [
          ['#f6c65b', 'Primária'],
          ['#242020', 'Secundária']
        ]
      },
      {
        title: 'Tipografia',
        items: ['Cabeçalhos - Montserrat', 'Parágrafos - Montserrat']
      },
      {
        title: 'Animações e Conceitos',
        items: ['Smooth Scroll', 'ScrollTrigger, GSAP & AOS', 'Flickity', 'Lenis']
      }
    ]
  }
};

const INTERAGO_PATHS = Object.fromEntries(PROJECT_ORDER.map(id => [id, PROJECTS[id].path]));

function normalizePath(pathname) {
  return String(pathname || '/').replace(/\/+$/, '') || '/';
}

function hintedProject() {
  if (typeof document === 'undefined') return null;
  const hinted = document.documentElement.getAttribute('data-project');
  return PROJECT_ORDER.includes(hinted) ? hinted : null;
}

function previewHost(pathname = (typeof location === 'undefined' ? '/' : location.pathname)) {
  const path = normalizePath(pathname);
  return path === '/App/Render' || path.endsWith('/App/Render');
}

function projectIdFromPreview() {
  if (typeof location === 'undefined') return null;
  const pageId = new URLSearchParams(location.search).get('p');
  return PROJECT_ORDER.find(id => PAGE_IDS[id] === pageId) || null;
}

export function isPortfolioPath(pathname = (typeof location === 'undefined' ? '/' : location.pathname)) {
  const path = normalizePath(pathname);
  if (previewHost(path)) return true;
  return PROJECT_ORDER.some(id => {
    const route = INTERAGO_PATHS[id];
    return path === route || path.endsWith(route);
  });
}

export function projectPath(id) {
  if (typeof location !== 'undefined' && !isPortfolioPath(location.pathname)) return null;
  if (typeof location !== 'undefined' && previewHost(location.pathname)) {
    const params = new URLSearchParams(location.search);
    params.set('p', PAGE_IDS[id] || PAGE_IDS.poytara);
    const query = params.toString();
    return location.pathname + (query ? '?' + query : '') + location.hash;
  }
  return INTERAGO_PATHS[id] || INTERAGO_PATHS.poytara;
}

export function projectIdFromPath(pathname = location.pathname) {
  const path = normalizePath(pathname);
  const ranked = [...PROJECT_ORDER].sort((a, b) => INTERAGO_PATHS[b].length - INTERAGO_PATHS[a].length);
  for (const id of ranked) {
    const route = INTERAGO_PATHS[id];
    if (path === route || path.endsWith(route)) return id;
  }
  if (previewHost(path)) {
    const fromPage = projectIdFromPreview();
    if (fromPage) return fromPage;
  }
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

export function projectIndex(id) {
  return PROJECT_ORDER.indexOf(id);
}
