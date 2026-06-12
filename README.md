# henrico-works

**Domínio principal:** henrico.works
**Domínio defensivo:** henricoamaral.com.br
**Função:** Public ecosystem shell — camada pública do ecossistema de Henrico Amaral
**Status atual:** landing v0.2 em desenvolvimento (branch: feature/landing-v0.2-astro-foundation)
**Stack:** Astro + Vanilla CSS
**Data de criação:** 2026-06-12

---

## O que é henrico-works

`henrico-works` é o projeto público principal do ecossistema de Henrico Amaral.
Concentra marca, landing, portfolio, lab, products, systems e conteúdo editorial sob o domínio `henrico.works`.

henrico.works **não é** uma agência. **não é** um portfólio comum. **não é** uma startup exagerada.
É a superfície pública de um sistema de trabalho real.

---

## Relação com HenricoOPS

```
HenricoOPS (governa)
  └── henrico.works (publica)
```

- **HenricoOPS** continua sendo a base operacional, memória, governança, registry e auditoria do ecossistema.
- **henrico-works** é o shell público: o que o mundo vê, lê e acessa.
- Nada vai para produção sem validação, commit, push, deploy verificável e registro no HenricoOPS.

---

## Estrutura de conteúdo

| Seção | Função |
|---|---|
| `content/landing/` | Versões da landing principal |
| `content/portfolio/` | Cases e trabalhos publicados |
| `content/lab/` | Experimentos, explorações e testes públicos |
| `content/systems/` | Documentação de sistemas e metodologias |
| `content/products/` | Produtos digitais (ex: CondoLogPro, futuros) |
| `content/notes/` | Notas editoriais, reflexões, textos curtos |

---

## Infraestrutura

- **Hospedagem:** Hostinger
- **Stack:** Astro + Vanilla CSS (v0.2+)
- **Deploy desejado:** deploy via Git para Hostinger (a configurar)
- **Build:** `npm run build` → gera `dist/`
- **Dev:** `npm run dev` → servidor local em `localhost:4321`
- **Documentação de infra:** `infra/hostinger/`

---

## Portfolio e Legado

O portfólio atual (`01_ACTIVE/Portfolio`) é um projeto legado ativo que permanece sob própria governança Git.
A migração para `henrico.works` é roadmap futuro, sem prazo fixo.

---

## Regra fundamental

> Nada vai para produção sem:
> 1. Validação local (Verify-HenricoWorksFoundation.ps1 passa)
> 2. Commit seguro via protocolo hcommit
> 3. Push para GitHub (quando remoto configurado)
> 4. Deploy verificável na Hostinger
> 5. Registro de evidência no HenricoOPS

---

## Próximos passos

Ver `docs/roadmap.md` para o plano de versões.
Ver `PROJECT_CONTROL.md` para estado atual e governança.
