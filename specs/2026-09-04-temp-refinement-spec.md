# Spec — `/temp` refinement v7

Date: 2026-09-04
Status: active
Scope: temporary review route only
Visual target: latest human-approved light editorial proof, corrected by Brand & Experience System v1.0.

## Latest human correction
The previous `/temp` hero treatment is superseded.

The hero must now be treated as a complete, continuous **16:9 visual composition across the monitor**, while live content remains constrained to the canonical 1440px canvas.

The canonical 1440px content canvas also loses desktop lateral inner padding: at the reference width it runs from edge to edge of the content canvas. Wider screens show only background/environmental bleed outside that canvas.

Typography is increased for visibility and the current HenricoOPS motion language is required, with reduced-motion support.

## Human-approved requirements
1. Rebuild the hero as one continuous visual field rather than a short image strip.
2. Canonical hero asset for `/temp`: `public/media/henrico-works-hero-v2.svg`.
3. Hero background is full-bleed across the viewport and may extend beyond the 1440 content canvas.
4. Live hero content remains locked to `max-width: 1440px`.
5. At a 1440px reference viewport, hero resolves as a full 16:9 field (~810px high), not the superseded ~435px strip.
6. Use a continuous Pearl paper field with quiet left region, identity composition to the right and no hard color seam.
7. Hero H1/support remain live HTML. Do not bake the core copy into the visual asset.
8. `h.` + `henrico.works` remain the header identity.
9. Inter is the public family; mono is metadata only.
10. Increase hierarchy/legibility versus the earlier `/temp` version: hero display ~96–112px at 1440, major headings ~44–58px, project titles ~27–34px, body generally 15–18px.
11. **Canonical desktop content canvas = max 1440px with no internal lateral padding/gutter.**
12. On viewports wider than 1440, center that canvas and let only environmental/background fields occupy the extra lateral space.
13. Responsive safe area is allowed/required below desktop: ~28px tablet, ~20px mobile, ~16px small mobile.
14. Use controlled consistent outline iconography for Atuação and Method.
15. The ecosystem ledger order is fixed: `HenricoOPS → Portfolio → MotoristaOPS → CondoLogOPS → PersonalTrainerOPS`.
16. All ecosystem/project items are permanently visible; no accordion, collapse or hidden explanatory content.
17. Every row exposes `O que é → Por que existe → Para quem → Estado atual`.
18. Portfolio remains proof, not a privileged standalone showcase.
19. Only Portfolio and MotoristaOPS have real external destinations.
20. CondoLogOPS and PersonalTrainerOPS have no dead-end CTA.
21. Apply the standard page motion framework: initial hero/header reveal, scroll-entry reveal, restrained hover/focus motion and subtle desktop hero response.
22. Motion must never hide essential information and must fully respect `prefers-reduced-motion`.
23. Preserve `/temp`, `noindex,nofollow`; root homepage remains unchanged.

## Target IA
Header → Hero → Atuação → Ecossistema henrico.works → Como trabalhamos → Contato → Footer.

## Desktop reference frame
Target reference viewport: 1440px wide.

- Header: ~76px.
- Hero: 16:9 / ~810px high.
- Hero H1: ~96–112px, compact ~0.90 leading.
- Hero lead: ~24–31px.
- Main structural content occupies the complete 1440 content canvas with no internal desktop gutter.
- Section headings: ~44–58px.
- Project titles: ~27–34px.
- Atuação titles: ~22–27px.
- Body: 15–18px.
- Metadata: 11–12px.
- Thin warm dividers; no card-wall effect.

## Hero background policy
Canonical source: `public/media/henrico-works-hero-v2.svg`, 1920×1080 vector field.

Desktop ≥ 1024px:
- full-bleed hero surface;
- `background-size: cover` with centered composition;
- live copy stays inside the 1440 content canvas;
- restrained left-side Pearl veil may improve copy legibility;
- no abrupt image boundary, no artificial vertical seam;
- no reconstruction of brand cards as HTML;
- no obsolete fixed 1440×435 crop.

Tablet/mobile:
- same source field;
- deliberate crop/positioning;
- a restrained vertical Pearl layer protects text;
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
- header/hero load reveal;
- one-time section reveals via intersection observation;
- small stagger inside repeated structures;
- restrained hover movement in Atuação, ecosystem and Method;
- tiny hero background response on fine-pointer desktop only;
- typical interaction 180–240ms;
- reveal duration around 720ms;
- no scroll hijack, ambient loop or strong parallax;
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
- `/temp` uses continuous 16:9 hero field;
- hero has no visible seam and no short-strip crop;
- content stays inside 1440 and has no desktop inner lateral gutter;
- typography is visibly stronger than earlier `/temp` builds;
- ecosystem ledger is fully open with HenricoOPS first;
- standard motion framework works and reduced-motion fallback is safe;
- Astro check/build pass;
- no horizontal overflow from 320px;
- keyboard operation and visible focus;
- no dead-end navigation;
- responsive rendered Visual QA at desktop/tablet/mobile is required before promotion.
