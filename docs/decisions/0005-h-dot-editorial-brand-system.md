# ADR 0005 — `h.` editorial brand system and homepage hierarchy

Status: Accepted
Date: 2026-09-04

## Context
Historical henrico.works explorations produced several valid but competing directions: dark editorial, operational yellow signal, blue/green experiments, serif premium studies and wordmark-only identity. The current goal is simpler: henrico.works is the ecosystem's public brochure and mother brand, while child products keep their own identities.

The human-approved visual decision on 2026-09-04 selects the simple lowercase `h.` with dot as the reduced mark and a restrained editorial system built around the existing ecosystem structure.

## Decision
### Identity
- reduced mark: `h.`
- wordmark: `henrico.works`
- institutional lockup: `h.` + `henrico.works`

### Visual system
- Paper `#F6F6F4` dominant public field;
- Ink `#0D0D0D` primary text;
- Graphite `#1C1F22` structural dark;
- Silver `#C8CDD2` support;
- Gold Signal `#B88A2D` controlled ecosystem signature;
- Manrope for public display/brand hierarchy;
- Inter for body/UI;
- thin rules, negative space, low shadow dependence;
- real artifacts as visual evidence.

### Architecture
- henrico.works = parent;
- products = MotoristaOPS, CondoLogOPS, PersonalTrainerOPS;
- Portfolio = proof;
- HenricoOPS = infrastructure;
- LavaPro excluded.

### Action integrity
Only MotoristaOPS and Portfolio receive current external destination actions. No dead-end `saiba mais` for unfinished products or HenricoOPS.

### Information presentation
Use in-page progressive disclosure/Ecosystem Explorer for product explanation rather than creating empty complement pages.

## Consequences
Positive:
- one durable mother-brand system across site, LinkedIn and thumbnails;
- child identities remain independent;
- simpler page and clearer hierarchy;
- fewer dead ends and less fake maturity;
- easier responsive implementation.

Trade-offs:
- older dark Operational System V4 composition becomes historical rather than active;
- some existing CSS/components are not reused on the public homepage;
- child products without approved visual contracts remain neutral on the mother site.

## Supersedes
- ADR 0004 only where it defines the public homepage visual palette/type/composition;
- `docs/brand.md` 2026-08-30 rule that a reduced mark was not required;
- `DESIGN.md` 2026-08-30 visual authority.

Historical evidence remains preserved in Git.
