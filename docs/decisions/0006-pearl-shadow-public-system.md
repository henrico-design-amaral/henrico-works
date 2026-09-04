# ADR 0006 — Pearl Shadow public system and six-block homepage

Status: ACCEPTED
Date: 2026-09-04

## Decision
Adopt the human-approved `henrico.works Brand & Experience System v1.0` as the public authority.

### Visual authority
- Pearl Shadow palette replaces the earlier Paper/Graphite/Gold public proposal.
- Inter becomes the primary public type family.
- technical mono remains metadata-only.
- no serif in V1.

### Public IA
Reduce homepage content to six blocks: Hero, Atuação, Trabalho/evidência, Produtos/Progressive Project Layer, Como trabalhamos, Contato.

### Taxonomy
- Portfolio = proof.
- MotoristaOPS = operating product with public link.
- CondoLogOPS + PersonalTrainerOPS = products in development with in-page disclosure only.
- HenricoOPS = internal infrastructure/governance; not a public homepage section.
- LavaPro = outside active architecture.

### UX
Never render a discovery CTA without a real destination. Native progressive disclosure is the default for products without public pages.

## Consequences
- Existing branch implementation must be converged before release.
- Old public color/type authority is superseded.
- Internal HVS foundations may still inform accessibility and QA, but old product names and provisional public brand tokens do not carry forward.
