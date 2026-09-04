# Spec — `/temp` refinement v6

Date: 2026-09-04
Status: active
Scope: temporary review route only
Visual target: latest human-approved light editorial proof, corrected by Brand & Experience System v1.0.

## Latest human correction
The `/temp` direction keeps the approved hero asset and 1440px desktop frame, but corrects two material issues:

1. The hero transition between the quiet Pearl copy field and the photographic identity field must be optically continuous. A long, low-contrast linear Pearl blend is required; no visible color seam or abrupt image start is acceptable.
2. The ecosystem/project list is no longer collapsible. Every layer is visible by default as an open editorial ledger so the page immediately explains what each layer is, why it exists, who it serves and its current state.
3. `HenricoOPS` is the first item in that ledger because it is the structural ecosystem/base that sustains the other layers. It is presented explicitly as infrastructure, not as a fourth commercial product.

## Human-approved requirements
1. Use the actual approved hero image as the hero background at high fidelity.
2. Do not reconstruct hero cards in HTML.
3. Keep copy on the quiet left side of the image.
4. Apply a restrained linear Pearl transition across the hero to remove any abrupt color boundary while preserving the image itself.
5. `h.` + `henrico.works` remain the header identity.
6. Inter is the public family; mono is metadata only.
7. Use controlled, consistent outline iconography where it improves scanning: four Atuação icons and five Method icons.
8. **Canonical content container = max 1440px.**
9. Hero is full-bleed and may extend beyond the 1440 content container on larger displays.
10. Desktop hero background uses a fixed 1440-reference composition (~1440×435 visual field) centered horizontally. It must not continuously inflate on ultra-wide screens.
11. The ecosystem ledger order is fixed for this version: `HenricoOPS → Portfolio → MotoristaOPS → CondoLogOPS → PersonalTrainerOPS`.
12. All ecosystem/project items are permanently visible; no accordion, collapse or hidden content.
13. Every row exposes four factual fields: `O que é → Por que existe → Para quem → Estado atual`.
14. Portfolio remains proof, not a privileged standalone showcase.
15. Only Portfolio and MotoristaOPS have real external destinations.
16. CondoLogOPS and PersonalTrainerOPS have no dead-end CTA.
17. Preserve `/temp`, `noindex,nofollow`; root homepage remains unchanged.

## Target IA
Header → Hero → Atuação → Ecossistema henrico.works → Como trabalhamos → Contato → Footer.

## Desktop reference frame
Target reference viewport: 1440px wide.

- Header: ~72px.
- Hero: ~435px high.
- Hero H1: ~82–88px, compact leading.
- Hero copy uses an editorial inset relative to the header brand edge.
- Main section content stays inside the 1440 container and may use ~40–48px inner alignment inset.
- Section headings: ~34–44px.
- Project titles: ~22–28px.
- Body: 14–17px.
- Metadata: 10–12px.
- Thin warm dividers; no card-wall effect.

## Hero background policy
Source: approved 2048×618 identity image.

Desktop ≥ 1024px:
- fixed `background-size: 1440px 435px` (or equivalent fixed 1440-reference composition);
- centered top;
- neutral background fills outside the image on wider viewports;
- use a long Pearl linear overlay from the left that reaches transparent gradually around the middle/right field;
- no hard seam, blur filter or aggressive image wash.

Tablet/mobile:
- same source asset;
- deliberate crop and positioning;
- transition becomes vertical when necessary to protect text readability;
- no page overflow.

## Ecosystem ledger policy
The section is an explanatory system map, not a compact navigation control.

Each item is always open and includes:
- index;
- name;
- descriptor;
- state;
- what it is;
- why it exists;
- who it is for;
- current state;
- external link only when a real public destination exists.

`HenricoOPS` may receive a quiet base signal (subtle Sand line/surface) to indicate structural precedence without making it look like a commercial card.

## Icon target
Atuação:
- Lucide-style outline;
- 24px / ~1.75px;
- no tile/container.

Method:
- Lucide-style outline;
- icon sits inside a restrained circular 44–48px outline frame;
- monochrome;
- arrow only between desktop steps.

## Interaction target
Desktop:
- links expose restrained hover/focus states;
- project rows themselves are informational and must not imply collapsibility;
- no `+/-` toggle glyphs in ecosystem rows.

Mobile:
- external link hit areas target ~44px minimum;
- all project information remains visible in one-column flow;
- no tiny precision-only controls.

## Visual system
- Pearl `#F2EFE9`;
- Ink `#17120E`;
- Sand `#C9B89F` signal;
- warm thin rules;
- hero blend may use a functional Pearl linear gradient only to unify the image field;
- little/no shadow;
- motion 180–240ms, purposeful only.

## Responsive gates
- 1440 desktop reference;
- 1024 tablet/compact desktop;
- 768 tablet/mobile boundary;
- 390 mobile reference;
- 320 minimum-width safety.

## Acceptance
- root `/` unchanged;
- `/temp` matches approved proportions substantially more closely at 1440;
- hero source is high-fidelity and its Pearl/photo transition is visibly smooth;
- hero background does not grow arbitrarily on ultra-wide screens;
- HenricoOPS is visibly first in the ecosystem ledger;
- all five ecosystem/project layers are visible without interaction;
- Astro check/build pass;
- no horizontal overflow from 320px;
- visible keyboard focus on real links/controls;
- no dead-end navigation;
- responsive rendered Visual QA required before promotion.
