# henrico.works — Design System

Status: ACTIVE
Version: 2.0
Date: 2026-09-04
Authority: `STYLE_GUIDE.md` + `DESIGN.md` + `A11Y.md`

## Purpose
Turn the approved `h.` editorial brand system into repeatable implementation rules without flattening the page into generic cards.

## Foundations
- tokens: color, type, spacing, radius, border, motion;
- container/grid: 1280px / 12-column desktop system;
- responsive transformations at desktop/tablet/mobile;
- WCAG 2.2 AA baseline;
- factual evidence policy.

## Component inventory
### Brand
- `BrandMark` — `h.`
- `Wordmark` — `henrico.works`
- `BrandLockup` — mark + wordmark

### Navigation
- `SiteHeader`
- `AnchorNav`
- `MobileMenu`
- `SiteFooter`

### Editorial primitives
- `SectionEyebrow`
- `SectionHeader`
- `Rule`
- `Status`
- `TextAction`
- `PrimaryAction`
- `SecondaryAction`

### Homepage modules
- `Hero`
- `BrandDefinition`
- `EcosystemExplorer`
- `ProductDetail`
- `MotoristaSpotlight`
- `PortfolioProof`
- `InfrastructureLayer`
- `CapabilitiesGrid`
- `MethodFlow`
- `CurrentState`
- `ContactBand`

## Ecosystem Explorer contract
The explorer explains products in place instead of generating dead-end pages.

Each product detail must contain:
- what it is;
- who/what operation it serves;
- problem it organizes;
- current state;
- real public action only when a destination exists.

In v1:
- MotoristaOPS may link out;
- CondoLogOPS has no product CTA;
- PersonalTrainerOPS has no product CTA.

## Child-brand handling
- MotoristaOPS may use a restrained local accent sample inside its own module.
- Unapproved child accents remain neutral.
- Parent tokens control layout, typography and shell.

## State handling
Interactive components define normal, hover, active, focus-visible and disabled states explicitly. No implicit inherited accent state.

## Responsive policy
- desktop: multi-column editorial composition;
- tablet: 2-column recomposition where useful;
- mobile: one column, full-width actions, no text/media overlap;
- 320px+ without horizontal overflow;
- 200% zoom must remain operable.

## Accessibility
- semantic landmarks;
- heading order;
- skip link;
- keyboard-operable disclosure/navigation;
- visible focus using controlled gold signal;
- meaningful alt text;
- no information only by color;
- reduced motion.

## Change control
Material token/component/composition changes require a scoped spec/decision and rendered QA. Child-product brand changes are governed by each child product's local contracts.
