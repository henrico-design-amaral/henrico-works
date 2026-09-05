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
  title: 'Henrico Amaral — Product Design, UX, Sistemas e IA | henrico.works',
  description:
    'Henrico Amaral conecta Product Design, UX, Service Design, Design Systems e IA aplicada para transformar problemas reais em sistemas digitais claros e executáveis.',
  socialTitle: 'henrico.works — ideias em operação.',
  socialDescription: 'Produto, design, sistemas digitais e IA aplicada por Henrico Amaral.',
  image: 'https://henrico.works/og/henrico-works.png',
  imageType: 'image/png',
  imageWidth: 1200,
  imageHeight: 630,
  imageAlt:
    'henrico.works — Ideias em operação. Composição editorial abstrata em marfim, grafite e champagne.',
  authorImage: 'https://portfolio.henrico.works/assets/img/foto.png',
  logo: 'https://henrico.works/icon-512.png',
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
