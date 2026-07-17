# Evidência de deploy — bloco Estado atual

- Data: 2026-07-16
- Hora: 21:24:31 -03:00
- Branch: `main`
- Commit publicado: `8bb4590`
- Ambiente: produção — Hostinger

## Escopo publicado

- Headline atualizada de `Em construção. Com transparência.` para `Publicado. Em evolução.`.
- Descrição atualizada para registrar código versionado e deploy contínuo pela Hostinger.
- Versão visível atualizada para `v0.2.5`.
- Deploy atualizado de `Hostinger (pendente)` para `Hostinger · ativo`.
- Fase atualizada para `landing publicada`.
- Próxima frente atualizada para `lab + conteúdos`.
- Mudança registrada em `CHANGELOG.md`.

## Gates locais

- `git diff --check`: passou.
- `npm run build`: passou; uma rota estática gerada.
- `scripts/Verify-HenricoWorksFoundation.ps1`: passou, com 42 checks.
- Scan de secrets do projeto: nenhum padrão detectado.
- QA local desktop em viewport `1440x900`: passou.
- QA local mobile em viewport `390x844`: passou; card entre 24 px e 366 px.
- `astro check`: não executado porque o projeto não declara `@astrojs/check`.

## Publicação e QA

- Push de `8bb4590` confirmado em `origin/main`.
- Deploy automático da Hostinger confirmado pelo HTML público.
- `https://henrico.works/`: respondeu HTTP 200 com a nova headline e os novos dados.
- QA em produção desktop `1440x900`: passou.
- QA em produção mobile `390x844`: passou; card entre 24 px e 366 px.

## Riscos conhecidos

- `package.json` permanece em `0.2.0` e o rodapé permanece em `v0.2`, enquanto o bloco e o changelog registram `v0.2.5`. A normalização de versão ficou fora deste escopo.
- O rodapé ainda lista `portfolio` sob `em construção`.
- A seção de contato mantém o overflow horizontal mobile preexistente; o bloco Estado atual não causa esse overflow.

## Rollback

Se necessário, executar `git revert 8bb4590`, validar localmente e enviar o novo commit para `main`. O deploy automático da Hostinger aplicará o estado revertido.
