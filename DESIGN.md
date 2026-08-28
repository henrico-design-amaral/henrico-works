# DESIGN.md — henrico.works

Status: ACTIVE
Authority: `docs/brand.md` + approved Pearl Shadow ADRs
Last review: 2026-08-28

## 1. Design thesis

`henrico.works` is the public base of the ecosystem: a technical-editorial surface for Henrico Amaral's work, products and operating system.

It must feel authored, sober, mature, stable and structurally clear. It is not a startup template, agency portfolio, dashboard skin, AI-tool showcase or a fourth product competing with the product family.

Structural phrase:

> Interfaces são consequência. Estrutura é o produto.

The page should communicate that design is the visible result of a deeper operating logic: context, rules, decisions, systems, execution and evidence.

## 2. Visual atmosphere

Use Pearl Shadow as the primary visual world:

- warm dark fields instead of neutral black/gray;
- Pearl typography as the active reading layer;
- Sand/Mocha as restrained signals, not decorative metallic accents;
- thin rules and editorial alignment instead of card-heavy containment;
- controlled typography, never oversized simply to create impact;
- no microscopic metadata used to simulate sophistication;
- strong rhythm created by content density and section tone, not gratuitous effects;
- technical micro-labels as secondary structure;
- no visible blue, green, cyan, purple, orange, amber, copper, honey or gold identity accents.

## 3. Canonical palette

```text
Root          #17120E
Deep          #120F0C
Section       #211A14
Band          #2B2118
Warm          #34271C
Pearl 50      #F2EFE9
Pearl 100     #EDE7DE
Pearl Base    #DAD5CD
Pearl Muted   #BFAF98
Pearl Soft    #A89178
Pearl Faint   #7D6F62
Sand          #C9B89F
Mocha         #A88767
```

Borders use Pearl at 12–32% opacity. Shadows are generally avoided; hierarchy comes from tone, rule, spacing and composition.

## 4. Typography

The typography must communicate foundation, structure and continuity before personality.

Canonical families:

- Primary / display / body / UI: **IBM Plex Sans** — stable, rational and readable across hierarchy levels.
- Technical labels / metadata / indexes: **IBM Plex Mono** — reserved for genuinely technical structure.

Do not add a third display family without a documented visual reason. Expressiveness must come from hierarchy, composition, rhythm and content, not from a decorative typeface.

Rules:

- Hero: 56–72px on desktop; mobile 42–55px depending on viewport.
- Section headings: 38–58px desktop; 34–45px mobile.
- Product titles: 28–38px.
- Supporting statements: 20–34px depending on role.
- Body: 16–18px, line-height 1.58–1.72, readable measure 45–65ch.
- Navigation and functional labels: 12–14px.
- Technical metadata: 12px minimum when it carries information; decorative microcopy should be removed rather than shrunk.
- Display weights should normally remain 500–600. Avoid inflated boldness as a substitute for hierarchy.
- Headline tracking may tighten modestly; body tracking stays essentially neutral.
- Never use `Eu ...` as a headline. Titles describe the problem, principle or outcome.

The acceptance target is a visible middle range: no billboard-scale headings and no footnote-scale interface text.

## 5. Layout principles

Desktop content width: max 1344px.

Use asymmetry with purpose, not decoration. Preferred structures:

- editorial split with one dominant text block and one factual index;
- ledgers/tables for structured information;
- horizontal project rows instead of repeated equal cards;
- thin rules as grouping devices;
- alternating warm tonal fields for section boundaries;
- evidence close to the claim it supports.

Because `henrico.works` is the base of the ecosystem, its composition should feel like a stable framework that connects products, proof and infrastructure. It should not mimic the visual personality of any single child product.

Avoid:

- repeated three-card SaaS grids;
- dashboard-like panels used as decoration;
- huge empty sections whose only purpose is scroll length;
- random gradients or glowing effects;
- every section using the same composition;
- fake metrics, fake testimonials or invented proof;
- explanatory taxonomies before the visitor understands why they matter.

## 6. Interaction and motion

Motion should clarify hierarchy only.

- Reveal distance: approximately 8–16px.
- Duration: 500–750ms with a soft ease.
- Hover: type/border state changes and at most a subtle 1–2px translation.
- No parallax, perpetual animation, cursor gimmicks or stacked effects.
- `prefers-reduced-motion` must remove non-essential motion.
- Keyboard focus is visible using Sand.

## 7. Information hierarchy

Homepage sequence:

1. Position — what kind of work this is and the structural thesis.
2. Evidence — professional history/products/core system.
3. Products — three real products and the operation each organizes.
4. System — HenricoOPS as invisible infrastructure, not a commercial product.
5. Proof — real professional cases in Portfolio.
6. Architecture — simple relationship between base, products, infrastructure and proof.
7. Contact — direct professional path.

The visitor should not need to understand internal HenricoOPS terminology before understanding Henrico Amaral's work.

## 8. Product presentation

Official family:

- MotoristaOPS
- CondoLogOPS
- PersonalTrainerOPS

HenricoOPS is infrastructure. Portfolio is proof. LavaPro is outside the active product catalog.

Product components should communicate:

- the real problem;
- the operating thesis;
- current state;
- concrete system layers;
- real link when available.

Do not give each product an unrelated visual accent. The parent `henrico.works` identity remains dominant.

## 9. Copy rules

Copy is direct, technical-editorial and evidence-led.

Do:

- use short, concrete statements;
- explain cost, trade-off, system or consequence;
- prefer nouns/verbs over adjectives;
- use real project vocabulary;
- place proof near claims.

Do not:

- use generic AI/agency copy;
- say “revolucionário”, “transformador”, “disruptivo” or equivalent filler;
- over-explain obvious points;
- repeat the same idea in heading, paragraph and card;
- use decorative microcopy solely to fill space.

## 10. Responsive composition

Mobile is a designed state, not compressed desktop.

- Hero becomes single-column; factual index follows the proposition.
- Evidence becomes a vertical ledger.
- Product rows become linear blocks; status moves to the top line.
- Architecture becomes stacked records with labels hidden when redundant.
- Navigation becomes a clear overlay/list with touch-friendly rows.
- Text measure remains readable and section spacing contracts without losing hierarchy.
- Mobile typography must preserve the same middle-range hierarchy rather than collapsing into either oversized display or tiny labels.

## 11. Reference principles

References inform principles, never literal copying.

- **Henrico Portfolio**: source of warm editorial atmosphere, evidence-led professional language and section rhythm; typography is no longer inherited automatically.
- **Sanity DESIGN.md analysis**: precise technical labels, disciplined typography and structured dark surfaces. Do not copy its cool/neon palette.
- **Runway DESIGN.md analysis**: interface restraint, editorial pacing and no-shadow philosophy. Do not imitate cinematic imagery when no real asset supports it.
- **Vercel DESIGN.md analysis**: explicit spacing/type tokens and precise interaction hierarchy. Do not inherit its black/white identity.
- **Taste Skill redesign guidance**: anti-generic audit, targeted hierarchy fixes and rejection of repeated card templates. Do not treat it as a visual brand.

## 12. Acceptance

A public revision is blocked when it:

- violates Pearl Shadow color authority;
- uses generic card choreography;
- uses an `Eu ...` headline;
- makes internal architecture the first thing a visitor must decode;
- treats henrico.works as a fourth product instead of the public base;
- uses hero/headline scale above the controlled range without documented exception;
- uses functional or informative text below 12px;
- has no real evidence;
- lacks responsive treatment;
- builds successfully but has not received visual QA.

Code validity is necessary, not sufficient.
