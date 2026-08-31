# DESIGN.md — henrico.works

Status: ACTIVE
Authority: `docs/brand.md` + approved ADRs
Last review: 2026-08-30

## 1. Design thesis

`henrico.works` is a technical-editorial public surface for Henrico Amaral's work, products and operating system.

It must feel authored, mature, factual and structurally clear. It is not a startup template, agency portfolio, dashboard skin or AI-tool showcase.

Current public thesis:

> Trabalho real. Produtos próprios. Sistema por trás.

Structural principle:

> Interfaces são consequência. Estrutura é o produto.

## 2. Operational System V4

The 2026-08-30 approved homepage direction supersedes the V3 homepage color restriction that blocked all yellow/gold signals.

The page uses a near-black operational field, Pearl reading colors and one controlled vivid signal:

- Root `#0C0D0D`
- Surface `#121313`
- Surface 2 `#171818`
- Pearl `#F2EADC`
- Pearl secondary `#C9C2B7`
- Muted `#96938D`
- Signal Yellow `#FFC83D`

Signal Yellow is restricted to wordmark emphasis, primary CTA, focus, small status/evidence accents and restrained borders. It must remain a minority of visible area.

## 3. Typography

- Display: **Syne**
- Body/UI: **Inter**
- Technical labels: **JetBrains Mono**

Guidelines:

- hero: 54–96px desktop range, compact line-height;
- section title: 38–68px;
- body: 14–22px according to role;
- technical metadata: 9–12px uppercase/controlled tracking;
- no `Eu ...` headline.

## 4. Layout

Desktop max width: 1344px.

Preferred structures:

- hero split between thesis and real evidence;
- factual summary ledger;
- selected work grid with actual case visuals;
- product grid with evidence inside each product boundary;
- HenricoOPS two-screen system proof;
- direct closing proposition.

Hard rules:

- never overlap text and media;
- never use free-floating screenshot collage;
- no image can invade another content column;
- no image is included merely to fill space;
- no generic fake dashboard;
- no unrelated product accent palettes;
- no fabricated user, adoption, revenue or ROI metrics.

## 5. Evidence policy

Priority order:

1. real production/public screenshot;
2. existing project screen;
3. real portfolio case visual;
4. factual HTML representation when a screenshot is not approved;
5. neutral structure.

For the current homepage:

- MotoristaOPS: public landing evidence;
- PersonalTrainerOPS: real training-execution screen;
- CondoLogOPS: factual package workflow in HTML until a production screenshot is approved;
- HenricoOPS: Control Center + project-state screens;
- Portfolio: Petrobras, Bayer and Ambev case visuals.

## 6. Information hierarchy

Homepage sequence:

1. Position — what kind of work this is.
2. Professional proof — selected enterprise work.
3. Products — three products built from real operations.
4. System — HenricoOPS as infrastructure.
5. Closing proposition — experience, execution, system.
6. Contact — direct email path.

The visitor must understand the work before decoding internal HenricoOPS terminology.

## 7. Product presentation

Official family:

- MotoristaOPS
- CondoLogOPS
- PersonalTrainerOPS

HenricoOPS is infrastructure. Portfolio is proof. LavaPro is outside the active catalog.

Every product description must state:

- real problem/operation;
- current state;
- factual scope;
- real evidence when available.

## 8. Interaction

Motion clarifies hierarchy only.

- subtle hover translation: 1–2px maximum;
- no parallax;
- no continuous ambient animation;
- no cursor gimmicks;
- no interaction required to reveal essential content;
- `prefers-reduced-motion` removes non-essential motion.

## 9. Accessibility

Target: WCAG 2.2 AA.

Required:

- skip link;
- semantic landmarks/headings;
- keyboard-operable controls;
- visible focus using Signal Yellow;
- meaningful alt text;
- color not used as sole carrier of meaning;
- 320px+ layouts with no horizontal overflow;
- touch-friendly actions;
- reduced-motion support.

## 10. Responsive composition

### Desktop ≥ 1041px

- 2-column hero;
- facts in 4 records;
- work/products in 3 columns;
- HenricoOPS evidence in 2 media columns.

### Tablet 761–1040px

- hero stacks;
- facts become 2×2;
- work/products become 2 columns with deliberate full-span third item;
- system metrics become 2×2.

### Mobile ≤ 760px

- navigation becomes a full-width list;
- all primary sections become one column;
- facts become vertical records;
- CTAs become full width;
- media uses constrained height/aspect ratio;
- no desktop overlap survives into mobile.

## 11. Copy rules

Do:

- short, concrete statements;
- real vocabulary from projects;
- visible trade-offs and current state;
- proof close to claim.

Do not:

- generic agency/AI copy;
- call early-stage products mature platforms;
- repeat the same proposition across heading/body/card;
- expose private financial or operational details without explicit approval.

## 12. Acceptance

A public revision is blocked when it:

- invents evidence;
- creates text/media overlap;
- uses ungoverned colors;
- lacks responsive treatment;
- has invisible keyboard focus;
- ignores reduced motion;
- builds but has no visual QA after deployment/preview.

Code validity is necessary, not sufficient.
