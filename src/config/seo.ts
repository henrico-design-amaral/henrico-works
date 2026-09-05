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
  title: 'henrico.works — produto, design, sistemas e IA aplicada',
  description:
    'henrico.works conecta Product Design, UX, Service Design, Design Systems, IA aplicada e operação para transformar problemas reais em sistemas digitais claros e executáveis.',
  image: 'https://henrico.works/og/henrico-works.png',
  imageAlt:
    'henrico.works — Ideias em operação. Produto, design, sistemas digitais e IA aplicada por Henrico Amaral.',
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
