# henrico.works — SEO & Open Graph Contract

## Objetivo

A camada de SEO deve tornar a henrico.works legível para pessoas, buscadores, crawlers sociais e agentes sem depender de conteúdo duplicado ou metadados dispersos.

A regra é simples: conteúdo primeiro, semântica depois, metadados por último. Nenhuma palavra-chave deve existir apenas para manipular busca.

## Fonte de verdade

- `src/config/seo.ts` — identidade canônica do site, URLs, perfis, serviços e diretivas de indexação.
- `src/components/SeoHead.astro` — renderer único de SEO, Open Graph, Twitter/X, favicons e JSON-LD.
- `src/pages/og/henrico-works.jpg.ts` — imagem Open Graph oficial 1200 × 630 aprovada para compartilhamento.
- `src/lib/brand-image.ts` — renderer determinístico dos ícones PNG da marca.
- `public/favicon.svg` — favicon vetorial canônico usando o logo `h.` da henrico.works.
- `public/safari-pinned-tab.svg` — versão monocromática do logo para Safari.
- `public/robots.txt` — regras de crawling.
- `public/sitemap.xml` — apenas URLs públicas e canônicas, incluindo metadados de imagens.
- `public/site.webmanifest` — identidade instalável do site.

## Indexação

### Produção

`https://henrico.works/`

Esta é a experiência aprovada e canônica da henrico.works. A antiga página de preview em `/temp/` foi promovida para a raiz do domínio.

Diretiva:

`index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1`

### Rota legada de preview

`https://henrico.works/temp/`

A rota existe apenas como compatibilidade temporária e redireciona visitantes para `https://henrico.works/`.

Diretiva:

`noindex,nofollow,noarchive`

Ela permanece fora do sitemap e bloqueada no `robots.txt`, evitando qualquer competição com a URL canônica.

## Metadata base

**Title**

`Henrico Amaral — Product Designer | henrico.works`

**Description**

`Senior Product Designer em São Paulo. Product Design, UX, Service Design, Design Systems e IA aplicada para transformar problemas reais em sistemas claros e executáveis.`

Toda nova página indexável deve ter título, descrição e canonical próprios.

## Open Graph

**Título social**

`henrico.works — design, produto e estratégia`

**Descrição social**

`Produto, design, sistemas e IA aplicada por Henrico Amaral. Ideias transformadas em estrutura, decisão e execução.`

**Imagem canônica**

`https://henrico.works/og/henrico-works.jpg`

Contrato:

- 1200 × 630 px;
- JPEG;
- arte aprovada da henrico.works;
- URL HTTPS absoluta;
- `og:image:type=image/jpeg`;
- `og:image:width=1200` e `og:image:height=630`;
- `og:image:alt` obrigatório;
- `twitter:card=summary_large_image`;
- mesma imagem em Open Graph e Twitter/X, salvo quando existir motivo editorial real para uma imagem específica por página.

A imagem social é tratada separadamente da fotografia usada para descrever a entidade `Person` no Schema.org. Isso evita usar a peça publicitária como se fosse o retrato canônico do autor.

## SEO de imagem

Toda imagem de conteúdo deve ter:

- `alt` descritivo quando comunica informação;
- `alt=""` quando for estritamente decorativa;
- largura e altura conhecidas quando possível para reduzir layout shift;
- `loading="lazy"` abaixo da dobra;
- `fetchpriority="high"` apenas quando a imagem for realmente prioritária;
- nome e contexto coerentes com o conteúdo, sem keyword stuffing.

A imagem Open Graph possui `ImageObject` próprio no JSON-LD e `og:image:alt`/`twitter:image:alt` no head. O retrato de Henrico Amaral possui outro `ImageObject`, independente da imagem social.

## Structured Data

`SeoHead.astro` publica um único `@graph` Schema.org com relações explícitas entre:

- `Person` — Henrico Amaral;
- `Organization` — henrico.works;
- `WebSite` — o domínio canônico;
- `WebPage` — a página atual;
- `ImageObject` — retrato do autor e imagem social em entidades independentes;
- `ItemList` + `Service` — Product Design, UX/Service Design, Design Systems e IA aplicada.

As entidades usam `@id` estáveis para evitar duplicação e deixar claro quem é autor, organização, site, página e provedor dos serviços.

## Favicons e manifest

O favicon não usa brasão. Usa o logo reduzido `h.` da henrico.works, adequado à escala de aba e atalhos.

- `/favicon.svg` — logo `h.` em grafite sobre marfim;
- `/icon-192.png` — mesma identidade gerada no build;
- `/icon-512.png` — mesma identidade gerada no build e maskable;
- `/apple-touch-icon.png` — mesma identidade para Apple;
- `/safari-pinned-tab.svg` — versão monocromática para Safari;
- `/site.webmanifest` — nome, idioma, cores, categorias e ícones.

## Crawling

`robots.txt` permite o site público e bloqueia `/temp/`.

`sitemap.xml` contém somente URLs públicas, canônicas e indexáveis. Não incluir previews, rotas temporárias, duplicadas ou administrativas.

## Checklist de publicação

1. Um único `<h1>` coerente com a intenção principal da página.
2. Hierarquia `h2`/`h3` sem saltos arbitrários.
3. `<title>` único e humano.
4. Meta description específica e legível.
5. Canonical absoluto e correto.
6. Robots coerente com o ambiente.
7. Open Graph completo.
8. Twitter/X card completo.
9. Imagem 1200 × 630 acessível por HTTP 200.
10. Alt text coerente para imagem social e imagens de conteúdo.
11. JSON-LD válido e sem entidades duplicadas.
12. URL no sitemap apenas quando indexável.
13. Preview/staging fora do índice.
14. Favicon e ícones validados em navegador, iOS e Safari pinned tab.
15. Build e HTML renderizado verificados depois do deploy.
