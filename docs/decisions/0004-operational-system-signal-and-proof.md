# ADR 0004 — Operational System public surface

Status: APPROVED
Date: 2026-08-30
Scope: `henrico.works` homepage

## Decision

The homepage moves from the V3 Pearl Shadow editorial-only composition to **Operational System V4**: a darker technical-editorial surface in which real project evidence and HenricoOPS screenshots become primary narrative material.

The approved public thesis is:

> Trabalho real. Produtos próprios. Sistema por trás.

The page is not a generic agency site, dashboard skin or AI showcase. It is the public map of three distinct layers:

1. professional proof;
2. products built from real operations;
3. HenricoOPS as infrastructure behind the work.

## Signal color

A single active signal is reintroduced as an explicit human-approved exception to the previous V3 blanket ban on yellow/gold accents:

- `Signal Yellow`: `#FFC83D`

Use is constrained to navigation/wordmark emphasis, primary actions, small evidence markers and focus states. It must not become a gradient, large decorative field or multi-accent system. Warm dark neutrals and Pearl typography remain the dominant visual world.

This ADR supersedes conflicting color restrictions in the 2026-08-28 homepage contract for the homepage only.

## Evidence policy

Only real project material is allowed as product proof. Approved visual sources for V4:

- MotoristaOPS public landing;
- PersonalTrainerOPS real training-execution screen;
- Petrobras, Bayer and Ambev portfolio cases;
- HenricoOPS Control Center and project-state screens;
- CondoLogOPS may use a factual HTML flow until a production screenshot is approved.

Blocked:

- hosting panels;
- repository/file-manager screenshots as public proof;
- invented dashboards;
- synthetic product metrics presented as real;
- fake testimonials;
- invented ROI or adoption numbers.

## Layout policy

- max content width: 1344px;
- no text/media overlap;
- evidence receives a reserved media region;
- desktop grids collapse deliberately on tablet/mobile;
- no free-floating screenshot collage;
- no parallax or perpetual animation;
- no content depends on hover.

## Acceptance

V4 is accepted only when:

- HTML/Astro build passes;
- desktop and mobile have no horizontal overflow;
- keyboard focus is visible;
- reduced-motion is respected;
- assets are real and compressed;
- copy contains no fabricated claims;
- public deployment is verified after merge.
