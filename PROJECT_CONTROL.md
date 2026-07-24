# PROJECT_CONTROL — henrico-works

Última atualização: 2026-07-24

---

## Estado Atual

**Fase:** v0.4 — ecosystem entrypoint operacional  
**Versão:** v0.4.0  
**Git:** remoto `henrico-design-amaral/henrico-works`; branch de produção `main`  
**Stack:** Astro v5 + Vanilla CSS  
**Build:** exige validação local antes de merge em `main`  
**Deploy:** ativo; merge/push em `main` publica automaticamente na Hostinger

---

## Decisões Tomadas

### 2026-06-12 — Fundação do projeto

- `henrico-works` criado como camada pública do ecossistema de Henrico Amaral.
- Decisão arquitetural: **HenricoOPS governa, henrico.works publica.**
- Portfolio existente continua sob própria governança.
- Produtos como CondoLogPro podem ser expostos dentro de henrico.works sem mover a fonte dos produtos para este repositório.
- Agent OS é camada metodológica, não se confunde com a camada pública.

### 2026-07-16 — Portfolio integrado e publicação versionada

- A landing Astro versionada substituiu o builder Kodee como fonte principal.
- `main` no GitHub passou a acionar o deploy da Hostinger.
- O portfolio foi integrado por `https://portfolio.henrico.works/`, preservando repositório e publicação próprios.
- A release corrente foi consolidada como `v0.3.0`.

### 2026-07-24 — Repriorização do ecossistema

- `henrico.works` passa a ser a prioridade imediata por ser a porta de entrada do ecossistema.
- Todos os projetos web passam a seguir Astro Framework como padrão.
- `henrico.works` e Portfolio devem usar o mesmo style guide.
- PersonalOps e CondoLogPro entram em redesign visual e estrutural completo.
- PersonalOps e CondoLogPro devem usar GitHub, subdomínios e banco na Hostinger com backend/API seguro entre front-end e dados.
- LavaPro fica pausado indefinidamente e bloqueado para sprint, refactor, redesign ou deploy até nova autorização explícita.

### Domínios e contatos

- Domínio principal: `henrico.works`
- Domínio defensivo: `henricoamaral.com.br`
- E-mail público: `henrico@henrico.works`
- Hospedagem: Hostinger

---

## Riscos

| Risco | Nível | Mitigação |
|---|---|---|
| Publicação automática por merge em `main` | Alto | Trabalhar por branch/PR e validar antes do merge |
| Deriva entre `henrico.works` e Portfolio | Alto | Style guide compartilhado; qualquer mudança em um deve ser avaliada no outro |
| PersonalOps/CondoLogPro acessando banco direto pelo front-end | Alto | Backend/API obrigatório entre interface e banco |
| Secrets versionados acidentalmente | Alto | Revisão de diff + `.gitignore` + validação manual antes de merge |
| LavaPro voltar ao escopo por inércia | Médio | Manter status pausado explícito na página e documentação |
| Duplicação/confusão de repositórios no GitHub | Médio | Inventário governado antes de arquivar, renomear ou consolidar |

---

## Próximos Passos

- [x] Criar repositório GitHub `henrico-works` em `henrico-design-amaral`
- [x] Publicar landing Astro versionada na Hostinger
- [x] Integrar o portfolio publicado por subdomínio
- [x] Reposicionar `henrico.works` como entrypoint operacional do ecossistema
- [ ] Validar localmente branch `feature/entrypoint-operational-redesign`
- [ ] Revisar visual desktop/mobile antes de merge
- [ ] Alinhar Portfolio ao mesmo style guide operacional
- [ ] Abrir fundações separadas para PersonalOps e CondoLogPro
- [ ] Executar inventário governado do GitHub

---

## Checklist de Governança

### Antes de qualquer deploy

- [ ] `npm run check` passa sem erros
- [ ] `npm run build` passa sem erros
- [ ] Preview local revisado em desktop
- [ ] Preview local revisado em mobile
- [ ] Nenhum secret no diff
- [ ] PR revisado antes de merge em `main`
- [ ] Deploy verificado na Hostinger depois do merge
- [ ] Evidência registrada em `ops/evidence/`
- [ ] HenricoOPS atualizado (`TASKS.md`, `HANDOFF.md` ou decision record)

### Regra de encerramento de sessão

- Registrar estado em `PROJECT_CONTROL.md` ou HANDOFF
- `git status -sb` antes de fechar localmente

---

## Histórico de Marcos

### 2026-06-12

- [x] Projeto criado como projeto ativo em `01_ACTIVE/henrico-works`
- [x] Estrutura de diretórios e arquivos base criada
- [x] Registrado no HenricoOPS (`data/projects.json` e `config/projects.registry.json`)
- [x] Git inicializado localmente
- [x] Primeiro commit de fundação preparado

### 2026-07-24

- [x] Branch `feature/entrypoint-operational-redesign` criada
- [x] Landing reestruturada como porta de entrada do ecossistema
- [x] LavaPro marcado como pausado
- [x] Astro-first registrado como regra de direção para projetos web
