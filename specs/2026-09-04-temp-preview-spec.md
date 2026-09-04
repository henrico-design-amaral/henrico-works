# Spec — henrico.works /temp preview

Date: 2026-09-04
Status: active

## Goal
Create a temporary public review route at `/temp` that materializes the approved light editorial proof for henrico.works without replacing the current root homepage.

## Constraints
- preserve `/` and `/squadboard` unchanged;
- use approved `h.` + `henrico.works` identity;
- light editorial composition inspired by the approved reference image;
- content must remain factual and evidence-led;
- no dead-end CTA;
- Portfolio and MotoristaOPS are the only external destinations;
- CondoLogOPS and PersonalTrainerOPS expand in place;
- motion is subtle, purposeful, accessible and disabled/reduced under `prefers-reduced-motion`;
- WCAG 2.2 AA target;
- no page-level horizontal overflow from 320px;
- temporary route must carry `noindex,nofollow` until promoted.

## Structure
Header → Hero → Atuação → Trabalho/Evidência → Produtos → Como trabalhamos → Contato → Footer.

## Visual direction
Warm paper field, ink typography, sand accent, thin dividers, generous whitespace, restrained hierarchy, no glow, no parallax, no generic SaaS card wall.

## Acceptance
- Astro check/build pass;
- responsive Visual QA at desktop/tablet/mobile;
- keyboard/focus/disclosure verified;
- `/temp` renders independently from `/`;
- no production homepage replacement as part of this change.
