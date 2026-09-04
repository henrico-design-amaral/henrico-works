# Plan — henrico.works Homepage v1

Status: ACTIVE
Date: 2026-09-04

## Phase 0 — Authority convergence
- update PDR, product, brand, style, design system, design, IA and decisions;
- record ADR 0005;
- freeze homepage spec.

## Phase 1 — Public shell
- implement `h.` brand lockup;
- update favicon;
- create new Brand System v1 CSS namespace;
- preserve squadboard styling/endpoints.

## Phase 2 — Content architecture
- implement hero and brand definition;
- implement products/Ecosystem Explorer;
- implement MotoristaOPS spotlight;
- implement Portfolio proof;
- implement HenricoOPS infrastructure;
- implement capabilities, method, current state and contact.

## Phase 3 — Interaction and accessibility
- native disclosure semantics;
- keyboard/focus states;
- menu behavior;
- reduced-motion support;
- alt text and heading validation.

## Phase 4 — Validation
- CI `astro check` / build;
- inspect changed-file scope;
- responsive Visual QA desktop/tablet/mobile;
- verify links and absence of dead-end CTA;
- verify no regression on `/squadboard`.

## Phase 5 — Converge
- record QA evidence;
- update HANDOFF/TASKS;
- open PR as review boundary;
- do not merge/deploy until accepted.
