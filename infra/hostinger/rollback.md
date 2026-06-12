# Rollback — henrico.works

Última atualização: 2026-06-12

> [!CAUTION]
> Não registrar senhas, tokens de acesso, credenciais de FTP/SSH ou chaves privadas neste arquivo.
> Este arquivo é versionado via Git.

---

## Filosofia de Rollback

Toda versão em produção deve ter um caminho de volta definido **antes** do deploy.
Se não há plano de rollback, não há autorização para deploy.

---

## Rollback v0.1 (Landing Temporária — Kodee)

**Situação:** A landing atual foi criada no builder Kodee da Hostinger.

**Limitações:**
- Não há versionamento Git da landing atual
- O estado anterior só existe se o builder Kodee tiver histórico interno de versões
- Rollback depende das ferramentas disponíveis no painel Hostinger/Kodee

**Procedimento:**
1. Acessar o painel Hostinger → Website Builder (Kodee)
2. Verificar se há histórico de versões disponível no builder
3. Restaurar a versão anterior pelo painel, se disponível
4. Se não disponível: restaurar via backup do Hostinger (verificar plano)

---

## Rollback v0.2+ (Deploy Versionado — Git)

**Procedimento padrão:**

```powershell
# 1. Identificar o commit anterior estável
git log --oneline -10

# 2. Fazer revert do commit problemático (preferido — preserva histórico)
git revert <hash-do-commit>

# OU retornar ao commit anterior (apenas se necessário e aprovado)
git reset --hard <hash-do-commit-estável>

# 3. Commit de rollback via hcommit
# hcommit henrico-works -Message "revert: rollback to [hash] - [motivo]"

# 4. Push forçado (apenas se necessário — requer aprovação explícita)
# git push --force-with-lease

# 5. Redeploy na Hostinger com a versão revertida
```

> [!IMPORTANT]
> `git reset --hard` e `git push --force` **nunca** sem aprovação explícita do responsável.
> Preferir sempre `git revert` para manter histórico auditável.

---

## Backup

- **Hostinger:** Verificar se o plano inclui backup automático de arquivos do servidor
- **Git:** Histórico completo de commits é o backup primário a partir da v0.2
- **Drive:** Considerar manter cópia de snapshots em `99_BACKUPS/` localmente

---

## Registro de Rollbacks

Qualquer rollback executado deve ser documentado em:
- `ops/evidence/YYYY-MM-DD-rollback.md`
- HenricoOPS `HANDOFF.md` (se impacto significativo)

---

## Status

- [ ] Plano de rollback da v0.2 documentado antes do primeiro deploy
- [ ] Backup Hostinger verificado
- [ ] Procedimento de revert testado em ambiente local
