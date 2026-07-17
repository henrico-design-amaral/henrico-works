# henrico-works

**Domínio principal:** henrico.works
**Domínio defensivo:** henricoamaral.com.br
**Função:** Public ecosystem shell — camada pública do ecossistema de Henrico Amaral
**Status atual:** v0.3.0 publicada, com portfolio integrado por subdomínio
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
| `content/portfolio/` | Metadados futuros de integração; cases vivem no projeto Portfolio |
| `content/lab/` | Experimentos, explorações e testes públicos |
| `content/systems/` | Documentação de sistemas e metodologias |
| `content/products/` | Produtos digitais (ex: CondoLogPro, futuros) |
| `content/notes/` | Notas editoriais, reflexões, textos curtos |

---

## Infraestrutura

- **Hospedagem:** Hostinger
- **Stack:** Astro + Vanilla CSS
- **Deploy ativo:** push em `main` no GitHub aciona a publicação na Hostinger
- **Build:** `npm run build` → gera `dist/`
- **Dev:** `npm run dev` → servidor local em `localhost:4321`
- **Documentação de infra:** `infra/hostinger/`

---

## Portfolio integrado

O portfolio permanece como projeto ativo sob governança Git própria e é publicado em
`https://portfolio.henrico.works/`. A landing principal integra esse trabalho por links
diretos, sem duplicar cases nem transformar `henrico-works` na fonte dos arquivos do portfolio.

Essa separação é intencional: `henrico.works` organiza o ecossistema e o subdomínio
`portfolio.henrico.works` concentra a experiência completa de cases.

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
