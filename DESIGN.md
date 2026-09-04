# DESIGN.md — henrico.works

Status: ACTIVE
Version: 1.2
Authority: `docs/brand.md` + `DECISIONS.md` + approved scoped specs
Last review: 2026-09-04
Supersedes: 2026-08-30 Operational System V4 visual resolver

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
- hero: ~82–88px, line-height 0.91–0.94;
- major section heading: 34–44px;
- project title: 22–28px;
- column title: 19–23px;
- lead: 22–26px;
- body: 15–17px / ~1.5–1.65;
- metadata: 10–12px.

Use `clamp()` only to protect adjacent viewport states, not to continuously inflate the wide desktop beyond the approved proof proportions.

Avoid essential text below 12px. Do not flatten hierarchy by keeping body, labels and headings too close in size.

## 4. Layout and rhythm

Canonical content container: `max-width: 1440px`.

Desktop gutters:
- wide desktop: 48–64px minimum around the container;
- within the 1440 composition, editorial content may use an additional 40–48px internal alignment inset when it matches the approved proof;
- tablet: 32–40px;
- mobile: 16–20px.

Reading text remains near 65ch.

Spacing base: 8px.
Typical section padding: 64–76px desktop, 48–56px mobile.

The page should read as a single editorial composition with consistent left edges, not as a narrow microsite floating in empty space.

## 5. Hero

The approved hero asset is the actual 2048×618 brand image supplied by the user.

Desktop reference behavior:
- hero is full-bleed while content remains inside the 1440 container;
- hero visual height is ~435px at the canonical 1440 reference viewport;
- background image is rendered at a fixed 1440px-wide visual size, centered horizontally;
- on screens wider than 1440px the hero surface may bleed; do not stretch the copy container wider than 1440px;
- preserve the asset's original proportions and quality;
- do not reconstruct the cards in HTML;
- keep copy aligned to the naturally quiet left side with an editorial inset relative to the header;
- use a long, low-contrast Pearl linear blend from the left toward the photographic field so there is no abrupt color seam;
- the blend must become fully transparent gradually around the middle/right portion of the hero and must not wash out the identity cards.

Mobile is a separate designed state:
- same asset, deliberate crop;
- the blend may rotate to a vertical Pearl transition to protect text readability;
- hero title remains readable without covering the identity card composition;
- no horizontal overflow.

Hero copy contains only the core statement and concise support. Avoid unnecessary eyebrow/kicker text above the H1.

## 6. Atuação

Four columns:
- Product Design
- UX / Service Design
- Design Systems
- IA aplicada a produto e operação

Use one meaningful Lucide-style outline icon per field, 24px / ~1.75px. No icon tile, circle container or decorative badge.

Desktop composition should match the approved proof rhythm:
- quiet section label;
- icon;
- title;
- short two-to-three-line description;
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

The ledger must use factual scope/current-state language without fake screenshots, metrics or invented maturity.

HenricoOPS may receive a quiet Sand base signal to indicate structural precedence. Other rows may use restrained hover treatment only where a real link exists; informational rows must not imply collapsibility.

## 8. Como trabalhamos

Five-step sequence:

`spec → plan → tasks → implement → converge`

Desktop:
- horizontal five-column flow;
- number + restrained circular outline icon + title + concise sentence;
- subtle arrows between steps;
- no oversized iconography.

Mobile:
- vertical sequence;
- icon, number and text remain visually connected;
- arrows may be removed when the vertical order is self-evident.

## 9. Contact/footer

Dark Ink field closes the page.

Contact uses moderate—not oversized—display typography and a direct email path. On desktop the heading, supporting copy and email form a three-part line; on mobile they stack.

Footer stays quiet: `h.`, `henrico.works`, `sistema · trabalho · prova`, location/year when useful. No fake legal links.

## 10. Interaction

- 180–240ms, ease-out;
- small hover translation 1–2px max;
- project information is visible without interaction;
- hover/focus is reserved for real links and controls;
- no parallax;
- no ambient animation;
- no cursor gimmicks;
- essential content does not depend on motion;
- `prefers-reduced-motion` disables non-essential motion.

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
- no essential ecosystem content hidden behind a precision interaction.

## 12. Acceptance

A revision is blocked when it:
- drifts back to stale Syne/Signal-Yellow authority;
- uses a low-quality/recompressed hero;
- leaves a visible hard color seam in the hero;
- violates the 1440px content-container ceiling;
- lets the hero background scale arbitrarily and change the approved desktop composition;
- narrows the composition enough to read as a small page floating in whitespace;
- removes meaningful iconography from the approved Atuação/Method composition or substitutes a generic mixed icon pack;
- hides ecosystem/project explanations behind accordions;
- omits HenricoOPS as the first structural layer;
- invents evidence;
- creates dead-end navigation;
- lacks a deliberate mobile state;
- builds but has no responsive visual QA.

Code validity is necessary, not sufficient.
