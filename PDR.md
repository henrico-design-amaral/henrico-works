# henrico.works — Project Definition Report

Status: ACTIVE
Version: 3.0
Date: 2026-09-04
Authority: explicit human-approved decisions -> `PRODUCT.md` -> `docs/brand.md` -> `DESIGN.md` -> active spec

## 1. Identity
- Canonical project: `henrico.works`.
- Repository: `henrico-design-amaral/henrico-works`.
- Role: public professional system and parent brand.
- Reduced signature: `h.` / H-dot.
- Semantic/public name: `henrico.works`.
- Author/operator: Henrico Amaral.

## 2. Product definition
`henrico.works` is Henrico Amaral's public professional system. It connects identity, capabilities, work evidence and products without becoming a generic agency site, link directory or duplicated portfolio.

Narrative model:
- **system** — how work is structured and executed;
- **work** — professional practice and selected evidence;
- **proof** — real public products and cases.

## 3. Public architecture
```text
henrico.works
├── HENRICO AMARAL
│   ├── identity
│   ├── capabilities
│   └── way of working
├── WORK / PROOF
│   └── Portfolio — public destination
└── PRODUCTS
    ├── MotoristaOPS — operating, public destination
    ├── CondoLogOPS — in development, in-page disclosure only
    └── PersonalTrainerOPS — in development, in-page disclosure only
```

HenricoOPS remains internal infrastructure/governance. It is not promoted as a homepage product or public section.

LavaPro remains outside the active architecture.

## 4. Homepage information architecture
The homepage is intentionally compact: six content blocks plus header/footer shell.

1. Hero
2. Atuação
3. Trabalho / evidência
4. Produtos / Progressive Project Layer
5. Como trabalhamos / sistema público
6. Contato

## 5. Link policy
Only real destinations receive navigation actions.

Allowed current external destinations:
- MotoristaOPS -> `https://www.motoristaops.com.br/`
- Portfolio -> `https://portfolio.henrico.works/`

CondoLogOPS and PersonalTrainerOPS expand in place. No dead-end `saiba mais`, `ver mais`, `conheça` or equivalent.

## 6. Brand & Experience System v1.0
Direction: **editorial · técnico · quente · preciso · silencioso · humano**.

### Palette — Pearl Shadow
- Root `#17120E`
- Surface `#211A14`
- Surface Raised `#2A211A`
- Pearl `#F2EFE9`
- Pearl Muted `#CFC7BC`
- Sand `#C9B89F`
- Sand Hover `#D7C8B3`
- Border `#3A3028`
- Mocha `#806C5B`

Sand is a mineral/warm accent, not luxury gold.

### Typography
- Inter: primary public voice.
- UI/system mono stack: technical metadata only.
- No serif in V1.

### Layout
- max width: 1344px;
- reading width: ~65ch;
- spacing: 8px base;
- margins: mobile 20–24px, tablet ~40px, desktop 64–80px;
- radius: 4 / 8 / 12px;
- border: 1px;
- shadows: exceptional, never structural.

### Motion
- 180–240ms typical;
- ease-out;
- fade / small translate / disclosure expansion only;
- no parallax, scroll hijacking, glow, infinite ambient motion or gratuitous 3D;
- `prefers-reduced-motion` required.

## 7. Evidence policy
Use only real, approved material.
Priority:
1. real public/production screenshot;
2. approved project screen;
3. real portfolio case visual;
4. factual HTML representation;
5. neutral text structure.

Never invent metrics, testimonials, users, ROI, maturity, product scope or screenshots.

## 8. Technical scope
- Astro static site;
- preserve `/squadboard` and operational endpoints;
- semantic HTML first;
- minimal client-side JavaScript;
- native disclosure for project layers;
- responsive from 320px upward;
- WCAG 2.2 AA target;
- no deployment implied by implementation work.

## 9. Success criteria
- the visitor understands Henrico, capabilities, proof and products without decoding internal terminology;
- homepage stays compact and editorial;
- no dead-end CTA;
- Portfolio and MotoristaOPS are the only current external proof/product destinations;
- HenricoOPS remains internal infrastructure;
- no outdated product naming is promoted;
- Pearl Shadow and Inter are consistently executed;
- enforceable check/build/CI pass;
- rendered desktop/tablet/mobile Visual QA passes before release;
- another executor can continue from repository contracts without chat history.

## 10. Release boundary
Implementation may proceed autonomously on the feature branch. Merge/deploy require explicit human acceptance after QA.
