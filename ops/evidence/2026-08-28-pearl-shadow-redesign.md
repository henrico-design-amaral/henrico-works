# Evidence — Pearl Shadow homepage redesign

Date: 2026-08-28
Branch: `feat/pearl-shadow-dossier-redesign-2026-08-28`
Scope: homepage visual architecture, copy hierarchy and durable design authority

## Trigger

The previous public-home redesign was rejected for weak visual quality, disproportionate hierarchy and generic AI-produced composition.

## Root causes found

1. Implementation diverged from `docs/brand.md` and the approved Pearl Shadow v2 ADR.
2. Gold/yellow, cyan and purple accents had been introduced despite explicit prohibition.
3. Several headings used first-person `Eu ...`, contrary to the writing rules.
4. The page relied on card/panel/dashboard choreography instead of the technical-editorial identity already present in the portfolio.
5. Internal ecosystem taxonomy received too much visual weight before professional value and evidence.
6. The repository had no single current `DESIGN.md` that an agent could load as an implementation contract.

## Corrective actions

- Rebuilt home as an editorial dossier rather than a product-card dashboard.
- Restored Pearl Shadow warm tonal fields and Sand/Pearl signal hierarchy.
- Replaced per-product color accents with one parent identity.
- Replaced product card grids with ledger rows.
- Replaced ecosystem hero panel with a factual index.
- Removed first-person headings.
- Added real professional case links for Petrobras, Ambev and Bayer.
- Added `DESIGN.md` as project-level visual authority for future agents.
- Added a V3 Homepage Design Contract with reference pack, IA and responsive composition spec.
- Preserved HenricoOPS as infrastructure rather than commercial product.

## External reference principles used

- Sanity: structured technical metadata and disciplined dark hierarchy.
- Runway: interface restraint, editorial rhythm and no-shadow depth.
- Vercel: explicit spacing/type discipline and responsive precision.
- Taste Skill: anti-generic audit and rejection of repetitive card layouts.

External identities were not copied; project-specific Pearl Shadow authority remains dominant.

## Validation required before acceptance

- Astro check/build in PR CI.
- Desktop rendered QA.
- Mobile rendered QA.
- Anti-generic review.
- Public Hostinger deployment verification after merge.

Build success alone is not a visual acceptance signal.
