export const SITE = {
  name: 'henrico.works',
  url: 'https://henrico.works/',
  language: 'pt-BR',
  locale: 'pt_BR',
  author: 'Henrico Amaral',
  email: 'henrico@henrico.works',
  city: 'São Paulo',
  region: 'SP',
  country: 'BR',
  title: 'Henrico Amaral — Product Designer | henrico.works',
  description:
    'Senior Product Designer em São Paulo. Product Design, UX, Service Design, Design Systems e IA aplicada para transformar problemas reais em sistemas claros e executáveis.',
  socialTitle: 'henrico.works — design, produto e estratégia',
  socialDescription:
    'Produto, design, sistemas e IA aplicada por Henrico Amaral. Ideias transformadas em estrutura, decisão e execução.',
  image: 'https://henrico.works/og/henrico-works.jpg?v=20260916',
  imageType: 'image/jpeg',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt:
    'henrico.works — Design, produto e estratégia para o que importa. Henrico Amaral em uma composição editorial escura da marca.',
  authorImage: 'https://portfolio.henrico.works/assets/img/foto.png',
  logo: 'https://henrico.works/icon-512-20260905.png',
  slogan: 'Pense simples. Faça melhor. Torne-se inevitável.',
  profiles: {
    linkedin: 'https://www.linkedin.com/in/henrico-amaral/',
    github: 'https://github.com/henrico-design-amaral',
    portfolio: 'https://portfolio.henrico.works/',
    motoristaops: 'https://www.motoristaops.com.br/',
  },
} as const;

export const SERVICES = [
  {
    name: 'Product Design',
    description: 'Estratégia, definição, fluxos e decisões que precisam sobreviver à implementação.',
  },
  {
    name: 'UX e Service Design',
    description: 'Jornadas, operação e experiência tratadas como partes do mesmo sistema de serviço.',
  },
  {
    name: 'Design Systems',
    description: 'Tokens, componentes, acessibilidade, contratos visuais e qualidade executável.',
  },
  {
    name: 'IA aplicada a produto e operação',
    description: 'Automação, agentes e IA incorporados ao trabalho com propósito, contexto e controle.',
  },
] as const;

export const ROBOTS = {
  public: 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1',
  preview: 'noindex,nofollow,noarchive,max-image-preview:large',
} as const;

export const absoluteUrl = (value: string) => new URL(value, SITE.url).toString();
