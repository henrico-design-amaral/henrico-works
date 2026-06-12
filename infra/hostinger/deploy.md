# Deploy — henrico.works

Última atualização: 2026-06-12

> [!CAUTION]
> Não registrar senhas, tokens de FTP/SSH, credenciais de painel ou chaves privadas neste arquivo.
> Este arquivo é versionado via Git.

---

## Estado Atual

**Versão em produção:** v0.1 (landing temporária)
**Método de deploy atual:** Builder visual Kodee (Hostinger)
**Método de deploy desejado:** Código versionado via Git (a partir da v0.2)

---

## Deploy Atual (v0.1 — Temporário)

- A landing está publicada via builder Kodee no painel Hostinger.
- Edições são feitas diretamente no builder — sem controle de versão.
- Este método **não é auditável** e **não é reversível** de forma controlada.
- Continuará ativo até que a v0.2 esteja aprovada e deployada.

---

## Deploy Desejado (v0.2+ — Versionado)

### Opções a avaliar

| Opção | Prós | Contras |
|---|---|---|
| Hostinger Git Deploy | Nativo na Hostinger, simples | Limitado a push no branch |
| Hostinger + GitHub Actions | CI/CD completo, auditável | Requer configuração |
| Upload manual via hPanel | Controle total, sem depender de CI | Menos automatizado |

### Critérios de escolha
- Deploy auditável e reversível
- Sem dependência de tokens permanentes no repositório
- Compatível com o protocolo hcommit do HenricoOPS

---

## Protocolo de Deploy (v0.2+)

1. `Verify-HenricoWorksFoundation.ps1` passa sem erros
2. Commit via `hcommit henrico-works` com mensagem descritiva
3. Push para GitHub (`origin main`)
4. Trigger do deploy na Hostinger (Git Deploy ou manual)
5. Verificação da URL pública `henrico.works`
6. Registro de evidência em `ops/evidence/YYYY-MM-DD-deploy.md`
7. Atualização do `CHANGELOG.md`

---

## Ambiente

- **Domínio:** `henrico.works`
- **Hospedagem:** Hostinger
- **Branch de produção:** `main`
- **Credenciais:** gerenciadas no painel Hostinger — não versionadas

---

## Status

- [ ] Deploy v0.2 planejado e especificado
- [ ] Método de deploy escolhido
- [ ] Pipeline de CI/CD configurado (se aplicável)
- [ ] Primeiro deploy versionado executado
- [ ] Rollback testado
