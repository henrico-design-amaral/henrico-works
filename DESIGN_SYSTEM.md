# henrico.works — Design System Resolver

Status: ACTIVE
Version: 1.0
Date: 2026-09-01
Authority: `STYLE_GUIDE.md` + `DESIGN.md` + Henrico Visual System quality contracts

## Purpose
Define how the current henrico.works visual language becomes repeatable and implementable without turning HVS into a global aesthetic.

## Sources
- expression/identity: `STYLE_GUIDE.md` and `docs/brand.md`;
- executable page rules: current `DESIGN.md`;
- shared quality mechanics: Henrico Visual System;
- accepted shipped implementation as evidence when it reflects current authority.

## System responsibilities
- semantic color/token roles;
- typography roles and scale;
- spacing/rhythm;
- max-width/grid/container behavior;
- responsive breakpoints/recomposition;
- content/evidence modules;
- navigation/action states;
- motion primitives;
- media behavior;
- accessibility mapping;
- implementation/version mapping.

## Current implementation constraints
Use exact current values and breakpoint rules from `DESIGN.md`. Do not resurrect older palette/type contracts from superseded homepage branches.

## Component policy
Components exist to make repeated structure reliable. Different page chapters may deliberately use different composition grammars; do not flatten the homepage into equal reusable cards for system neatness.

## Evidence components
Product/case/system visualizations must remain factual and tied to canonical sources. A component abstraction cannot justify invented data or UI.

## Responsive policy
Mobile/tablet are designed transformations. No text-media overlap, uncontrolled horizontal overflow or simple desktop compression.

## A11Y
Inherit `A11Y.md` / HenricoOPS WCAG 2.2 AA baseline. Focus, keyboard, reduced motion and semantic structure are system requirements.

## Change control
Material token/component/composition changes require a scoped decision/spec and rendered QA. Current `DESIGN.md` remains the agent-facing resolver.
