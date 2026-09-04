# henrico.works — Durable Decisions

Status: ACTIVE
Version: 1.8
Date: 2026-09-04

## Current decisions

### 2026-09-04 — Solid chapter palette v2 + shared alignment + manifesto
Status: ACTIVE
Supersedes: the Hero background exception, the temporary Hero background freeze clause, and section-specific heading grids that produced inconsistent alignment.

Decision:
- every visual chapter on `/temp`, including the Hero, owns exactly one **solid background color**; section backgrounds do not use gradients, tonal interpolation or background-image fields;
- canonical sequence is `Header #F8F4EE → Hero #F2EFE9 → Atuação #E7DDD2 → Sistema #D8CABB → Ecossistema #C9B89F → Método #806C5B → Referências #5E493D → Manifesto #3B2D26 → Footer #211A14`;
- the Hero identity cards, their scale, first-fold geometry, responsive composition and restrained pointer/scroll motion remain preserved; only the Hero chapter background is flattened to solid Pearl;
- all narrated chapters use one shared header contract: label + title on the left, supporting paragraph on the right, with the same baseline, column logic, type scale and mobile stacking behavior;
- Atuação now receives a proper narrated heading so it participates in the same hierarchy instead of appearing as a detached grid;
- the closing Principle evolves into a short public **henrico.works Manifesto**, preserving the line `Nada começa do zero. Tudo evolui com memória.` and explaining the purpose through problem-first work, operational memory and execution quality;
- downstream section work must not incidentally change Hero card geometry or scale.

Why:
Rendered review showed two remaining inconsistencies: sections still read as if a page-wide gradient were running through them, and titles/supporting copy did not share one compositional baseline. The user explicitly requested one solid color per section, consistent alignment and a concise manifesto about purpose.

Affected surfaces:
`src/pages/temp/index.astro`, `src/styles/temp-page.css`, `DECISIONS.md`.

### 2026-09-04 — System narrative expansion + restored Hero freeze
Status: ACTIVE for narrative architecture; Hero background freeze superseded by Solid chapter palette v2.
Supersedes: the assumption that `/temp` should stop after Atuação → Ecossistema → Método → Footer.

Decision:
- Hero first-fold geometry, identity-card scale, responsive composition and pointer motion are frozen against incidental downstream changes; its background field is governed by Solid chapter palette v2;
- the page narrative becomes `Hero → Atuação → O que é a henrico.works → Ecossistema → Método → Referências/Governança → Manifesto → Footer`;
- the new public-system explanation states that henrico.works organizes projects, references, decisions and digital systems so they evolve with continuity rather than restarting from zero;
- the ecosystem ledger remains open and ordered `HenricoOPS → Portfolio → MotoristaOPS → CondoLogOPS → PersonalTrainerOPS`;
- the method is promoted from a small process row to a narrated chapter headed `Como uma ideia vira sistema.`;
- method motion uses scroll progress to advance the line and current step instead of simply completing the line on section entry;
- the references/governance chapter exposes four public concepts only: global references, project references, quality criteria and operational memory; it does not expose private governance internals;
- the references hub is presented honestly as `base interna em evolução`, with no false public destination;
- Header navigation is simplified to `sistema / projetos / método / referências`;
- Footer public destinations remain e-mail, LinkedIn, Portfolio, MotoristaOPS and GitHub.

Why:
The page must communicate henrico.works as a living professional system, not only as a portfolio or a list of products. The approved research/curation brief explicitly calls for stronger system explanation, operational method, reference governance, memory and continuity while keeping motion restrained and useful.

Affected surfaces:
`src/pages/temp/index.astro`, `src/styles/temp-page.css`, `public/scripts/temp-motion.js`.

### 2026-09-04 — Solid chapter surfaces + CSS ownership cleanup
Status: SUPERSEDED by Solid chapter palette v2 for the final color model; CSS ownership rules remain ACTIVE.
Supersedes: continuous page-wide tonal ramp and runtime-injected visual CSS on `/temp`.

Decision:
- `/temp` uses one solid color per chapter instead of a continuous page gradient;
- visual styling lives in CSS (`temp-preview.css` + `temp-page.css`), not in JavaScript-generated `<style>` blocks;
- `temp-motion.js` owns behavior only: active navigation, progress, reveal observers, method progress and restrained Hero pointer/scroll motion;
- no route-level inline `<style>` block is used by `/temp`;
- hover/focus states may use restrained translucent overlays, but they do not change the solid chapter surface model.

Why:
The previous implementation mixed CSS, route-level inline styles and runtime-injected CSS, which created visual interference and made the tonal model difficult to reason about. The user explicitly replaced the continuous page gradient with discrete solid sections and requested code cleanup to remove competing sources of truth.

Affected surfaces:
`src/styles/temp-preview.css`, `src/styles/temp-page.css`, `public/scripts/temp-motion.js`, `src/pages/temp/index.astro`.

