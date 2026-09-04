# Spec — `/temp` refinement v3

Date: 2026-09-04
Status: active
Scope: temporary review route only

## Human-approved corrections
1. Hero/banner reads as one continuous editorial field. Copy and identity composition share the same surface; no visible half-text/half-image split.
2. Portfolio is not a privileged standalone showcase. It becomes one layer of `henrico.works`, beside the products, with the same structural treatment.
3. Copy must be factual and aligned to the approved ecosystem. No invented logistics platform language, fake metrics or generic agency claims.
4. Typography follows the approved public system: Inter as the only expressive UI/display family; monospace only for metadata, indexes and states.
5. Iconography is reduced aggressively. No generic decorative icon pack. Use only directional/system glyphs when interaction requires them.
6. Spacing, line length and rules drive hierarchy before cards, shadows or decoration.
7. Keep real external links only where a real destination exists: Portfolio and MotoristaOPS.
8. CondoLogOPS and PersonalTrainerOPS remain in-page disclosures without dead-end CTA.
9. Preserve `/temp`, `noindex,nofollow`; root homepage remains unchanged.

## Target information architecture
Header → continuous Hero → Atuação → Camadas henrico.works → Como trabalhamos → Contato → Footer.

### Atuação
Four fields only:
- Product Design
- UX / Service Design
- Design Systems
- IA aplicada a produto e operação

No decorative icons.

### Camadas henrico.works
- Portfolio — prova pública / destino real.
- MotoristaOPS — produto em operação / destino real.
- CondoLogOPS — produto em desenvolvimento / disclosure local.
- PersonalTrainerOPS — produto em desenvolvimento / disclosure local.

Portfolio and products use the same editorial disclosure pattern. Portfolio has no client-logo wall and no dedicated hero headline.

## Visual system
- Pearl `#F2EFE9` dominant field;
- Root `#17120E` ink/dark field;
- Sand `#C9B89F` small signal only;
- Inter 400/500/600;
- mono metadata only;
- max content width 1344px;
- 65ch max reading width;
- 8px spacing base;
- thin 1px warm rules;
- little/no shadow;
- no rounded SaaS card wall;
- no gradients used as spectacle; any tonal blend is only to unify a continuous surface;
- motion 180–240ms, ease-out, small fade/translate/disclosure only;
- reduced motion mandatory.

## Acceptance
- root `/` unchanged;
- `/temp` reflects these corrections;
- Astro check/build pass;
- no horizontal overflow from 320px;
- keyboard operation and visible focus;
- no dead-end navigation;
- no generic iconography;
- Portfolio has equal layer status, not a highlighted standalone section;
- desktop/tablet/mobile visual review required before promotion.
