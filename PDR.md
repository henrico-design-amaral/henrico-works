# henrico.works — Project Definition Report

Status: ACTIVE
Version: 2.0
Date: 2026-09-04
Authority: explicit human-approved decisions -> `PRODUCT.md` -> `docs/brand.md` -> `DESIGN.md` -> active spec

## 1. Identity
- Canonical project: `henrico.works`.
- Repository: `henrico-design-amaral/henrico-works`.
- Role: public parent surface of the Henrico ecosystem.
- Official reduced mark: `h.`.
- Official wordmark: `henrico.works`.
- Author/operator: Henrico Amaral.

## 2. Product definition
`henrico.works` is the ecosystem's public brochure: a simple, factual, living page that shows what is already operating, what is being built, the professional proof behind the work and the operating infrastructure that keeps the ecosystem coherent.

It is intentionally not a generic agency site, duplicated portfolio, startup template, AI showcase or catalog of invented future products.

## 3. Brand architecture
```text
henrico.works
├── PRODUCTS
│   ├── MotoristaOPS — operating, public link allowed
│   ├── CondoLogOPS — in development, no public product CTA yet
│   └── PersonalTrainerOPS — in development, no public product CTA yet
├── PROOF
│   └── Portfolio — separate public surface, link allowed
├── CAPABILITIES
│   ├── Product Design
│   ├── Service Design
│   ├── UX/UI
│   ├── Branding
│   ├── Web / Landing Pages
│   ├── AI / Automation
│   └── Operational Structure
└── INFRASTRUCTURE
    └── HenricoOPS — control plane/infrastructure, not a commercial product
```

LavaPro remains outside the active catalog.

## 4. Primary audience and job
A visitor should understand, without decoding internal vocabulary:
1. what henrico.works is;
2. what is already real and operating;
3. which products are being built;
4. what professional proof exists;
5. what capabilities are applied across the ecosystem;
6. what HenricoOPS does behind the scenes;
7. how to contact Henrico directly.

## 5. Public information architecture
The homepage remains one page until a destination has enough real content to justify its own route.

Sequence:
1. Header
2. Hero / position
3. What henrico.works is
4. Products / Ecosystem Explorer
5. MotoristaOPS in operation
6. Portfolio / proof
7. HenricoOPS / infrastructure
8. Capabilities
9. How we work
10. Now / current state
11. Contact
12. Footer

## 6. Link policy
A visible product action must lead to a real destination.

Allowed current external destinations:
- MotoristaOPS -> `https://www.motoristaops.com.br/`
- Portfolio -> `https://portfolio.henrico.works/`

CondoLogOPS, PersonalTrainerOPS and HenricoOPS must not display `saiba mais`, `ver produto` or equivalent dead-end actions while no approved public destination exists.

## 7. Evidence policy
Priority:
1. real public/production screenshot;
2. approved project screen;
3. real portfolio case visual;
4. factual HTML representation;
5. neutral text/structure.

Never invent metrics, users, ROI, testimonials, maturity, product scope or screenshots.

## 8. Brand system v1
Visual principle: **clareza sem excesso**.

Identity:
- `h.` as reduced mark;
- `henrico.works` as wordmark;
- no decorative reinterpretations.

Core palette:
- Graphite `#1C1F22`
- Paper `#F6F6F4`
- Ink `#0D0D0D`
- Silver `#C8CDD2`
- Gold Signal `#B88A2D`
- Project Accent: only when a child product has an approved local brand contract.

Typography:
- Manrope: public display/brand hierarchy;
- Inter: body, UI, metadata and dense information.

## 9. Technical scope
- Astro 5 static public site;
- preserve `/squadboard` and operational endpoints;
- semantic HTML first;
- minimal client-side JavaScript;
- responsive from 320px upward;
- WCAG 2.2 AA target;
- no deployment implied by implementation work.

## 10. Success criteria
- ecosystem hierarchy understandable before scrolling deeply;
- no dead-end product CTA;
- MotoristaOPS and Portfolio are the only product/proof external destinations in v1;
- HenricoOPS is clearly infrastructure, not a fourth product;
- product states are factual;
- visual language is restrained, editorial and coherent with the approved `h.` system;
- check/build/CI pass;
- rendered responsive Visual QA is completed before release approval;
- another executor can continue from repository contracts without chat history.

## 11. Release boundary
Implementation may proceed on a feature branch and PR. Merge/deploy require explicit acceptance after QA; this document alone does not authorize publication.

## 12. Canonical map
`README.md -> PDR.md -> AGENTS.md -> PRODUCT.md -> docs/brand.md -> STYLE_GUIDE.md -> DESIGN_SYSTEM.md -> DESIGN.md -> A11Y.md -> DECISIONS.md -> HANDOFF.md -> TASKS.md -> REFERENCES.md -> specs/`
