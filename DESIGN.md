# DESIGN.md — henrico.works

Status: ACTIVE
Authority: `docs/brand.md` + approved Pearl Shadow ADRs + canonical product authorities
Last review: 2026-08-29

## 1. Design thesis

`henrico.works` is the public base of the ecosystem: the parent surface that connects the three active products, HenricoOPS infrastructure and professional proof.

It must feel authored, sober, mature, precise and visually stronger than any child surface. It is not a startup template, agency portfolio, dashboard skin, AI-tool showcase or a long editorial document disguised as a landing page.

Structural phrase:

> Interfaces são consequência. Estrutura é o produto.

The homepage must make structure visible through composition, product evidence and real operating models — not through paragraphs explaining that structure exists.

## 2. Source precedence and truth gate

No product description may be invented, reconstructed from chat memory or inferred from its name.

Before any homepage copy, diagram or visual representation of a product, use this precedence:

1. current canonical product authority in the product repository;
2. current HenricoOPS project registry and sources-of-truth mapping;
3. current henrico.works ecosystem documentation reconciled against 1 and 2;
4. historical documents only as non-authoritative reference.

Known canonical source for PersonalTrainerOPS:

- `henrico-design-amaral/personalops:PRODUCT.md`

PersonalTrainerOPS is a SaaS for personal trainers/professors to manage students, prescribe and track training, operate their own workspace and provide an authenticated student portal.

Explicitly false and blocked for PersonalTrainerOPS:

- life manager;
- personal productivity system;
- habits manager;
- energy/focus/review dashboard;
- generic personal routine planner.

When a stale statement conflicts with the canonical source, remove the stale statement instead of preserving it as an alternate interpretation.

## 3. Visual atmosphere

Use Pearl Shadow as the primary visual world:

- warm dark fields instead of neutral black/gray;
- Pearl typography as the active reading layer;
- Sand/Mocha as restrained signals, not decorative metallic accents;
- strong composition and real visual evidence instead of card-heavy containment;
- controlled typography, never billboard scale simply to create impact;
- no microscopic metadata used to simulate sophistication;
- no visible blue, green, cyan, purple, orange, amber, copper, honey or gold identity accents.

## 4. Canonical palette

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

Borders use Pearl at 12–32% opacity. Shadows are generally avoided; hierarchy comes from tone, rule, spacing, content and composition.

## 5. Typography

Typography must communicate foundation, structure and continuity before personality.

Canonical families for the current rebuild:

- Primary / display / body / UI: **IBM Plex Sans**.
- Technical labels / metadata / indexes: **IBM Plex Mono**.

Rules:

- Hero: 56–74px desktop; 42–55px mobile.
- Section headings: 38–52px desktop; 32–44px mobile.
- Product titles: 28–38px.
- Supporting statements: 20–26px.
- Body: 16–18px, line-height 1.58–1.72, readable measure 45–65ch.
- Navigation and informative labels: 12–14px.
- No functional or informative text below 12px.
- Display weights normally 500–600.
- Never use `Eu ...` as a headline.

The acceptance target is a visible middle range: no billboard-scale headings and no footnote-scale interface text.

## 6. Composition standard

The homepage must not repeat one spatial formula across sections.

Every major section needs a distinct visual job and composition that follows that job.

Required composition roles:

- **Hero:** proposition + compact ecosystem visualization. It must establish the parent/base relationship in the first viewport.
- **Products:** each product gets a product-specific operating visualization derived from real functionality. Do not render three identical rows/cards.
- **HenricoOPS:** show the control-plane relationship `intent/context -> orchestrator -> capabilities -> validation -> evidence` as a system, not as prose.
- **Professional proof:** cases use an evidence-led treatment different from the product area. Portfolio remains proof, not a fourth product.
- **Contact:** compact close, not another full editorial chapter.

Blocked compositions:

- headline-left / paragraph-right repeated section after section;
- equal repeated SaaS cards for the three products;
- decorative dashboard panels with invented metrics;
- diagrams that misrepresent product scope;
- giant empty vertical bands whose primary effect is scroll length;
- text-only product explanations when a truthful operating visualization can be shown;
- every section using the same background, grid, alignment and density.

