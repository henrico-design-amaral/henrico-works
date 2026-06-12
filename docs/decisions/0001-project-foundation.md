# ADR 0001 — Project Foundation: henrico-works

**Data:** 2026-06-12
**Status:** aceita
**Autor:** Henrico Amaral

---

## Contexto

O ecossistema de Henrico Amaral precisava de uma camada pública consolidada sob um domínio próprio (`henrico.works`).

Antes desta decisão:
- O Portfolio existia como projeto separado (`01_ACTIVE/Portfolio`)
- Não havia um projeto unificado cobrindo landing, lab, systems, products e notes
- A landing era gerenciada por um builder visual (Hostinger/Kodee) sem versionamento

---

## Decisão

Criar `henrico-works` como a **camada pública principal do ecossistema**, com as seguintes delimitações:

### Separação de responsabilidades

| Camada | Projeto | Função |
|---|---|---|
| Governança | HenricoOPS | Memória, registry, auditoria, scoring, governança de agentes |
| Público | henrico-works | Marca, landing, portfolio, lab, systems, products, notes |
| Legado ativo | Portfolio | Portfólio existente — continuidade própria até eventual migração |
| Metodológico | Agent OS | Workflows de agentes — não é projeto público |
| Produto | CondoLogPro | Produto ativo — poderá ser exposto via henrico.works no futuro |

### Relação HenricoOPS ↔ henrico.works

```
HenricoOPS governa → henrico.works publica
```

HenricoOPS **não é substituído** por henrico.works.
HenricoOPS continua como base operacional local-first.
henrico.works depende de aprovação do HenricoOPS para qualquer deploy.

### Regra de deploy

Nada vai para produção em `henrico.works` sem:
1. Validação local (Verify-HenricoWorksFoundation.ps1)
2. Commit via protocolo hcommit
3. Push confirmado para GitHub
4. Deploy verificável na Hostinger
5. Evidência registrada no HenricoOPS

---

## Alternativas Consideradas

### Alternativa 1: Expandir o Portfolio existente para cobrir todo henrico.works
**Rejeitada:** Portfolio tem escopo, stack e governança próprios. Expandir criaria acoplamento e confusão de responsabilidades.

### Alternativa 2: Substituir HenricoOPS por henrico.works como camada de governança
**Rejeitada:** HenricoOPS é local-first e governa agentes. henrico.works é público. São camadas complementares, não substitutas.

### Alternativa 3: Usar a landing Hostinger/Kodee como versão definitiva
**Rejeitada:** Sem versionamento Git, sem auditabilidade, sem rollback controlado. Aceitável apenas como versão temporária (v0.1).

---

## Consequências

**Positivas:**
- Separação clara entre governança interna e publicação externa
- henrico.works pode evoluir sem impactar HenricoOPS
- Portfolio legado preservado sem migração forçada
- Fundação documental sólida antes de qualquer implementação visual

**Negativas / Limitações:**
- Dois projetos separados para gerenciar (Portfolio e henrico-works) até eventual migração
- Remoto GitHub de henrico-works precisa ser criado manualmente
- Landing temporária continuará no ar até v0.2

---

## Referências

- `README.md` — Declaração de função e relações
- `PROJECT_CONTROL.md` — Estado atual e governança
- `docs/roadmap.md` — Plano de versões
- HenricoOPS `data/projects.json` — Registry de projetos
