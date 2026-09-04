# henrico.works — Durable Decisions

Status: ACTIVE
Version: 1.5
Date: 2026-09-04

## Current decisions

### 2026-09-04 — First-fold hero + root-motion parity
Status: ACTIVE
Supersedes: previous fixed 16:9-height assumption when it conflicts with the initial viewport fold.

Decision:
- Header + Hero own the complete first visible viewport;
- desktop/tablet Hero height is `100svh - 76px` (with `100vh` fallback);
- mobile Hero height is `100svh - 66px` (with `100vh` fallback);
- no part of the next `Atuação` section is visible in the initial fold;
- the continuous hero field remains full-bleed while live content remains inside the 1440px canvas;
- the 1440px desktop canvas keeps zero internal lateral gutter;
- the hero keeps the continuous Pearl-to-identity composition and may crop responsively to satisfy the first-fold rule;
- motion behavior is aligned with the root page: header receives a more defined scrolled state after ~12px, nav/link hover stays restrained, hero response is subtle and content reveals remain purposeful;
- mobile navigation closes after destination selection;
- `prefers-reduced-motion` continues to expose all content immediately and disable non-essential motion.

Why:
The hero is the opening experience, not merely a large image. The user explicitly established that Header + Hero must form the first fold without exception and asked that the temporary page inherit the interaction character already present on the root experience.

Affected surfaces:
`src/styles/temp-preview.css`, `public/scripts/temp-motion.js`, scoped `/temp` spec.

### 2026-09-04 — Continuous hero + 1440 content canvas
Status: ACTIVE
Supersedes: previous `/temp` fixed ~1440×435 hero-strip geometry and desktop inset/gutter rules.

Decision:
- the public content canvas remains capped at **1440px**;
- the canonical desktop 1440 canvas has **no internal lateral padding/gutter**;
- on monitors wider than 1440px the content canvas remains centered and only environmental/background composition occupies the extra lateral area;
- the hero is a complete continuous full-bleed field, not a short strip;
- canonical `/temp` hero asset is `public/media/henrico-works-hero-v2.svg`, a 1920×1080 vector composition;
- live headline/support stay in HTML and remain locked to the 1440 canvas;
- hero background may bleed beyond 1440, maintaining the same visual environment without a hard color seam;
- tablet/mobile receive deliberate safe-area padding and their own hero crop/contrast state;
- public typography is scaled up for stronger visibility;
- the standard motion runtime is active: load reveal, one-time scroll reveal, restrained hover/focus motion and tiny fine-pointer hero response;
- `prefers-reduced-motion` disables non-essential motion and exposes content immediately.

Why:
The short hero strip and desktop inner gutters made the page read as a compressed microsite and broke the intended continuous monitor-wide composition. The user explicitly approved a full hero environment while keeping visible content bounded to 1440px.

Affected surfaces:
`public/media/henrico-works-hero-v2.svg`, `src/styles/temp-preview.css`, `public/scripts/temp-motion.js`, `src/pages/temp/index.astro`, `docs/brand.md`, `DESIGN.md`, scoped `/temp` spec.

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
