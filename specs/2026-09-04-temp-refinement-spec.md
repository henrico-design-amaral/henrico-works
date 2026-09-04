# Spec — `/temp` refinement v8

Date: 2026-09-04
Status: active
Scope: temporary review route only
Visual target: latest human-approved light editorial proof, corrected by Brand & Experience System v1.0.

## Latest human correction
The first viewport is now a hard composition rule:

> **Header + Hero occupy the complete first fold, without exposing the next section.**

The continuous hero remains full-bleed while live content is constrained to the canonical 1440px canvas. On desktop the 1440px content canvas has no internal lateral gutter. Wider screens expose only environmental/background bleed outside that canvas.

Motion must preserve the interaction language already present on the root `henrico.works`: sticky header state change, restrained navigation/link hover, subtle media response and purposeful content-entry motion. The `/temp` page may use its existing section reveal framework as long as it remains calm and fully reduced-motion safe.

## Human-approved requirements
1. Header + Hero together equal the first visible viewport height.
2. No part of `Atuação` may be visible in the initial fold at any supported viewport height.
3. Canonical desktop header height: ~76px; Hero consumes `100svh - header`.
4. Canonical mobile header height: ~66px; Hero consumes `100svh - mobile header`.
5. Rebuild/retain the hero as one continuous visual field rather than a short image strip.
6. Canonical hero asset for `/temp`: `public/media/henrico-works-hero-v2.svg`.
7. Hero background is full-bleed across the viewport and may extend beyond the 1440 content canvas.
8. Live hero content remains locked to `max-width: 1440px`.
9. Use a continuous Pearl paper field with quiet left region, identity composition to the right and no hard color seam.
10. Hero H1/support remain live HTML. Do not bake the core copy into the visual asset.
11. `h.` + `henrico.works` remain the header identity.
12. Inter is the public family; mono is metadata only.
13. Maintain strong hierarchy: hero display ~84–118px depending on desktop viewport, major headings ~44–58px, project titles ~27–34px, body generally 15–18px.
14. **Canonical desktop content canvas = max 1440px with no internal lateral padding/gutter.**
15. On viewports wider than 1440, center that canvas and let only environmental/background fields occupy the extra lateral space.
16. Responsive safe area is required below desktop: ~28px tablet, ~20px mobile, ~16px small mobile.
17. Use controlled consistent outline iconography for Atuação and Method.
18. Ecosystem ledger order stays `HenricoOPS → Portfolio → MotoristaOPS → CondoLogOPS → PersonalTrainerOPS`.
19. All ecosystem/project items remain permanently visible.
20. Every row exposes `O que é → Por que existe → Para quem → Estado atual`.
21. Portfolio remains proof, not a privileged standalone showcase.
22. Only Portfolio and MotoristaOPS have real external destinations.
23. CondoLogOPS and PersonalTrainerOPS have no dead-end CTA.
24. Apply motion behavior aligned with the root page: header scroll state, nav/link hover, subtle pointer response and calm content reveals.
25. Motion must never hide essential information and must fully respect `prefers-reduced-motion`.
26. Preserve `/temp`, `noindex,nofollow`; root homepage remains unchanged.

## Target IA
Header → Hero → Atuação → Ecossistema henrico.works → Como trabalhamos → Contato → Footer.

## First-fold policy
Desktop/tablet:
- header remains in normal layout flow and sticky;
- `.temp-hero` height = `calc(100svh - 76px)`;
- first fold ends exactly at Hero bottom rule;
- next section begins below the fold.

Mobile:
- header target ~66px;
- `.temp-hero` height = `calc(100svh - 66px)`;
- hero copy and identity crop are recomposed deliberately;
- no next-section leak into the initial viewport.

`100vh` may be retained as fallback, with `100svh` as the preferred modern viewport unit.

## Hero background policy
Canonical source: `public/media/henrico-works-hero-v2.svg`, 1920×1080 vector field.

Desktop ≥ 1024px:
- full-bleed hero surface;
- `background-size: cover` with centered composition;
- live copy stays inside the 1440 content canvas;
- restrained left-side Pearl veil may improve copy legibility;
- no abrupt image boundary or artificial vertical seam;
- no reconstruction of brand cards as HTML.

Tablet/mobile:
- same source field;
- deliberate crop/positioning;
- a restrained Pearl layer protects text;
- mobile is designed separately, not desktop compression;
- no overflow.

## Layout policy
Desktop 1440 canvas:
- `.temp-shell`: width 100%, max-width 1440px, centered;
- no desktop lateral padding inside the shell;
- wider viewport area is environment/bleed only.

Responsive safe area:
- compact/tablet: ~28px;
- mobile: ~20px;
- ~390px and below: ~16px.

## Motion policy
Runtime: `public/scripts/temp-motion.js`.

Required behavior:
- header gains a slightly more opaque/defined state after ~12px scroll, matching root-page behavior;
- nav/link underline or directional hover remains restrained;
- hero/header load reveal;
- one-time section reveals via intersection observation;
- small stagger inside repeated structures;
- restrained hover movement in Atuação, ecosystem and Method;
- tiny hero background response on fine-pointer desktop only;
- typical interaction 180–240ms;
- reveal duration around 720ms;
- no scroll hijack, ambient loop or strong parallax;
- mobile navigation closes after selecting a destination;
- `prefers-reduced-motion` shows everything immediately and disables non-essential transitions.

## Icon target
Atuação:
- Lucide-style outline character;
- ~24–28px;
- ~1.65–1.75px stroke;
- no tile/container.

Method:
- outline glyph in restrained ~50–54px circular frame;
- monochrome;
- arrow only between desktop steps.

## Responsive gates
- 1440 desktop reference;
- 1024 compact desktop/tablet;
- 768 tablet/mobile boundary;
- 390 mobile reference;
- 320 minimum-width safety.

## Acceptance
- root `/` unchanged;
- Header + Hero occupy exactly the first fold;
- no `Atuação` content leaks above the fold;
- `/temp` uses continuous hero field with no visible seam;
- content stays inside 1440 and has no desktop inner lateral gutter;
- typography remains clearly legible;
- ecosystem ledger is fully open with HenricoOPS first;
- motion behavior is aligned with root interaction language;
- reduced-motion fallback is safe;
- Astro check/build pass;
- no horizontal overflow from 320px;
- keyboard operation and visible focus;
- no dead-end navigation;
- responsive rendered Visual QA at desktop/tablet/mobile is required before promotion.
