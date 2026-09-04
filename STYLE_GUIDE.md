# henrico.works — Style Guide

Status: ACTIVE
Version: 2.0
Date: 2026-09-04
Authority: `docs/brand.md` + `DESIGN.md` + approved ADRs

## Identity
- reduced mark: `h.`
- wordmark: `henrico.works`
- institutional lockup: `h.` + `henrico.works`
- identity is flat, simple and non-decorative.

## Design principle
**Clareza sem excesso.**

Use visual hierarchy, space, thin dividers and real evidence before decoration.

## Color tokens
```css
--hw-paper: #F6F6F4;
--hw-ink: #0D0D0D;
--hw-graphite: #1C1F22;
--hw-silver: #C8CDD2;
--hw-gold: #B88A2D;
--hw-border: #D9D8D3;
--hw-muted: #666A70;
--hw-white: #FFFFFF;
```

Project accent is local and optional. Never inherit another product's accent.

## Typography
- Display/brand: Manrope
- Body/UI: Inter
- weights: 400, 500, 600, 700

Desktop reference scale:
- display: 64/72
- H1: 48/56
- H2: 32/40
- H3: 24/32
- lead: 20/30
- body: 16/26
- small: 14/20
- label: 12/16

Use responsive `clamp()` where useful; preserve hierarchy on mobile rather than mechanically shrinking desktop values.

## Layout
- max-width: 1280px
- desktop: 12 columns
- gutter: 24px
- tablet: 20px
- mobile: 16px
- spacing: 8 / 16 / 24 / 32 / 48 / 64 / 96 / 128

## Radius
- controls: 8px
- regular surfaces: 12px
- large surfaces: 16px
- pills reserved for status/compact metadata.

## Borders and shadow
- default structural border: 1px
- separation order: space -> contrast -> line -> surface -> shadow
- shadows are exceptional, soft and never the main hierarchy device.

## Buttons
- primary: graphite fill / light text
- secondary: transparent / 1px border
- text action: text + directional arrow
- minimum interactive target: 44px where practicable
- gold is focus/signal, not default button fill.

## Iconography
- outline
- 24px grid
- 2px stroke
- consistent geometry and rounded joins
- no duotone/decorative icon wall.

## Evidence
Prefer real screenshots and real artifacts. Images need a job: proof, explanation or context. No filler.

## Motion
- fast 120ms
- standard 200ms
- slow 320ms
- no parallax or continuous ambient motion
- remove non-essential motion under `prefers-reduced-motion`.

## Content actions
Do not display product `saiba mais`/`ver produto` unless a real destination exists. Current public product/proof destinations: MotoristaOPS and Portfolio.
