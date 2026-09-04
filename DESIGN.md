# DESIGN.md — henrico.works

Status: ACTIVE
Version: 1.3
Authority: `docs/brand.md` + `DECISIONS.md` + approved scoped specs
Last review: 2026-09-04
Supersedes: 2026-08-30 Operational System V4 visual resolver and all earlier `/temp` hero geometry

## 1. Design thesis

`henrico.works` is a technical-editorial public surface for Henrico Amaral's work, proof, ecosystem and products.

It must feel authored, mature, factual, warm and structurally clear. It is not a startup template, agency portfolio, dashboard skin or AI-tool showcase.

Public organizing idea:

> sistema · trabalho · prova

Hero statement:

> Ideias em operação.

## 2. Visual field

The public v1.0 surface is light-first Pearl Shadow, with a dark closing field.

- Ink `#17120E`
- Surface `#211A14`
- Raised `#2A211A`
- Pearl `#F2EFE9`
- Pearl Soft `#F8F4EE`
- Pearl Muted `#CFC7BC`
- Sand `#C9B89F`
- Light Rule `#D8D0C5`
- Dark Rule `#3A3028`
- Mocha `#806C5B` reserved

Sand is a small signal, not a background color and not a luxury-gold effect.

Blocked:
- Signal Yellow `#FFC83D` as current public accent;
- cobalt/electric accent palettes;
- glow, neon and gradient-mesh aesthetics;
- heavy shadows;
- large decorative pills.

## 3. Typography

Primary: **Inter**.

Weights:
- 400 body;
- 500 titles/UI;
- 600 display/strong hierarchy.

Metadata: native monospace only for indexes, states, versions and small technical labels.

No Syne and no serif in v1.0.

Reference scale at a 1440px desktop viewport:
- hero: ~96–112px, line-height ~0.90;
- major section heading: 44–58px;
- project title: 27–34px;
- column title: 22–27px;
- hero lead: 24–31px;
- body: 15–18px / ~1.55–1.65;
- metadata: 11–12px.

The current page intentionally uses a more visible typographic scale than prior `/temp` iterations. Essential text must not collapse into microcopy.

Use `clamp()` to protect adjacent viewport states, not to flatten hierarchy. Avoid essential text below 12px.

## 4. Layout and rhythm

Canonical content canvas: `max-width: 1440px`.

Desktop rule:
- the 1440 canvas itself has **no internal lateral padding or decorative inset**;
- when the viewport is exactly 1440px, structural content can run from the left edge to the right edge of that canvas;
- when the viewport is wider than 1440px, the canvas remains centered and the outer area is only environmental/background bleed;
- do not reintroduce 40–64px desktop shell padding inside the canonical canvas.

Responsive safe-area exception:
- tablet: 28px shell padding;
- mobile: 20px shell padding;
- small mobile around 390px: 16px shell padding.

Reading text still remains near 65ch even when the structural canvas spans 1440px.

Spacing base: 8px.
Typical section padding: ~94px desktop, ~64px mobile.

The page must read as one 1440 editorial composition, not as a narrow page floating in whitespace.

## 5. Hero

The current canonical `/temp` hero is a **continuous 16:9 visual field**, not a short photographic strip.

Canonical asset:

`public/media/henrico-works-hero-v2.svg`

The asset is a vector 1920×1080 composition with:
- continuous warm Pearl paper field;
- quiet left region for live text;
- identity cards placed toward the right;
- tonal/shadow continuation toward the viewport edges;
- no abrupt left/right color seam.

Desktop reference behavior:
- hero surface is full-bleed across the viewport;
- content remains locked to the centered 1440 canvas;
- at a 1440px reference viewport the hero resolves to the full 16:9 field (~810px high);
- wider screens may show environmental bleed while the live copy never exceeds the 1440 content canvas;
- use `background-size: cover` with centered composition because the asset itself contains the complete continuous field;
- do not reconstruct the brand cards in HTML;
- do not crop the hero down to the obsolete ~435px strip;
- do not introduce a visible color seam or a heavy wash over the identity cards;
- a restrained low-contrast Pearl veil on the left is allowed only to protect live-copy legibility.

Hero copy:
- H1 remains live HTML, not baked into the background;
- support line remains live HTML;
- copy sits on the quiet left side of the field;
- no unnecessary eyebrow above the H1.

Mobile is a separately composed state:
- same 16:9 asset;
- deliberate crop/positioning around the card composition;
- stronger vertical Pearl transition may protect text in the upper field;
- ~690px hero target on reference mobile before smaller-device adjustment;
- no horizontal overflow;
- no attempt to shrink the desktop 16:9 composition mechanically.

