# henrico.works — SEO & Open Graph Contract

## Objetivo

A camada de SEO deve tornar a henrico.works legível para pessoas, buscadores, crawlers sociais e agentes sem depender de conteúdo duplicado ou metadados dispersos.

A regra é simples: conteúdo primeiro, semântica depois, metadados por último. Nenhuma palavra-chave deve existir apenas para manipular busca.

## Fonte de verdade

- `src/config/seo.ts` — identidade canônica do site, URLs, perfis, serviços e diretivas de indexação.
- `src/components/SeoHead.astro` — renderer único de SEO, Open Graph, Twitter/X, favicons e JSON-LD.
- `src/lib/brand-image.ts` — renderer determinístico da identidade visual usada em favicon, app icons e imagem social.
- `src/pages/og/henrico-works.png.ts` — imagem Open Graph 1200 × 630.
- `public/robots.txt` — regras de crawling.
- `public/sitemap.xml` — apenas URLs públicas e canônicas.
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

`Henrico Amaral — Product Design, UX, sistemas e IA aplicada | henrico.works`

**Description**

`Henrico Amaral conecta Product Design, UX, Service Design, Design Systems, IA aplicada e operação para transformar problemas reais em sistemas digitais claros e executáveis.`

Toda nova página indexável deve ter título, descrição e canonical próprios.

## Open Graph

Imagem canônica:

`https://henrico.works/og/henrico-works.png`

Contrato:

- 1200 × 630 px
- PNG
- URL HTTPS absoluta
- `og:image:width` e `og:image:height` declarados
- `og:image:alt` obrigatório
- `twitter:card=summary_large_image`
- mesma imagem em Open Graph e Twitter/X, salvo quando existir motivo editorial real para uma imagem específica por página

A imagem é gerada no build e segue uma composição editorial simples da própria identidade henrico.works. Não usa retrato sintético, evitando divergência de identidade pessoal.

## SEO de imagem

Toda imagem de conteúdo deve ter:

- `alt` descritivo quando comunica informação;
- `alt=""` quando for estritamente decorativa;
- largura e altura conhecidas quando possível para reduzir layout shift;
- `loading="lazy"` abaixo da dobra;
- `fetchpriority="high"` apenas quando a imagem for realmente prioritária;
- nome e contexto coerentes com o conteúdo, sem keyword stuffing.

A imagem Open Graph possui `ImageObject` no JSON-LD e `og:image:alt`/`twitter:image:alt` no head.

## Structured Data

`SeoHead.astro` publica um único `@graph` Schema.org com relações explícitas entre:

- `Person` — Henrico Amaral;
- `Organization` — henrico.works;
- `WebSite` — o domínio canônico;
- `WebPage` — a página atual;
- `ImageObject` — a imagem social principal;
- `ItemList` + `Service` — Product Design, UX/Service Design, Design Systems e IA aplicada.

As entidades usam `@id` estáveis para evitar duplicação e deixar claro quem é autor, organização, site, página e provedor dos serviços.

## Favicons e manifest

- `/favicon.svg` — ícone vetorial canônico `h.`;
- `/icon-192.png` — ícone gerado no build;
- `/icon-512.png` — ícone gerado no build e maskable;
- `/apple-touch-icon.png` — ícone Apple gerado no build;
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
14. Build e HTML renderizado verificados depois do deploy.
