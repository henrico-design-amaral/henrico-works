# DESIGN.md — henrico.works

Status: ACTIVE
Version: 1.0
Authority: `docs/brand.md` + `DECISIONS.md` + approved scoped specs
Last review: 2026-09-04
Supersedes: 2026-08-30 Operational System V4 visual resolver

## 1. Design thesis

`henrico.works` is a technical-editorial public surface for Henrico Amaral's work, proof and products.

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

Scale target:
- hero: 62–112px desktop, compact line-height 0.90–0.94;
- major section heading: 36–60px;
- card/column title: 19–26px;
- lead: 20–30px;
- body: 15–18px / ~1.5–1.65;
- metadata: 11–12px.

Avoid essential text below 12px. Do not flatten hierarchy by keeping body, labels and headings too close in size.

## 4. Layout and rhythm

Wide desktop shell: `max-width: 1760px`.

Gutters:
- wide desktop: 56px minimum, increasing naturally when max width is reached;
- desktop/tablet: 32–48px;
- mobile: 16–20px.

Reading text remains near 65ch even inside the wider shell.

Spacing base: 8px.
Typical section padding: 64–72px desktop, 48–56px mobile.

The page should feel closer to a single editorial composition than a centered narrow column floating inside a large screen.

## 5. Hero

The approved hero asset is the actual brand image supplied by the user.

Rules:
- use it as the background image of the hero;
- preserve original image quality/aspect;
- do not reconstruct the cards in HTML;
- do not use a strong wash that destroys the image;
- keep copy on the naturally quiet left side;
- hero height tracks image proportion on desktop rather than forcing an arbitrary oversized panel;
- mobile gets a deliberate crop/contrast treatment.

Hero copy contains only the core statement and concise support. Avoid unnecessary eyebrow/kicker text above the H1.

## 6. Atuação

Four columns:
- Product Design
- UX / Service Design
- Design Systems
- IA aplicada a produto e operação

Use one meaningful Lucide-style outline icon per field, 24px / ~1.75px. No icon tile, circle container or decorative badge.

The section title is quiet. The four fields are the content, not a giant secondary headline.

## 7. Camadas henrico.works

One shared editorial layer for:
- Portfolio
- MotoristaOPS
- CondoLogOPS
- PersonalTrainerOPS

Portfolio does not receive a privileged standalone section.

Only Portfolio and MotoristaOPS have real external destinations. Future products expand in place and never expose dead-end `saiba mais` links.

The disclosure must show factual scope/current state without fake screenshots or metrics.

## 8. Como trabalhamos

Five-step sequence:

`spec → plan → tasks → implement → converge`

Each step may use a restrained outline icon plus number, title and one concise sentence. The flow must scan horizontally on desktop and become a clear vertical sequence on mobile.

## 9. Contact/footer

Dark Ink field closes the page.

Contact uses moderate—not oversized—display typography and a direct email path.

Footer stays quiet: `h.`, `henrico.works`, `sistema · trabalho · prova`, location/year when useful. No fake legal links.

## 10. Interaction

- 180–240ms, ease-out;
- small hover translation 1–2px max;
- disclosure transitions only when they improve state understanding;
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
- keyboard-operable disclosures;
- minimum 44px interactive hit areas when practical;
- no color-only meaning;
- no page-level horizontal overflow from 320px;
- reduced-motion support.

## 12. Acceptance

A revision is blocked when it:
- drifts back to stale Syne/Signal-Yellow authority;
- uses a low-quality/recompressed hero;
- narrows the desktop composition enough to read as a small page floating in whitespace;
- removes meaningful iconography from the approved Atuação/Method composition or substitutes a generic mixed icon pack;
- invents evidence;
- creates dead-end navigation;
- builds but has no responsive visual QA.

Code validity is necessary, not sufficient.
