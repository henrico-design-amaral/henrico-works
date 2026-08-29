# Homepage Composition Reframe — 2026-08-29

Status: ACTIVE FOR REBUILD
Scope: henrico.works homepage
Authority: `docs/brand.md` + `DESIGN.md` + canonical product authorities

## Trigger

Rendered review of the previous homepage showed a structural failure: the page was visually coherent in color but compositionally repetitive, text-led and insufficiently demonstrative.

The rejected pattern was:

`large heading + small paragraph + horizontal rules + another large heading + small paragraph`

Repeated across most sections, this produced an editorial dossier rather than a high-quality public ecosystem landing page.

## Orchestrator route

`operator intent -> HenricoOPS Orchestrator -> canonical product truth -> Reference Resolver -> composition spec -> browser prototype -> rendered Visual QA -> implementation -> CI -> release`

No production implementation should outrun the browser composition decision.

## Product truth correction

PersonalTrainerOPS authority is `henrico-design-amaral/personalops:PRODUCT.md`.

Correct model:

- SaaS for personal trainers/professors;
- professor workspace;
- student management;
- training library and prescription;
- assisted training execution;
- frequency, adherence, progress, feedback and history;
- financial operation of the professor workspace;
- authenticated student portal;
- platform admin for professionals/global library/aggregated operations.

Rejected as false:

- life manager;
- personal productivity;
- habits/energy/focus/review system;
- generic personal routine planner.

## New IA

The homepage is reduced to five public chapters:

1. **Base** — proposition + compact ecosystem architecture in the first viewport.
2. **Products** — three distinct product chapters, each with a truthful operating visualization.
3. **HenricoOPS** — control-plane visualization showing orchestration and gates.
4. **Professional proof** — Portfolio cases as evidence, not product catalog.
5. **Contact** — compact close.

A standalone “architecture” chapter is removed if the relationship is already legible in the hero and HenricoOPS chapter.

## Composition contract

### Hero

Must answer in one viewport:

- what henrico.works is;
- which products belong to it;
- where HenricoOPS sits;
- where professional proof sits.

Use one strong proposition and one structural visualization. Avoid a second essay beside the hero.

### Product chapter — MotoristaOPS

Composition bias: **operational route + data surface**.

Allowed visual evidence:

- base/retirada/destino/fechamento flow;
- agenda;
- route/context;
- operational dashboard roles;
- revenue/cost closing.

### Product chapter — CondoLogOPS

Composition bias: **traceable event sequence**.

Allowed visual evidence:

`receber -> identificar -> associar -> notificar -> retirar -> evidência`

The chapter should read horizontally/sequentially rather than reuse MotoristaOPS layout.

### Product chapter — PersonalTrainerOPS

Composition bias: **trainer workspace + student operation**.

Allowed visual evidence:

- student roster;
- training prescription;
- execution details;
- frequency/progress/feedback;
- professor financial operation;
- student portal.

The chapter must visibly communicate that the product serves personal trainers and their students.

### HenricoOPS

Composition bias: **control plane**.

Show:

`intent/context -> orchestrator -> specialists/capabilities -> validation -> evidence/release`

QA/gates belong as a lower validation rail, not another paragraph block.

### Professional proof

Composition bias: **evidence index**.

Cases:

- Petrobras — critical environmental monitoring;
- Ambev — logistics/scale;
- Bayer — internal process/technology licensing.

Do not reuse the product chapter composition.

## Visual references translated into principles

### Stripe

Use product/system evidence, calm density, clear hierarchy and visual demonstration instead of claims-only sections.

### Microsoft

Use strong parent-platform organization: multiple products can coexist without becoming a flat card collection.

### Confluence / Atlassian

Use scan-friendly IA and interface/system demonstration, but do not inherit Atlassian visual identity.

### getdesign.md

Convert design decisions into an explicit contract so agents do not improvise hierarchy and composition independently.

### ThemeForest

Use as anti-template benchmark. Learn section variety and commercial pacing; reject interchangeable visual kits and generic marketplace styling.

## Browser-first prototype acceptance

Before production implementation, a prototype must be rendered at minimum in:

- 1440px desktop;
- 1024px/tablet;
- 390px/mobile.

The prototype is rejected if:

- more than two consecutive major sections share the same layout grammar;
- any product visualization contains invented functionality;
- the first viewport does not establish parent/product/infra/proof relationships;
- the page reads like a long article instead of a product/system landing page;
- body copy does work that should be handled by visual evidence;
- mobile merely stacks desktop without recomposition.

## Release rule

No merge to `main` and no production publication until rendered Visual QA passes. Build success alone is insufficient.
