# henrico.works — SEO & Social Sharing Contract

## Source of truth

- `src/components/SeoHead.astro` is the single source of truth for title, description, canonical URL, robots directives, Open Graph, Twitter/X cards, icons, manifest and JSON-LD.
- Production home (`/`) is indexable.
- Temporary preview (`/temp/`) is intentionally `noindex,nofollow,noarchive` while still exposing Open Graph metadata for high-quality sharing.

## Canonical identity

- Site: `https://henrico.works/`
- Brand: `henrico.works`
- Author: `Henrico Amaral`
- Locale: `pt_BR`
- Primary language: `pt-BR`

## Default metadata

**Title**

`henrico.works — produto, design, sistemas e IA aplicada`

**Description**

`henrico.works é a base profissional de Henrico Amaral: Product Design, UX/Service Design, Design Systems, IA aplicada, portfólio e produtos em operação.`

## Open Graph

Canonical social image:

`https://henrico.works/og/henrico-works.png`

Contract:

- 1200 × 630 px
- PNG
- `summary_large_image` for Twitter/X
- image alt required
- absolute HTTPS URL only
- same image is used by Open Graph and Twitter/X unless a page has a specific reason to override it

The image is generated deterministically at build time by:

- `src/lib/brand-image.ts`
- `src/pages/og/henrico-works.png.ts`

This avoids manual drift between brand updates and the social preview asset.

## Favicons and app icons

- `/favicon.svg` — canonical scalable `h.` favicon
- `/icon-192.png` — generated PNG app icon
- `/icon-512.png` — generated PNG app/maskable icon
- `/apple-touch-icon.png` — generated 180 px Apple icon
- `/site.webmanifest` — web app identity and icon declarations

## Crawling and indexing

- `public/robots.txt` allows the public site and blocks `/temp/`.
- `public/sitemap.xml` lists only canonical indexable URLs.
- Do not add staging, preview or duplicate URLs to the sitemap.
- Every public indexable page must have one canonical URL.

## Structured data

`SeoHead.astro` emits JSON-LD for:

- `Person` — Henrico Amaral
- `WebSite` — henrico.works

Any future case, article or product page should add its own page-level schema without duplicating the global Person/WebSite identity.

## Publishing checklist

Before promoting a new page to production:

1. Unique, human-readable `<title>`.
2. Unique meta description.
3. Correct canonical URL.
4. Correct robots directive.
5. Open Graph title, description, URL and 1200×630 image.
6. Twitter/X large-image card.
7. Image alt text.
8. Page included in sitemap only if indexable.
9. No staging URL indexed.
10. Validate the rendered HTML after deployment and verify the social preview URL returns HTTP 200 with `image/png`.
