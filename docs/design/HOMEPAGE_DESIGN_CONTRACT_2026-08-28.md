# Homepage Design Contract — 2026-08-28

Status: ACTIVE FOR CURRENT REDESIGN
Scope: `src/pages/index.astro` + homepage visual layer
Visual class: V3 public surface

## Why this contract exists

`henrico.works` is the public base of the ecosystem. Its visual quality therefore cannot trail the products it introduces. MotoristaOPS, CondoLogOPS, PersonalTrainerOPS and the professional Portfolio may each have their own personality, but the parent surface must demonstrate the highest level of structural clarity, restraint, craft and finish in the ecosystem.

The previous homepage iterations passed technical validation but diverged from the project's own visual and writing authority. The main failures were oversized hierarchy, microscopic metadata, repeated card/panel choreography, promotional accents, unrelated product colors and first-person headings.

This redesign treats those failures as blocking defects, not polish items.

## Authority

1. `docs/brand.md`
2. `docs/decisions/0002-pearl-shadow-visual-system.md`
3. `DESIGN.md`
4. HenricoOPS Orchestrator + project routing profile
5. HenricoOPS `LANDING_PAGE_EXCELLENCE_GATE` + `henrico-ui-anti-slop`
6. Portfolio real evidence and ecosystem architecture
7. External references as principle sources only

External references never outrank project authority.

## Foundation standard

The homepage must read as a stable operating base, not as another child product, a second portfolio, a startup template or an AI showcase.

Required qualities:
- calm confidence instead of visual shouting;
- medium-range type hierarchy with no billboard headlines or microscopic labels;
- strong alignment, rhythm and spacing before decoration;
- few visual devices, repeated consistently;
- real information used as structure rather than ornamental cards;
- subtle interaction craft with visible focus and reduced-motion support;
- desktop, tablet and mobile treated as designed states;
- visual quality must be at least as disciplined as any child product.

## Reference Pack

### R1 — Henrico Portfolio
Principles: warm editorial atmosphere, real evidence close to claims, serious professional tone, deliberate section rhythm.
Application: use proof and cases as evidence, not as decorative thumbnails.
Do not copy: case-study compositions or portfolio-specific positioning.

### R2 — getdesign.md / DESIGN.md model
Principles: design decisions should be explicit, reusable and machine-readable enough to prevent agents from drifting into generic layouts.
Application: maintain this contract + root DESIGN.md as execution constraints.
Do not copy: third-party visual identity.

### R3 — Stripe
Principles: high information density without visual confusion; clear hierarchy between proposition, product capabilities and proof; polished micro-interactions; strong compositional confidence.
Application: make the first screen immediately legible, keep secondary information structured, and use interaction polish only where it improves orientation.
Do not copy: Stripe gradients, illustration language, branded color system or product-specific motifs.

### R4 — Microsoft
Principles: structural navigation, predictable information hierarchy, clear relationship between parent platform and multiple product families, strong consistency at large ecosystem scale.
Application: henrico.works acts as the parent system and must organize products without visually competing with them.
Do not copy: Fluent visual identity, Microsoft color system or component styling.

### R5 — Atlassian Confluence
Principles: information architecture is visible, scanning is easy, product/system concepts are explained with disciplined content blocks and navigational continuity.
Application: use ledgers, rows and factual indexes where structure matters.
Do not copy: Atlassian illustration, blue identity or product UI chrome.

### R6 — ThemeForest benchmark scan
Principles extracted by rejection: many templates rely on repeated hero/card/testimonial choreography and visual effects that create instant polish but weak authorship.
Application: use the benchmark as an anti-template control. If a section could be replaced by a generic marketplace template without losing meaning, redesign it.
Do not copy: marketplace template layouts, decorative SaaS grids, fake proof or stock-led direction.

### R7 — Sanity / Runway / Vercel / Taste Skill
Principles: disciplined technical metadata, low-decoration surfaces, editorial pacing, explicit spacing/type scales, anti-generic audit and purposeful responsive collapse.
Application: restrained tonal fields, thin rules, controlled type, no shadow-heavy component chrome.
Do not copy: their brands, palettes or proprietary motifs.

## Information Architecture

Primary visitor question: “What is this base, what is being built, how is it structured, and where is the evidence?”

Sequence:
1. Position / base definition.
2. Evidence summary.
3. Structural point of view.
4. Products.
5. HenricoOPS as operational infrastructure.
6. Professional proof.
7. Ecosystem architecture.
8. Contact.

## Page Design Contract

### Visual world
Pearl Shadow only. One parent identity across all sections.

### Typography
- IBM Plex Sans: primary, display, body and UI.
- IBM Plex Mono: metadata/index/status only.
- No third decorative family.
- Hero desktop: 56–72px.
- Section headings desktop: 38–58px.
- Product titles: 28–38px.
- Body: 16–18px.
- Functional labels and informative metadata: 12–14px.
- Informative text below 12px is blocking.

### Composition
- max content width: 1344px;
- hero: dominant thesis + factual architecture index;
- product presentation: ledger rows, not cards;
- architecture: table/records;
- proof: linked case strip;
- no decorative dashboard panels;
- no equal three-column primary card grid;
- no shadows as hierarchy substitute;
- no empty sections used only to create dramatic scroll length.

### Color
Only Pearl Shadow canonical warm neutrals and restrained Sand/Mocha support.
Blocked as active identity: visible gold/yellow, blue/cyan, green, purple, orange/copper/amber.

### Copy
- no `Eu ...` headings;
- no invented metrics;
- no AI filler;
- no repeated thesis across heading/body/card;
- products described through operations and consequences;
- base role should be explicit before internal architecture terminology.

### Motion and interaction
- short reveal only;
- hover/focus/active states intentional;
- no `transition: all`;
- reduced-motion supported;
- no continuous motion, parallax or cursor gimmicks.

## Responsive Composition Spec

### Desktop ≥ 981px
- split hero with balanced text/index proportions;
- evidence in 3-column ledger;
- product rows in number/body/metadata columns;
- system/proof/architecture/contact use purposeful split layouts.

### Tablet 761–980px
- primary split layouts collapse to one column;
- product metadata moves below product body;
- content measure remains controlled;
- no tiny desktop labels preserved solely for density.

### Mobile ≤ 760px
- one-column hero and content;
- evidence becomes vertical records;
- product status becomes horizontal metadata;
- architecture becomes stacked records;
- navigation becomes a clear touch-friendly list;
- headline stays in the 42–55px target range where viewport allows;
- no horizontal overflow.

## Acceptance checklist

- [x] Astro check passes for initial typography branch revision.
- [x] Astro build passes for initial typography branch revision.
- [ ] Updated reference-driven refinement CI passes.
- [ ] No prohibited active colors in homepage visual layer.
- [ ] No informative text below 12px.
- [ ] No `Eu ...` headings.
- [ ] Desktop rendered visual QA completed.
- [ ] Mobile rendered visual QA completed.
- [ ] Anti-generic review completed.
- [ ] Public URL verified after merge/deploy.
- [ ] Remaining limitations documented.

The page is not accepted on build success alone. `GOOD_ENOUGH` is not an acceptance state for this surface.