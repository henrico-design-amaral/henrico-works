# Homepage Design Contract — 2026-08-28

Status: ACTIVE FOR CURRENT REDESIGN
Scope: `src/pages/index.astro` + homepage visual layer
Visual class: V3 public surface

## Why this contract exists

The previous homepage iterations passed technical validation but diverged from the project's own visual and writing authority. The main failures were oversized hierarchy, repeated card/panel choreography, promotional yellow/gold emphasis, unrelated product accent colors and headings written in first person despite the brand rule against `Eu ...` titles.

This redesign treats those failures as blocking defects, not polish items.

## Authority

1. `docs/brand.md`
2. `docs/decisions/0002-pearl-shadow-visual-system.md`
3. `DESIGN.md`
4. Portfolio visual language and real case evidence
5. HenricoOPS `LANDING_PAGE_EXCELLENCE_GATE` and `VISUAL_ARCHITECTURE_GATE`

External references never outrank project authority.

## Reference Pack

### R1 — Henrico Portfolio

Source: `henrico-design-amaral/portfolio`

Principles extracted:
- Syne + Inter + JetBrains Mono role separation;
- warm Pearl / coffee tonal field;
- strong editorial section headers;
- concrete evidence and cases close to claims;
- professional copy focused on complex systems rather than personal promotion.

Application:
- same typographic family roles;
- restrained warm palette;
- case strip using Petrobras, Ambev and Bayer as real evidence.

Do not copy:
- portfolio-specific case compositions;
- motion details that only make sense inside case studies;
- professional-repositioning content that would turn henrico.works into a duplicated portfolio.

### R2 — Sanity DESIGN.md analysis

Source: VoltAgent `awesome-design-md/design-md/sanity/DESIGN.md`

Principles extracted:
- disciplined technical metadata;
- tight display hierarchy paired with readable body text;
- restrained dark surfaces and structural rules;
- large sections separated by rhythm, not excessive decoration.

Application:
- factual right-column hero index;
- monospace section markers/status;
- thin-rule grouping and ledger structures.

Do not copy:
- neon colors;
- Sanity brand typography;
- developer-tool visual identity.

### R3 — Runway DESIGN.md analysis

Source: VoltAgent `awesome-design-md/design-md/runwayml/DESIGN.md`

Principles extracted:
- interface should recede behind content;
- zero-shadow / low-decoration depth system;
- editorial rhythm and asymmetry;
- typography controlled by scale and spacing rather than component chrome.

Application:
- remove decorative dashboard cards;
- no box shadows;
- use tonal section changes, text and rules to create depth.

Do not copy:
- cinematic-media dependence;
- film/AI-creative branding;
- photographic treatment without authentic project assets.

### R4 — Vercel DESIGN.md analysis

Source: VoltAgent `awesome-design-md/design-md/vercel/DESIGN.md`

Principles extracted:
- explicit spacing scale;
- concise type hierarchy;
- disciplined small controls;
- predictable responsive collapse.

Application:
- reduced number of type levels;
- 44px minimum action height;
- controlled section padding;
- purposeful mobile recomposition.

Do not copy:
- monochrome Vercel identity;
- gradient brand motifs;
- pill-heavy controls.

### R5 — Taste Skill redesign guidance

Source: `leonxlnx/taste-skill`

Principles extracted:
- audit the existing design before styling;
- attack generic layout and card repetition;
- fix hierarchy/palette/layout before micro-polish;
- prefer asymmetry and real content;
- use motion only when it adds meaning.

Application:
- replaced product card mosaic with ledger rows;
- replaced visual “ecosystem dashboard” with a factual index;
- removed per-product rainbow accents.

Do not copy:
- any prescriptive aesthetic that conflicts with Pearl Shadow.

## Information Architecture

### Primary visitor question

“What does Henrico build/do, how is the work structured, and where is the evidence?”

### Section sequence

1. **Position** — structural thesis + concise explanation + direct navigation.
2. **Evidence summary** — 15+ years / 3 products / 1 operational core.
3. **Positioning statement** — why design and operation are inseparable.
4. **Products** — three operational problems, no generic cards.
5. **System** — HenricoOPS as supporting infrastructure.
6. **Professional proof** — Portfolio + real cases.
7. **Architecture** — simple table to clarify roles only after value is understood.
8. **Contact** — direct professional channel.

## Page Design Contract

### Visual world

Pearl Shadow only. One parent identity across all product sections.

### Typography

- Syne: display/section/product statements.
- Inter: body/navigation.
- JetBrains Mono: metadata/status/indexes.

### Composition

- max content width: 1344px;
- hero split: dominant thesis + factual index;
- product presentation: ledger rows, not cards;
- architecture presentation: table/records;
- proof: linked case strip;
- no decorative dashboard panels;
- no equal three-column card grid for primary content;
- no shadows.

### Color

Only Pearl Shadow canonical warm neutrals and Sand/Mocha support.

Explicitly blocked in visible active identity:
- gold/yellow;
- blue/cyan;
- green;
- purple;
- orange/copper/amber.

### Copy

- no `Eu ...` headings;
- no invented metrics;
- no AI filler;
- evidence near claim;
- products described through operations and consequences.

### Motion

- short reveal only (14px default);
- subtle hover feedback;
- reduced-motion supported;
- no continuous motion or parallax.

## Responsive Composition Spec

### Desktop ≥ 981px

- split hero;
- evidence in 3-column row;
- product ledger in number/body/metadata columns;
- split system/proof/architecture/contact layouts.

### Tablet 761–980px

- major split layouts collapse to one column;
- positioning preserves marker + content two-column rhythm;
- product row keeps number + body with metadata under body;
- cases stack.

### Mobile ≤ 760px

- one-column hero and content;
- evidence becomes vertical records;
- product status becomes horizontal top-line metadata;
- architecture table becomes individual labeled records;
- navigation becomes a full-width list below the header;
- headline scale caps below desktop display range;
- no horizontal overflow.

## Acceptance checklist

- [ ] Astro check passes.
- [ ] Astro build passes.
- [ ] No prohibited active colors in the homepage visual layer.
- [ ] No `Eu ...` headings.
- [ ] Desktop visual QA completed.
- [ ] Mobile visual QA completed.
- [ ] Anti-generic review completed.
- [ ] Public URL verified after merge/deploy.
- [ ] Remaining limitations documented.

The page is not accepted on build success alone.
