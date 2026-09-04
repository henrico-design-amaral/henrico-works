# Brand — henrico.works

Status: ACTIVE
Version: 1.2
Last update: 2026-09-04
Supersedes: Operational System V4 visual direction from 2026-08-30 and prior `/temp` hero geometry

## Identity

**Official name:** `henrico.works`

Always lowercase in running text and metadata.

**Reduced signature:** `h.`

The `h.` mark is the approved compact identifier for favicon, avatar, header mark, thumbnails and reduced signatures. It does not replace the semantic brand name `henrico.works` in SEO, accessibility or formal references.

Approved lockups:
- `h.`
- `henrico.works`
- `h.  henrico.works`

The mark stays flat and literal: no gradients, 3D, outlines, glow, decorative container or alternate symbol construction.

## Role

`henrico.works` is the public parent layer of Henrico Amaral's professional system.

It connects:
- who Henrico is and what he does;
- HenricoOPS as the structural ecosystem/base;
- professional proof;
- products built from real problems;
- the method and infrastructure behind execution.

It is not a generic agency, link directory, duplicated portfolio or AI showcase.

## Public narrative

Primary organizing idea:

> sistema · trabalho · prova

Current hero statement:

> Ideias em operação.

Supporting line:

> Produtos, prova e sistemas digitais construídos na prática.

## Voice

Direct, technical-editorial, factual and human.

Do:
- short concrete statements;
- active verbs;
- real project vocabulary;
- current-state language;
- proof close to claims.

Do not:
- use generic agency filler;
- use startup/AI hype;
- invent metrics, clients, functionality, users, ROI or maturity;
- over-explain with repeated taglines.

## Brand & Experience System v1.0

Direction:

**editorial · technical · warm · precise · quiet · human**

### Core palette

- Root / Ink: `#17120E`
- Surface: `#211A14`
- Surface Raised: `#2A211A`
- Pearl: `#F2EFE9`
- Pearl Soft: `#F8F4EE`
- Pearl Muted: `#CFC7BC`
- Sand: `#C9B89F`
- Border: `#D8D0C5` on light / `#3A3028` on dark
- Mocha: `#806C5B` reserved secondary signal

`Sand` is a warm mineral neutral, not luxury gold. It is restricted to small signals: punctuation, labels, focus, directional cues and restrained emphasis.

No neon, cobalt, electric green, purple-tech, glow or gradient-mesh aesthetic.

## Typography

Primary family: **Inter**
- 400 Regular
- 500 Medium
- 600 Semibold

Technical metadata: native monospace stack / SFMono / Consolas.

No Syne or serif in public v1.0.

The current public scale is intentionally visible: large display typography, strong section hierarchy and body text generally between 15–18px. Metadata stays around 11–12px and is never used for essential long-form reading.

## Iconography

Use iconography sparingly and only when it improves scanning.

Approved public family: **Lucide-style outline**
- ~24–28px working size;
- ~1.65–1.75px stroke;
- round caps/joins;
- monochrome by default;
- no filled tiles or decorative icon containers in Atuação;
- Method may use a restrained circular outline as the sequence frame.

The `h.` mark must remain more memorable than any interface icon.

## Composition

Canonical content canvas:

**`max-width: 1440px`**

Desktop behavior:
- the 1440 canvas itself has no internal lateral padding;
- at a 1440 viewport the structural content may run edge-to-edge inside that canvas;
- on wider monitors the 1440 canvas remains centered;
- the lateral area beyond it belongs to the environmental/background composition, not to an enlarged content grid;
- reading text still uses controlled measure even though the structural canvas is wide.

Responsive safe areas are deliberate exceptions: tablet and mobile receive their own padding so content never touches the physical screen edge.

Thin rules create hierarchy. Shadow is minimal. Radius stays restrained. Structure precedes decoration.

### Continuous hero

The hero is a complete 16:9 visual composition across the monitor, not a short banner image.

Canonical `/temp` asset:

`public/media/henrico-works-hero-v2.svg`

It is a 1920×1080 vector field designed with:
- a continuous warm Pearl paper environment;
- a quiet left region for live copy;
- identity cards toward the right;
- tonal/shadow extension into the outer field;
- no abrupt color seam.

At the 1440 reference viewport the hero resolves to approximately 1440×810. The hero surface may bleed beyond the 1440 content canvas on larger monitors while live content remains locked to 1440.

The core headline/support remain live HTML. The identity cards remain part of the background artwork. Do not reconstruct them as independent HTML cards.

On mobile the same field receives deliberate crop and contrast treatment; mobile is a designed state, not a desktop shrink.

## Public architecture

`henrico.works`

- Atuação
- Ecossistema henrico.works — always visible, in this order:
  - HenricoOPS — structural ecosystem/base; non-commercial
  - Portfolio — proof / real public destination
  - MotoristaOPS — product/service in operation / real public destination
  - CondoLogOPS — product in development
  - PersonalTrainerOPS — product in development
- Como trabalhamos
- Contato

HenricoOPS is intentionally shown first because it sustains the ecosystem. It is not presented as a fourth commercial product.

Every ecosystem row explains, without requiring interaction:
- what it is;
- why it exists;
- who it is for;
- current state.

Portfolio and MotoristaOPS are the only rows with outbound public links. LavaPro remains outside the active catalog.

## Motion

Motion is part of the experience system and supports hierarchy.

Current `/temp` behavior:
- ~180–240ms for interaction states;
- ~720ms for calm load/scroll reveals;
- header/hero reveal on load;
- one-time section reveal with restrained stagger;
- small hover/focus translations in Atuação, ecosystem and Method;
- a tiny pointer-responsive hero background shift on fine-pointer desktop only;
- no scroll hijack, no strong parallax, no ambient loop and no cursor gimmick;
- essential information is visible without interaction;
- `prefers-reduced-motion` disables non-essential motion and shows content immediately.

## Authority

For public expression, resolve in this order:
1. latest explicit human-approved decision;
2. this Brand document;
3. `DECISIONS.md` / accepted ADRs;
4. current `DESIGN.md`;
5. active scoped spec;
6. external references.

External references advise. They never override project authority.