## 7. Product visualization contract

A visual product block must represent real capabilities only.

### MotoristaOPS

May visualize:

- public acquisition/service surface;
- agenda and commitments;
- route/context;
- operational dashboard;
- closing, revenue and costs.

### CondoLogOPS

May visualize:

- receiving;
- identification/association;
- notification;
- withdrawal;
- evidence/history;
- separation between marketing and operational product when useful.

### PersonalTrainerOPS

May visualize only the canonical personal-training operation, including:

- professor workspace;
- students;
- exercise/training library;
- training prescription;
- assisted execution, series, repetitions, load, RPE and timer;
- frequency, adherence, progress and history;
- post-workout feedback;
- student profile/evolution;
- financial operation of the professor workspace;
- authenticated student portal.

Do not visualize habits, life planning, productivity, generic focus or energy tracking as PersonalTrainerOPS functionality.

## 8. Interaction and motion

Motion clarifies hierarchy only.

- Reveal distance: 8–16px.
- Duration: 500–750ms with soft ease.
- Hover: type/border state changes and at most subtle 1–2px translation.
- No parallax, perpetual animation, cursor gimmicks or stacked effects.
- `prefers-reduced-motion` removes non-essential motion.
- Keyboard focus is visible using Sand.

## 9. Information hierarchy

Homepage sequence:

1. Base — what henrico.works connects and why it exists.
2. Products — three real operational products with truthful product-specific visualizations.
3. HenricoOPS — operational infrastructure behind consistency and delivery.
4. Proof — professional evidence in Portfolio/cases.
5. Contact — direct professional path.

Architecture should be understood visually before it is explained textually. Avoid a separate architecture section when the same relationship is already clear from the hero and HenricoOPS block.

## 10. Copy rules

Copy is direct, technical-editorial and evidence-led.

Do:

- use short, concrete statements;
- explain real operation and consequence;
- prefer nouns/verbs over adjectives;
- use canonical project vocabulary;
- place proof near claims.

Do not:

- use generic AI/agency copy;
- say “revolucionário”, “transformador”, “disruptivo” or equivalent filler;
- over-explain obvious points;
- repeat the same idea in heading, paragraph and visual;
- use decorative microcopy solely to fill space;
- reconstruct product scope from memory when authority is available.

## 11. Responsive composition

Mobile is a designed state, not compressed desktop.

- Hero becomes single-column; ecosystem visualization follows proposition.
- Product visualizations recompose independently based on their information model.
- HenricoOPS flow stacks while preserving sequence.
- Case rows become readable records, not squeezed tables.
- Navigation becomes touch-friendly.
- No horizontal overflow.
- The middle-range typography hierarchy remains intact.

## 12. Reference principles

References inform principles, never literal copying.

- **getdesign.md / DESIGN.md collection:** explicit visual contracts and reusable design intelligence.
- **Stripe:** product is demonstrated through interface/system evidence; strong density with calm hierarchy.
- **Microsoft:** parent-platform clarity across multiple product families.
- **Confluence / Atlassian:** scan-friendly information architecture and clear product communication.
- **ThemeForest:** anti-template benchmark; learn commercial section variety but reject interchangeable marketplace styling.
- **Henrico Portfolio:** warm editorial atmosphere and real proof, without duplicating the Portfolio itself.
- **Sanity / Runway / Vercel / Taste:** secondary principles for restraint, typography, spacing and anti-generic review.

External references never override product truth or Pearl Shadow authority.

## 13. Acceptance

A public revision is blocked when it:

- violates Pearl Shadow color authority;
- contains product claims that are not supported by canonical product sources;
- repeats the same composition through most major sections;
- uses generic card choreography;
- treats henrico.works as a fourth product instead of the parent/base;
- treats HenricoOPS as a commercial product;
- uses hero/headline scale above the controlled range without documented exception;
- uses functional or informative text below 12px;
- has no real evidence;
- lacks product-specific visual proof;
- lacks responsive treatment;
- builds successfully but has not received rendered desktop/mobile Visual QA.

Code validity is necessary, not sufficient. `GOOD_ENOUGH` is not an acceptance state for this surface.
