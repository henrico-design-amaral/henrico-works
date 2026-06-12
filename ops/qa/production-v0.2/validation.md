# Production QA — henrico.works v0.2

Data:
2026-06-12

Hora:
2026-06-12 18:45:28

Commit:
1521b9b

Branch:
main

Status:
Produção validada tecnicamente.

## URLs testadas

| URL | Status | Final URL | Brand | Hero |
|---|---:|---|---|---|
| https://henrico.works/ | 200 | https://henrico.works/ | True | True |
| http://henrico.works/ | 200 | https://henrico.works/ | True | True |
| https://www.henrico.works/ | 200 | https://www.henrico.works/ | True | True |

## Resultado

A landing v0.2 está publicada, responde em produção e contém marca e hero esperados.

## Observação

https://www.henrico.works/ responde com status 200 como URL própria. Recomenda-se decidir canonical/redirect em etapa posterior.

## Decisão

Kodee/Hostinger Builder deixa de ser fonte principal. A fonte de verdade passa a ser o repositório GitHub henrico-works.

## Próximo marco recomendado

v0.2.1 — canonical, SEO técnico, Lighthouse/PageSpeed e polimento de produção.