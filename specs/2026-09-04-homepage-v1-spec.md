# Spec — henrico.works Homepage v1 / Brand System v1

Status: ACTIVE
Date: 2026-09-04
Branch: `feat/henrico-works-v1-brand-homepage`

## Intent
Rebuild the public homepage as a simple living brochure using the approved `h.` mother-brand identity and current ecosystem truth.

## Required outcomes
1. Apply `h.` + `henrico.works` identity.
2. Replace Operational System V4 public styling with Brand System v1.
3. Make ecosystem hierarchy explicit.
4. Keep only real product/proof destination actions.
5. Explain unfinished products in-page; do not create empty pages.
6. Show MotoristaOPS as operating.
7. Show Portfolio as proof.
8. Show HenricoOPS as infrastructure, not product.
9. Show current capabilities and operating method.
10. Preserve `/squadboard` and operational endpoints.

## Homepage sections
1. Header
2. Hero
3. What henrico.works is
4. Products / Ecosystem Explorer
5. MotoristaOPS spotlight
6. Portfolio proof
7. HenricoOPS infrastructure
8. Capabilities
9. Method
10. Current state
11. Contact
12. Footer

## Link contract
External product/proof links in v1:
- `https://www.motoristaops.com.br/`
- `https://portfolio.henrico.works/`

No external destination action for CondoLogOPS, PersonalTrainerOPS or HenricoOPS.

## Evidence contract
Use repository media already tied to real work. Remove stale/invented dashboard metrics from the public homepage. No invented progress percentages.

## Visual contract
Resolve from `docs/brand.md`, `STYLE_GUIDE.md`, `DESIGN_SYSTEM.md`, `DESIGN.md`.

## Accessibility
Follow `A11Y.md`. Use native HTML disclosure where possible. 320px+, keyboard, focus-visible, reduced motion, semantic landmarks and no information only by color.

## Implementation boundary
- public homepage and shared public favicon/brand treatment may change;
- `/squadboard` and API/telemetry files are preserved;
- no deploy/publication in this work session without explicit release approval.

## Acceptance
- Astro check/build CI passes;
- no broken/placeholder product CTA;
- only current external product/proof destinations are present;
- responsive structure has no designed overlaps;
- real evidence only;
- rendered Visual QA is required before merge approval.