## 6. Atuação

Four columns:
- Product Design
- UX / Service Design
- Design Systems
- IA aplicada a produto e operação

Use one meaningful Lucide-style outline icon per field. Current implementation may render around 28px while preserving the same light ~1.65–1.75px stroke character.

No icon tile, filled container or mixed icon family.

Desktop composition:
- quiet section label;
- icon;
- index;
- title;
- short description;
- thin vertical dividers between columns.

On mobile the four fields become one column with horizontal rules.

## 7. Ecossistema henrico.works

This section is an always-visible editorial ledger. It is not an accordion and does not hide explanatory content behind interaction.

Canonical order:
1. HenricoOPS — ecosystem / structural base;
2. Portfolio — proof;
3. MotoristaOPS — product/service in operation;
4. CondoLogOPS — product in development;
5. PersonalTrainerOPS — product in development.

HenricoOPS appears first because it is the infrastructure that preserves context, governance, memory, orchestration, automation, references and QA across the ecosystem. It must be clearly identified as structural infrastructure, not as a commercial product.

Each row exposes four factual fields by default:
- `O que é`;
- `Por que existe`;
- `Para quem`;
- `Estado atual`.

Portfolio does not receive a privileged standalone section.

Only Portfolio and MotoristaOPS have real external destinations. CondoLogOPS and PersonalTrainerOPS expose no dead-end CTA.

The ledger uses factual scope/current-state language without fake screenshots, metrics or invented maturity.

Hover may add a quiet Sand structural cue, but informational rows must never imply collapsibility.

## 8. Como trabalhamos

Five-step sequence:

`spec → plan → tasks → implement → converge`

Desktop:
- horizontal five-column flow;
- number + restrained circular outline icon + title + concise sentence;
- subtle arrows between steps;
- icons around 50–54px frames with light stroke;
- no oversized illustration.

Mobile:
- vertical sequence;
- icon, number and text remain visually connected;
- arrows disappear when vertical order is self-evident.

## 9. Contact/footer

Dark Ink field closes the page.

Contact uses visible but controlled display typography and a direct email path. On desktop the heading, supporting copy and email form a three-part line; on mobile they stack.

Footer stays quiet: `h.`, `henrico.works`, `sistema · trabalho · prova`, location/year when useful. No fake legal links.

## 10. Motion framework

Motion is active and structural. It must complement hierarchy without becoming spectacle.

Runtime:

`public/scripts/temp-motion.js`

Current motion rules:
- base interactions: ~180–240ms, custom ease-out;
- section/load reveals: ~720ms with restrained stagger;
- header and hero copy reveal on initial load;
- section groups reveal once through `IntersectionObserver`;
- Atuação cards may lift a few pixels and their icon may shift subtly on hover;
- ecosystem rows may receive restrained background/left-signal motion;
- Method icon frames may lift/rotate a few degrees and arrows may translate slightly;
- hero may use a very small pointer-responsive background shift on fine-pointer desktop only;
- no essential content depends on motion;
- no scroll hijacking, cursor gimmick, ambient infinite loop or strong parallax;
- `prefers-reduced-motion` disables all non-essential animation and reveals content immediately.

Motion must remain stable on mobile: no pointer-dependent effects and no hidden state that could leave content invisible if JavaScript fails.

## 11. Accessibility

Target WCAG 2.2 AA.

Required:
- skip link;
- semantic heading order;
- visible keyboard focus;
- minimum 44px interactive hit areas when practical;
- no color-only meaning;
- no page-level horizontal overflow from 320px;
- reduced-motion support;
- external destinations have clear accessible names;
- no essential ecosystem content hidden behind precision interaction.

## 12. Acceptance

A revision is blocked when it:
- drifts back to stale Syne/Signal-Yellow authority;
- replaces the current continuous hero with a low-resolution/recompressed strip;
- crops the desktop hero back to the obsolete ~435px strip;
- leaves a visible hard color seam in the hero;
- violates the 1440px content-container ceiling;
- adds desktop inner gutters/padding to the canonical 1440 content canvas;
- narrows the composition enough to read as a small page floating in whitespace;
- removes meaningful iconography from Atuação/Method or substitutes a generic mixed icon pack;
- hides ecosystem/project explanations behind accordions;
- omits HenricoOPS as the first structural layer;
- invents evidence;
- creates dead-end navigation;
- lacks a deliberate mobile state;
- omits the standard motion/reduced-motion behavior;
- builds but has no responsive visual QA.

Code validity is necessary, not sufficient.
