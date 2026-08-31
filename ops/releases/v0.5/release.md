# Release v0.5.0 — Operational System homepage

Date: 2026-08-30

## Added

- approved Operational System V4 homepage;
- real product/case evidence assets optimized as WebP;
- HenricoOPS proof layer on the public homepage;
- responsive desktop/tablet/mobile contracts;
- root governance files `AGENTS.md`, `PRODUCT.md`, `A11Y.md`;
- spec and ADR for the visual-system delta.

## Changed

- homepage thesis becomes `Trabalho real. Produtos próprios. Sistema por trás.`;
- public experience reference updated to 20+ years;
- active catalog normalized to MotoristaOPS, CondoLogOPS and PersonalTrainerOPS;
- HenricoOPS explicitly positioned as infrastructure;
- Signal Yellow `#FFC83D` introduced as a constrained human-approved public signal.

## Removed from homepage language

- LavaPro active positioning;
- legacy public product names;
- generic ecosystem/dashboard decoration;
- unverified product metrics and fake proof.

## Release gate

Static HTML/CSS validation passed locally. Astro build/CI and deployed responsive visual QA remain mandatory before merge to `main` and production acceptance.
