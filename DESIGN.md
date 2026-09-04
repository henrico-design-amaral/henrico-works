# DESIGN.md — henrico.works

Status: ACTIVE
Version: 3.0
Authority: `docs/brand.md` + PDR v3
Last review: 2026-09-04

## 1. Design thesis
`henrico.works` is a compact technical-editorial public system for Henrico Amaral's identity, capabilities, work evidence and products.

Narrative principle:
> sistema, trabalho e prova

Visual direction:
> editorial · técnico · quente · preciso · silencioso · humano

## 2. Identity
- semantic brand: `henrico.works`;
- reduced signature: `h.` / H-dot;
- no decorative redraw;
- no gradients, glow, 3D, bevel, shadow or container motif.

## 3. Pearl Shadow palette
- Root `#17120E`
- Surface `#211A14`
- Surface Raised `#2A211A`
- Pearl `#F2EFE9`
- Pearl Muted `#CFC7BC`
- Sand `#C9B89F`
- Sand Hover `#D7C8B3`
- Border `#3A3028`
- Mocha `#806C5B`

## 4. Typography
- Inter: display, headings, body and UI.
- technical mono stack: metadata only.
- no serif in V1.

Reference scale:
- display: clamp(64px, 8vw, 88px);
- H1: 48–64px;
- H2: 32–40px;
- H3: 22–28px;
- body lead: 18px;
- body secondary: 16px;
- metadata: 12–13px.

## 5. Layout
- max width: 1344px;
- reading width: ~65ch;
- 8px base spacing;
- desktop margins: 64–80px;
- tablet: ~40px;
- mobile: 20–24px;
- radii: 4 / 8 / 12px;
- borders: 1px;
- little/no shadow;
- no text/media overlap;
- no generic card wall.

## 6. Homepage hierarchy
Six content blocks only:
1. Hero
2. Atuação
3. Trabalho / evidência
4. Produtos / Progressive Project Layer
5. Como trabalhamos / sistema público
6. Contato

Header/footer are shell.

HenricoOPS is intentionally absent as a public homepage section. Its internal capability may inform the public description of process, but internal governance vocabulary does not become public taxonomy.

## 7. Atuação
Use four areas, not a long service catalog:
- Product Design
- UX / Service Design
- Design Systems
- IA aplicada a produto e operação

Do not use decorative icon cards.

## 8. Work / evidence
Show professional seniority through context, problem, role, decision and result. Use selected real case evidence. The full Portfolio remains the dedicated destination.

## 9. Progressive Project Layer
Native accessible disclosure.

Closed state communicates:
- product name;
- short category;
- real state;
- external arrow only when a real public destination exists.

Expanded state communicates:
- what it is;
- problem/context;
- who it exists for;
- what is being built;
- current state;
- real asset only when approved.

No dead-end CTA.

## 10. Public product taxonomy
- MotoristaOPS — operating; external destination.
- CondoLogOPS — in development; disclosure only.
- PersonalTrainerOPS — in development; disclosure only.
- Portfolio — proof, not OPS.
- HenricoOPS — internal infrastructure, not public product.
- LavaPro — inactive/outside architecture.

## 11. Motion
- 180–240ms typical;
- ease-out;
- fade, small translate and disclosure only;
- no parallax;
- no scroll hijacking;
- no ambient continuous motion;
- no glow;
- no gratuitous 3D;
- reduced motion mandatory.

## 12. Accessibility
Target WCAG 2.2 AA. Maintain visible focus, semantic landmarks, keyboard operation, meaningful alt text, no information by color alone, 44px interaction targets where practicable and no horizontal overflow from 320px.

## 13. Acceptance
Blocked when a revision:
- invents evidence;
- creates dead-end actions;
- promotes HenricoOPS as a public product;
- reintroduces obsolete product naming;
- breaks Pearl Shadow/Inter authority;
- introduces generic AI/SaaS visual language;
- lacks desktop/tablet/mobile rendered QA.
