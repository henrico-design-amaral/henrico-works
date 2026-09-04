# DESIGN.md — henrico.works

Status: ACTIVE
Version: 2.0
Authority: `docs/brand.md` + ADR `0005-h-dot-editorial-brand-system.md`
Last review: 2026-09-04
Supersedes: homepage Operational System V4 visual direction

## 1. Design thesis
`henrico.works` is a simple technical-editorial brochure for products, professional proof, capabilities and operating infrastructure.

Public expression:
> Ideias em operação.

Design principle:
> Clareza sem excesso.

The page must feel authored, mature, factual, calm and structurally obvious. It is not a generic agency template, SaaS landing page, dashboard skin or AI-tool showcase.

## 2. Identity
- reduced mark: `h.`
- wordmark: `henrico.works`
- use dark-on-light or light-on-dark only;
- no gradients, bevels, glow, shadow, outline, 3D or decorative redraw.

## 3. Palette
- Paper `#F6F6F4` — dominant public field.
- Ink `#0D0D0D` — primary text.
- Graphite `#1C1F22` — dark sections, strong actions, footer.
- Silver `#C8CDD2` — dividers/support.
- Gold Signal `#B88A2D` — small ecosystem signature, focus and section signal.
- Border `#D9D8D3`.
- Muted `#666A70`.

Gold is a minority signal. Project colors only appear when approved locally; the parent never invents or borrows child accents.

## 4. Typography
- Display/brand: Manrope.
- Body/UI: Inter.
- Weights: 400 / 500 / 600 / 700.

Reference hierarchy:
- display: 64/72;
- H1: 48/56;
- H2: 32/40;
- H3: 24/32;
- lead: 20/30;
- body: 16/26;
- small: 14/20;
- label: 12/16.

## 5. Layout
- max width: 1280px;
- 12-column desktop grid;
- spacing scale: 8 / 16 / 24 / 32 / 48 / 64 / 96 / 128;
- visual hierarchy comes from scale, negative space and rules before shadow;
- no text/media overlap;
- no floating screenshot collage;
- no image is used to fill empty space.

## 6. Public information hierarchy
Homepage sequence:
1. Header
2. Hero
3. What henrico.works is
4. Products / Ecosystem Explorer
5. MotoristaOPS in operation
6. Portfolio / proof
7. HenricoOPS / infrastructure
8. Capabilities
9. How we work
10. Now
11. Contact
12. Footer

The visitor must understand the ecosystem before internal infrastructure details.

## 7. Product presentation and links
Official product family:
- MotoristaOPS — operating;
- CondoLogOPS — in development;
- PersonalTrainerOPS — in development.

HenricoOPS is infrastructure. Portfolio is proof. LavaPro is outside active catalog.

No dead-end `saiba mais` actions. Current external destination actions:
- MotoristaOPS -> `https://www.motoristaops.com.br/`
- Portfolio -> `https://portfolio.henrico.works/`

Upcoming products use clear current-state copy and in-page detail only.

## 8. Ecosystem Explorer
Use native, accessible progressive disclosure. Essential product definition remains HTML. On desktop it may read as an editorial list/detail layer; on mobile it becomes natural stacked disclosure.

For every product show:
- what it is;
- operation/problem;
- current state;
- destination only when real.

## 9. Evidence policy
Priority:
1. real public/production screenshot;
2. approved project screen;
3. real portfolio case visual;
4. factual HTML representation;
5. neutral structure.

Never invent metrics, testimonials, users, ROI, product maturity or interfaces.

## 10. Key compositions
### Hero
Light editorial field. Large `h.` and concise thesis. No fake product dashboard in the hero.

### Products
Relationship first, cards second. Use restrained borders and disclosure instead of equal promotional feature cards.

### MotoristaOPS
May use real project imagery and a restrained sample of its approved local palette.

### Portfolio
Use real case evidence and one clear route to the full portfolio.

### HenricoOPS
Explain governance, memory, orchestration, automation and QA as infrastructure. No product CTA.

### Current state
Use text states (`em operação`, `em desenvolvimento`, `estrutura`) rather than invented percentage progress.

## 11. Components
- controls: 8px radius;
- regular surfaces: 12px;
- large surfaces: 16px;
- structural borders: 1px;
- pills only for status/compact metadata;
- primary button: graphite fill;
- secondary button: outline;
- text action: text + arrow;
- interactive target: 44px minimum where practicable.

## 12. Iconography
Outline, 24px grid, 2px stroke, consistent rounded joins. Use only when it speeds comprehension.

## 13. Motion
- 120ms fast;
- 200ms standard;
- 320ms slow;
- subtle hover translation 1-2px max;
- no parallax;
- no continuous ambient animation;
- no cursor gimmicks;
- no essential content hidden behind JavaScript-only interaction;
- reduced motion removes non-essential motion.

## 14. Responsive
### Desktop >= 1041px
- editorial multi-column layout;
- hero and evidence use deliberate asymmetry;
- explorer uses horizontal space without hiding core definitions.

### Tablet 761-1040px
- 2-column modules when they remain readable;
- large modules may span full width.

### Mobile <= 760px
- one column;
- full-width primary actions;
- disclosure remains keyboard/touch friendly;
- no desktop overlap survives;
- media ratios are constrained;
- no horizontal overflow from 320px.

## 15. Accessibility
Target WCAG 2.2 AA. Follow `A11Y.md`.

## 16. Acceptance
A public revision is blocked when it:
- invents evidence;
- creates dead-end product actions;
- presents HenricoOPS as a commercial product;
- invents child-brand colors;
- creates text/media overlap;
- lacks responsive treatment;
- has invisible keyboard focus;
- ignores reduced motion;
- builds but has no rendered QA before acceptance.

Code validity is necessary, not sufficient.
