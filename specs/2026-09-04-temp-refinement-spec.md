# Spec — `/temp` refinement v5

Date: 2026-09-04
Status: active
Scope: temporary review route only
Visual target: latest human-approved light editorial proof, corrected by Brand & Experience System v1.0.

## Comparison diagnosis
The current published preview remains materially different from the approved proof.

Primary gaps:
- content scale and rhythm do not yet match the approved reference;
- hero image quality remains below target;
- hero must use a fixed desktop composition rather than continuously resizing with the viewport;
- current desktop container behavior must be corrected to the approved `1440px` ceiling;
- Method icon framing and active disclosure states need stronger visual parity with the proof;
- mobile must be treated as a designed composition, not a collapsed desktop layout.

## Human-approved requirements
1. Use the actual approved hero image as the hero background at high fidelity.
2. Do not reconstruct hero cards in HTML and do not wash the image with a heavy gradient.
3. Keep copy on the quiet left side of the image.
4. `h.` + `henrico.works` remain the header identity.
5. Inter is the public family; mono is metadata only.
6. Use controlled, consistent outline iconography where it improves scanning: four Atuação icons and five Method icons.
7. **Canonical content container = max 1440px.**
8. Hero is full-bleed and may extend beyond the 1440 content container on larger displays.
9. Desktop hero background uses a fixed 1440-reference composition (~1440×435 visual field) centered horizontally. It must not continuously inflate on ultra-wide screens.
10. Portfolio remains one layer of henrico.works, not a standalone showcase.
11. Only Portfolio and MotoristaOPS have real external destinations.
12. CondoLogOPS and PersonalTrainerOPS remain in-page disclosures.
13. Preserve `/temp`, `noindex,nofollow`; root homepage remains unchanged.

## Target IA
Header → Hero → Atuação → Camadas henrico.works → Como trabalhamos → Contato → Footer.

## Desktop reference frame
Target reference viewport: 1440px wide.

- Header: ~72px.
- Hero: ~435px high.
- Hero H1: ~82–88px, compact leading.
- Hero copy uses an editorial inset relative to the header brand edge.
- Main section content stays inside the 1440 container and may use ~40–48px inner alignment inset.
- Section headings: ~34–44px.
- Column/project titles: ~19–28px.
- Body: 15–17px.
- Metadata: 11–12px.
- Thin warm dividers; no card-wall effect.

## Hero background policy
Source: approved 2048×618 identity image.

Desktop ≥ 1024px:
- fixed `background-size: 1440px auto` (or equivalent fixed 1440×435 composition);
- centered top;
- Pearl background fills outside the image when viewport is wider;
- no blur/upscale filter;
- no strong overlay.

Tablet/mobile:
- same source asset;
- deliberate crop and positioning;
- a restrained Pearl contrast layer is allowed only when required for text readability;
- no page overflow.

## Icon target
Atuação:
- Lucide-style outline;
- 24px / ~1.75px;
- no tile/container.

Method:
- Lucide-style outline;
- icon sits inside a restrained circular 44–48px outline frame, matching the approved proof;
- monochrome;
- arrow only between desktop steps.

## Interaction target
Desktop:
- disclosure rows expose hover/focus state;
- current open row receives a quiet active surface/border signal;
- text links have restrained underline/directional treatment.

Mobile:
- interactive hit areas target ~44px minimum;
- accordion state remains obvious without hover;
- no tiny precision-only controls.

## Visual system
- Pearl `#F2EFE9`;
- Ink `#17120E`;
- Sand `#C9B89F` signal;
- warm thin rules;
- no large decorative gradients;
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
- hero source is high-fidelity and not visibly blocky;
- hero background does not grow arbitrarily on ultra-wide screens;
- Astro check/build pass;
- no horizontal overflow from 320px;
- keyboard operation and visible focus;
- no dead-end navigation;
- responsive rendered Visual QA required before promotion.
