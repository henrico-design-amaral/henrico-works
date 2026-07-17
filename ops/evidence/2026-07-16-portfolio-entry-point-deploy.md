# Evidência de deploy — acesso ao portfolio

- Data: 2026-07-16
- Hora: 21:16:56 -03:00
- Branch: `main`
- Commit publicado: `52d985ca8260f1773543fff6d3c9bca95d4d6651`
- Ambiente: produção — Hostinger

## Escopo publicado

- Atualização do bloco `Portfolio e cases reais` para o estado `publicado`.
- Copy alinhada ao posicionamento do portfolio de Senior Product Designer.
- Cases publicados limitados a Petrobras, Ambev e Bayer.
- CTA `Acessar portfolio ↗` apontando para `https://portfolio.henrico.works/`.
- Registro da mudança em `CHANGELOG.md`.

## Gates locais

- `git diff --check`: passou.
- `npm run build`: passou; uma rota estática gerada.
- `scripts/Verify-HenricoWorksFoundation.ps1`: passou, com 42 checks.
- Scan de secrets do projeto: nenhum padrão detectado.
- `https://portfolio.henrico.works/`: respondeu HTTP 200 antes do deploy.
- `astro check`: não executado porque o projeto não declara `@astrojs/check`; nenhuma dependência foi instalada nesta publicação.

## Publicação

- Push confirmado de `main` para `origin/main`.
- Deploy automático da Hostinger confirmado pelo HTML público.
- `https://henrico.works/`: respondeu HTTP 200.
- A produção passou a conter a nova copy, o status `publicado` e o link do portfolio.

## QA em produção

- Desktop validado em viewport `1440x1000`.
- Mobile validado em viewport `390x844`.
- O bloco atualizado permaneceu dentro da largura do viewport mobile.
- O CTA abriu `https://portfolio.henrico.works/` em nova aba e carregou o título `Henrico Amaral — Senior Product Designer`.

## Risco conhecido

- A seção de contato mantém um overflow horizontal mobile preexistente de aproximadamente 20 px. O bloco publicado não causa esse overflow e a correção ficou fora deste escopo.
- Permanecem fora do bloco as referências antigas `portfolio integrado (v0.3)` e `portfolio` sob `em construção` no rodapé.

## Rollback

Se necessário, executar `git revert 52d985ca8260f1773543fff6d3c9bca95d4d6651`, validar localmente e enviar o novo commit para `main`. O deploy automático da Hostinger aplicará o estado revertido.
