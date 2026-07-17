# Deploy — henrico.works

Última atualização: 2026-07-16

> [!CAUTION]
> Não registrar senhas, tokens de FTP/SSH, credenciais de painel ou chaves privadas neste arquivo.
> Este arquivo é versionado via Git.

---

## Estado Atual

**Versão em produção:** v0.3.0
**Método de deploy atual:** GitHub `main` → Hostinger
**Fonte de verdade:** repositório `henrico-design-amaral/henrico-works`

---

## Deploy atual

- A landing é construída em Astro e versionada no GitHub.
- A Hostinger acompanha a branch `main`.
- Merge ou push autorizado em `main` aciona a publicação.
- A URL pública deve ser verificada após cada deploy.
- O builder Kodee não é mais a fonte principal.

---

## Arquitetura

```text
branch de trabalho
  └── pull request
       └── main
            └── Hostinger
                 └── https://henrico.works/
```

- Git preserva histórico e rollback.
- PR concentra revisão e gates antes de produção.
- Credenciais permanecem no provedor e não são versionadas.

---

## Protocolo de deploy

1. `Verify-HenricoWorksFoundation.ps1` passa sem erros
2. Build e QA visual local passam
3. Commit descritivo em branch dedicada
4. Push da branch e abertura de PR para `main`
5. Merge somente com diff e checks limpos
6. Hostinger publica a nova `main`
7. Verificação da URL pública `henrico.works`
8. Registro de evidência em `ops/evidence/YYYY-MM-DD-deploy.md`
9. Atualização do `CHANGELOG.md`

---

## Ambiente

- **Domínio:** `henrico.works`
- **Hospedagem:** Hostinger
- **Branch de produção:** `main`
- **Credenciais:** gerenciadas no painel Hostinger — não versionadas

---

## Status

- [x] Método de deploy versionado definido
- [x] GitHub configurado como fonte de verdade
- [x] Hostinger conectada à branch `main`
- [x] Deploy versionado executado e verificado
- [ ] Rollback testado
