# Spec — `/temp` refinement v4

Date: 2026-09-04
Status: active
Scope: temporary review route only
Visual target: latest human-approved light editorial proof, corrected by Brand & Experience System v1.0.

## Rejected preview findings
The published preview is not accepted as visual convergence because it diverges materially from the approved proof:
- desktop shell is too narrow on large screens;
- hero asset is visibly over-compressed/pixelated;
- hero hierarchy is weaker than the approved composition;
- Atuação lost the meaningful outline iconography from the approved proof;
- body/functional copy is too small in several areas;
- section rhythm is too sparse and the page reads like a small centered microsite;
- current root brand/design contracts were stale and conflicted with the latest human-approved direction.

## Human-approved requirements
1. Use the actual approved hero image as the hero background at high fidelity.
2. Do not reconstruct hero cards in HTML and do not wash the image with a heavy gradient.
3. Keep copy on the quiet left side of the image.
4. `h.` + `henrico.works` remain the header identity.
5. Inter is the public family; mono is metadata only.
6. Restore controlled, consistent outline iconography where it improves scanning: four Atuação icons and five Method icons.
7. Use a wider editorial shell on large displays (up to 1760px), while keeping reading widths constrained.
8. Portfolio remains one layer of henrico.works, not a standalone showcase.
9. Only Portfolio and MotoristaOPS have real external destinations.
10. CondoLogOPS and PersonalTrainerOPS remain in-page disclosures.
11. Preserve `/temp`, `noindex,nofollow`; root homepage remains unchanged.

## Target IA
Header → Hero → Atuação → Camadas henrico.works → Como trabalhamos → Contato → Footer.

## Typography target
- hero: 62–112px desktop;
- column title: 19–26px;
- lead: 20–30px;
- body: 15–18px;
- metadata: 11–12px;
- line-height body ~1.5–1.65.

## Icon target
Lucide-style outline:
- 24px / ~1.75px for Atuação;
- 28–32px / ~1.5px for Method;
- monochrome, round caps/joins;
- no tile/container.

## Visual system
- Pearl `#F2EFE9`;
- Ink `#17120E`;
- Sand `#C9B89F` signal;
- warm thin rules;
- no large decorative gradients;
- little/no shadow;
- motion 180–240ms, purposeful only.

## Acceptance
- root `/` unchanged;
- `/temp` matches approved proportions more closely on wide desktop;
- hero source is high-fidelity and not visibly blocky;
- Astro check/build pass;
- no horizontal overflow from 320px;
- keyboard operation and visible focus;
- no dead-end navigation;
- responsive rendered Visual QA required before promotion.
