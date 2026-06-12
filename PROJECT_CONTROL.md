# PROJECT_CONTROL — henrico-works

Última atualização: 2026-06-12

---

## Estado Atual

**Fase:** landing v0.2 pearl shadow refinement (desenvolvimento na branch `fix/landing-v0.2-pearl-shadow-refinement`)
**Versão:** v0.2.5 — landing Astro com refinamentos Pearl Shadow v2 e menu sem box integrados
**Git:** remoto configurado (`henrico-design-amaral/henrico-works`), branch fix/landing-v0.2-pearl-shadow-refinement ativa
**Stack:** Astro v5 + Vanilla CSS
**Build:** passando (`npm run build` → `dist/`)
**Deploy:** pendente (Hostinger, após merge em main)

---

## Decisões Tomadas

### 2026-06-12 — Fundação do projeto

- `henrico-works` criado como camada pública do ecossistema de Henrico Amaral.
- Decisão arquitetural: **HenricoOPS governa, henrico.works publica.**
- Portfolio existente (`01_ACTIVE/Portfolio`) é legado ativo — continua sob própria governança.
- Landing atual (Hostinger/Kodee) é versão temporária até migração para código versionado.
- Produtos como CondoLogPro poderão ser expostos futuramente dentro de henrico.works.
- Agent OS é camada metodológica, não se confunde com a camada pública.

### Domínios e contatos
- Domínio principal: `henrico.works`
- Domínio defensivo: `henricoamaral.com.br`
- E-mail público: `henrico@henrico.works`
- Hospedagem: Hostinger

---

## Riscos

| Risco | Nível | Mitigação |
|---|---|---|
| Landing temporária sem versionamento | Médio | Roadmap v0.2 prevê migração para código |
| Remoto GitHub não configurado | Baixo | Registrado como próximo passo |
| Overlap entre Portfolio e henrico.works | Baixo | Portfolio é legado; migração futura planejada |
| Secrets versionados acidentalmente | Alto | .gitignore + Verify script + revisão manual |

---

## Próximos Passos

- [ ] Criar repositório GitHub `henrico-works` em `henrico-design-amaral`
- [ ] Configurar remoto Git e fazer primeiro push
- [ ] Migrar landing para código versionado (v0.2)
- [ ] Definir stack técnica da landing (HTML/CSS vanilla ou framework)
- [ ] Documentar cases iniciais em `content/portfolio/`
- [ ] Conectar domínio `henrico.works` ao deploy versionado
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
