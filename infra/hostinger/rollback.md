# Rollback — henrico.works

Última atualização: 2026-07-16

> [!CAUTION]
> Não registrar senhas, tokens de acesso, credenciais de FTP/SSH ou chaves privadas neste arquivo.
> Este arquivo é versionado via Git.

---

## Filosofia de Rollback

Toda versão em produção deve ter um caminho de volta definido **antes** do deploy.
Se não há plano de rollback, não há autorização para deploy.

---

## Rollback histórico v0.1 (Landing Temporária — Kodee)

**Situação histórica:** A landing v0.1 foi criada no builder Kodee da Hostinger e já não é a versão ativa.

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

## Rollback atual (deploy versionado por Git)

**Procedimento padrão:**

```powershell
# 1. Identificar o commit anterior estável
git log --oneline -10

# 2. Fazer revert do commit problemático (preferido — preserva histórico)
git revert <hash-do-commit>

# 3. Validar build e diff do revert
npm run build
git diff --check HEAD^ HEAD

# 4. Push do revert para main após o gate aplicável
git push origin main

# 5. Verificar o redeploy automático na Hostinger
```

> [!IMPORTANT]
> Usar `git revert` para preservar o histórico auditável. Reescrita de histórico e push forçado permanecem bloqueados.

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

- [x] Plano de rollback Git documentado
- [ ] Backup Hostinger verificado
- [ ] Rehearsal de rollback completo registrado
