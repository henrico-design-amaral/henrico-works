# Spec — `/temp` refinement v2

Date: 2026-09-04
Status: active
Scope: temporary review route only

## Human-approved corrections
1. The hero/banner must read as one continuous editorial field. Text and identity composition must not look like two adjacent blocks or a text column next to a separate image panel.
2. Portfolio must stop behaving as a highlighted standalone section with named case thumbnails. It becomes one public layer of `henrico.works`, at the same taxonomic level as the other public layers.
3. Keep real external links only where a real destination exists: Portfolio and MotoristaOPS.
4. CondoLogOPS and PersonalTrainerOPS remain in-page disclosures without dead-end CTA.
5. Preserve the temporary route at `/temp`, `noindex,nofollow`, root homepage untouched.

## Target information architecture
Header → continuous Hero → Atuação → Camadas henrico.works → Como trabalhamos → Contato → Footer.

### Camadas henrico.works
- Portfolio — proof / public destination.
- MotoristaOPS — product in operation / public destination.
- CondoLogOPS — product in development / in-page disclosure.
- PersonalTrainerOPS — product in development / in-page disclosure.

## Visual requirements
- one continuous hero surface;
- no hard vertical split between copy and identity art;
- no isolated image panel background;
- portfolio has no client-logo wall, no named case thumbnails and no privileged headline;
- hierarchy driven by type, whitespace and thin rules;
- subtle motion only: fade, translate, disclosure; respect reduced motion;
- WCAG 2.2 AA target and 320px minimum layout support.

## Acceptance
- root `/` unchanged;
- `/temp` reflects these corrections;
- check/build pass;
- no horizontal overflow;
- keyboard access and focus remain visible;
- no dead-end navigation.