### 2026-09-04 — First-fold hero + root-motion parity
Status: ACTIVE
Supersedes: previous fixed 16:9-height assumption when it conflicts with the initial viewport fold.

Decision:
- Header + Hero own the complete first visible viewport;
- desktop/tablet Hero height is `100svh - 76px` (with `100vh` fallback);
- mobile Hero height is `100svh - 66px` (with `100vh` fallback);
- no part of the next `Atuação` section is visible in the initial fold;
- the hero surface remains full-bleed while live content remains inside the 1440px canvas;
- the 1440px desktop canvas keeps zero internal lateral gutter;
- Hero uses the solid Pearl chapter surface defined by Solid chapter palette v2 and independently positioned identity cards;
- motion behavior is aligned with the root page: header receives a more defined scrolled state after ~12px, nav/link hover stays restrained, hero response is subtle and content reveals remain purposeful;
- mobile navigation closes after destination selection;
- `prefers-reduced-motion` continues to expose all content immediately and disable non-essential motion.

Why:
The hero is the opening experience, not merely a large image. The user explicitly established that Header + Hero must form the first fold without exception and asked that the temporary page inherit the interaction character already present on the root experience.

Affected surfaces:
`src/styles/temp-preview.css`, `src/styles/temp-page.css`, `public/scripts/temp-motion.js`, scoped `/temp` spec.

### 2026-09-04 — 1440 content canvas + full-bleed hero surface
Status: ACTIVE
Supersedes: previous `/temp` fixed ~1440×435 hero-strip geometry and desktop inset/gutter rules.

Decision:
- the public content canvas remains capped at **1440px**;
- the canonical desktop 1440 canvas has **no internal lateral padding/gutter**;
- on monitors wider than 1440px the content canvas remains centered and only the chapter surface occupies the extra lateral area;
- Hero is a complete first-fold surface, not a short strip;
- live headline/support stay in HTML and remain locked to the 1440 canvas;
- identity cards are independent DOM/runtime objects instead of being baked into the background asset;
- tablet/mobile receive deliberate safe-area padding and their own composition state;
- public typography is scaled up for stronger visibility;
- the standard motion runtime is active: load reveal, one-time scroll reveal, restrained hover/focus motion and tiny fine-pointer hero response;
- `prefers-reduced-motion` disables non-essential motion and exposes content immediately.

Why:
The short hero strip and desktop inner gutters made the page read as a compressed microsite and broke the intended monitor-wide composition. The user explicitly approved a full hero environment while keeping visible content bounded to 1440px.

Affected surfaces:
`src/styles/temp-preview.css`, `src/styles/temp-page.css`, `public/scripts/temp-motion.js`, `src/pages/temp/index.astro`, `docs/brand.md`, `DESIGN.md`, scoped `/temp` spec.

### 2026-09-04 — Brand & Experience System v1.0
Status: ACTIVE
Supersedes: 2026-08-30 Operational System V4 as the current public visual authority.

Decision:
- `henrico.works` remains the parent/public brand;
- `h.` is the approved reduced signature;
- Pearl Shadow is the light-first public expression;
- core public type is Inter, with mono reserved for technical metadata;
- Sand `#C9B89F` is the restrained signal;
- the public ecosystem ledger is always open and ordered `HenricoOPS → Portfolio → MotoristaOPS → CondoLogOPS → PersonalTrainerOPS`;
- HenricoOPS is shown first because it is the structural ecosystem/base that sustains the other layers, while remaining explicitly non-commercial infrastructure;
- every ecosystem/project row explains `O que é`, `Por que existe`, `Para quem` and `Estado atual` without requiring expansion;
- Portfolio is proof, not a privileged standalone showcase;
- MotoristaOPS is the operating product/service; CondoLogOPS and PersonalTrainerOPS remain in development;
- only Portfolio and MotoristaOPS have public outbound destinations;
- mobile/tablet are deliberately recomposed states, not desktop compression.

Why:
The accepted light editorial proof and subsequent human review superseded the older dark/yellow/Syne direction. The ecosystem must explain itself immediately instead of hiding meaning behind accordions.

### 2026-08-30 — Operational System V4
Status: SUPERSEDED for current public expression

Retained only as historical provenance. Its product/evidence integrity rules remain useful where they do not conflict with the 2026-09-04 authority.

### Product family
Status: ACTIVE

The active product family is MotoristaOPS, CondoLogOPS and PersonalTrainerOPS. HenricoOPS is infrastructure/control plane and appears first in the public ecosystem explanation because it is the structural base. Portfolio is proof. LavaPro is outside the active catalog.

### Evidence policy
Status: ACTIVE

Public product/case claims and visualizations must use real/canonical evidence. No fabricated metrics, functionality, users or ROI.

### Release quality
Status: ACTIVE

Build validity is necessary but insufficient. Public visual revisions require rendered responsive Visual QA and the current project/HenricoOPS gates.

## Recording rule
Future material decisions record date/status, decision, why, trade-off when material, affected surfaces and supersession relationship.
