# Homepage Design Contract — Operational System V4

Status: ACTIVE
Date: 2026-08-30
Release target: `v0.5.0`
Scope: homepage (`src/pages/index.astro`) and `src/styles/operational-system-v5.css`

## 1. Job of the page

Answer, in this order:

1. What kind of work is this?
2. Where is the proof?
3. What products exist and what problem does each organize?
4. What is HenricoOPS doing behind the scenes?
5. How can someone start a conversation?

## 2. Public narrative

**Hero thesis**

> Trabalho real. Produtos próprios. Sistema por trás.

**Narrative sequence**

Position → professional proof → products → system → closing proposition → contact.

## 3. Visual system

### Palette

- Root: `#0C0D0D`
- Surface: `#121313`
- Surface 2: `#171818`
- Pearl text: `#F2EADC`
- Pearl secondary: `#C9C2B7`
- Muted: `#96938D`
- Rule: Pearl at 15–28% opacity
- Signal Yellow: `#FFC83D`

Signal Yellow is intentionally vivid but spatially restrained. The interface should read dark/neutral first and signal second.

### Typography

- Display: Syne
- Body/UI: Inter
- Technical metadata: JetBrains Mono

### Geometry

- max-width: 1344px
- 10px maximum primary media radius
- thin rules instead of deep shadows
- no overlapping content planes
- no free-floating screenshot montage

## 4. Section contracts

### Header

Wordmark left, four navigation items right. Sticky with a quiet blur. Mobile turns into a full-width list.

### Hero

Desktop: 2-column split.

- left: thesis, one supporting paragraph, two actions;
- right: real HenricoOPS Control Center screen.

Below: four factual summary records.

### Professional proof

Three real case entries: Petrobras, Bayer, Ambev. Each card uses the actual portfolio visual and links to the case.

### Products

Three products only:

- MotoristaOPS — service + operational layer;
- PersonalTrainerOPS — training operation in development;
- CondoLogOPS — condominium package-management MVP.

No LavaPro. No invented user/revenue/adoption metrics.

### HenricoOPS

Two real screens plus four internal system-evidence records. It is described as infrastructure, never a commercial fourth product.

### Closing

`Experiência. Execução. Sistema.` + direct email CTA.

## 5. Responsive contract

### Desktop ≥ 1041px

- hero split;
- facts 4 columns;
- work/products 3 columns;
- HenricoOPS media 2 columns.

### Tablet 761–1040px

- hero stacks;
- facts 2 columns;
- work/products 2 columns, third item spans full width;
- HenricoOPS evidence 2 columns.

### Mobile ≤ 760px

- navigation collapses;
- every content block becomes one column;
- facts become vertical records;
- project media height is constrained;
- no horizontal overflow;
- CTA buttons become full width.

## 6. Accessibility

Target: WCAG 2.2 AA.

Required:

- visible skip link;
- visible `:focus-visible` state using Signal Yellow;
- meaningful alt text for evidence images;
- 44px+ actionable height where practical;
- `prefers-reduced-motion` support;
- no meaning conveyed by color alone;
- semantic heading order and landmarks.

## 7. Anti-slop checks

Reject the implementation if it introduces:

- invented product screenshots;
- decorative glow/gradient trends;
- giant KPI tiles with fake values;
- equal-card grids with generic copy;
- mixed product accent palettes;
- AI/startup jargon;
- overlapping text and screenshots;
- excessive rounded rectangles.

## 8. Acceptance checklist

- [ ] Astro check/build passes in CI.
- [ ] CSS parses without error.
- [ ] factual-source audit passes.
- [ ] desktop responsive QA.
- [ ] mobile responsive QA.
- [ ] no horizontal overflow.
- [ ] public URL HTTP 200 after merge/deploy.
