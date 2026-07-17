# PROJECT_CONTROL — henrico-works

Última atualização: 2026-07-16

---

## Estado Atual

**Fase:** v0.3 — portfolio integrado por subdomínio
**Versão:** v0.3.0
**Git:** remoto `henrico-design-amaral/henrico-works`; branch de produção `main`
**Stack:** Astro v5 + Vanilla CSS
**Build:** passando (`npm run build` → `dist/`)
**Deploy:** ativo; merge/push em `main` publica automaticamente na Hostinger

---

## Decisões Tomadas

### 2026-06-12 — Fundação do projeto

- `henrico-works` criado como camada pública do ecossistema de Henrico Amaral.
- Decisão arquitetural: **HenricoOPS governa, henrico.works publica.**
- Portfolio existente (`01_ACTIVE/Portfolio`) continua sob própria governança.
- Produtos como CondoLogPro poderão ser expostos futuramente dentro de henrico.works.
- Agent OS é camada metodológica, não se confunde com a camada pública.

### 2026-07-16 — Portfolio integrado e publicação versionada

- A landing Astro versionada substituiu o builder Kodee como fonte principal.
- `main` no GitHub passou a acionar o deploy da Hostinger.
- O portfolio foi integrado por `https://portfolio.henrico.works/`, preservando repositório e publicação próprios.
- A release corrente foi consolidada como `v0.3.0`.

### Domínios e contatos
- Domínio principal: `henrico.works`
- Domínio defensivo: `henricoamaral.com.br`
- E-mail público: `henrico@henrico.works`
- Hospedagem: Hostinger

---

## Riscos

| Risco | Nível | Mitigação |
|---|---|---|
| Disponibilidade do portfolio externo | Baixo | Verificar `portfolio.henrico.works` em cada publicação que altere seus links |
| Deriva entre versão visível e pacote | Médio | Atualizar pacote, UI, changelog e documentos no mesmo lote de release |
| Sobreposição entre Portfolio e henrico.works | Baixo | Manter cases no projeto Portfolio e usar henrico.works apenas como integração |
| Secrets versionados acidentalmente | Alto | .gitignore + Verify script + revisão manual |

---

## Próximos Passos

- [x] Criar repositório GitHub `henrico-works` em `henrico-design-amaral`
- [x] Publicar landing Astro versionada na Hostinger
- [x] Integrar o portfolio publicado por subdomínio
- [ ] Publicar a primeira versão do Lab (v0.4)
- [ ] Criar primeiro post/nota em `content/notes/`

---

## Checklist de Governança

### Antes de qualquer deploy

- [ ] `Verify-HenricoWorksFoundation.ps1` passa sem erros
- [ ] Nenhum secret no staging (`git diff --cached` revisado)
- [ ] Commit via protocolo hcommit
- [ ] Push confirmado
- [ ] Deploy verificado na Hostinger
- [ ] Evidência registrada em `ops/evidence/`
- [ ] HenricoOPS atualizado (TASKS.md ou HANDOFF.md)

### Regra de encerramento de sessão

- Registrar estado em PROJECT_CONTROL.md ou HANDOFF (HenricoOPS)
- `git status -sb` antes de fechar

---

## Histórico de Marcos

### 2026-06-12
- [x] Projeto criado como projeto ativo em `01_ACTIVE/henrico-works`
- [x] Estrutura de diretórios e arquivos base criada
- [x] Registrado no HenricoOPS (data/projects.json e config/projects.registry.json)
- [x] Git inicializado localmente
- [x] Primeiro commit de fundação preparado
