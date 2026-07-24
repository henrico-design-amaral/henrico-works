# henrico-works

**Domínio principal:** henrico.works  
**Domínio defensivo:** henricoamaral.com.br  
**Função:** Porta pública do ecossistema Henrico Amaral  
**Status atual:** v0.4.0 — entrypoint operacional do ecossistema  
**Stack:** Astro + Vanilla CSS  
**Data de criação:** 2026-06-12

---

## O que é henrico-works

`henrico-works` é o projeto público principal do ecossistema de Henrico Amaral.
Concentra a matriz visual, a narrativa principal, o acesso ao portfolio, a apresentação dos produtos próprios e o estado público do sistema.

henrico.works **não é** uma agência. **não é** um portfólio comum. **não é** uma startup exagerada.
É a superfície pública de um sistema de trabalho real.

---

## Direção atual

A prioridade do ecossistema é estabilizar `henrico.works` como porta de entrada antes de avançar nos demais produtos.

Decisões vigentes:

- `henrico.works` e `portfolio.henrico.works` compartilham o mesmo style guide.
- Todos os projetos web do ecossistema seguem Astro Framework como padrão.
- Portfolio continua publicado em subdomínio próprio e governança Git própria.
- PersonalOps e CondoLogPro entram em redesign visual e estrutural completo.
- PersonalOps e CondoLogPro serão versionados em GitHub, publicados em subdomínios e conectados a base de dados na Hostinger por camada segura de backend/API.
- LavaPro está pausado indefinidamente e não entra em sprint, redesign, refactor ou deploy até nova decisão explícita.

---

## Relação com HenricoOPS

```txt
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
| `content/products/` | Produtos digitais, incluindo CondoLogPro e PersonalOps |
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
> 1. Validação local (`npm run check` e `npm run build` passam)
> 2. Revisão visual desktop/mobile
> 3. Nenhum secret no diff
> 4. Commit seguro via protocolo hcommit ou PR governado
> 5. Push para GitHub
> 6. Deploy verificável na Hostinger
> 7. Registro de evidência no HenricoOPS

---

## Próximos passos

1. Validar localmente o redesign do entrypoint.
2. Revisar responsividade e hierarquia visual.
3. Alinhar o Portfolio ao mesmo style guide.
4. Abrir fundações separadas de redesign para PersonalOps e CondoLogPro.
5. Executar inventário governado dos repositórios GitHub antes de arquivar, renomear ou consolidar qualquer projeto.
