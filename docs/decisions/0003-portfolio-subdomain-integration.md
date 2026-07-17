# ADR 0003 — Portfolio integrado por subdomínio

- Data: 2026-07-16
- Status: aceito
- Release: v0.3.0

## Contexto

O roadmap original previa uma rota interna `/portfolio` dentro de `henrico.works`.
Enquanto isso, o projeto Portfolio evoluiu como repositório e publicação independentes,
com três cases completos acessíveis em `https://portfolio.henrico.works/`.

Duplicar cases na landing criaria duas fontes de conteúdo, duas rotinas de publicação e
risco permanente de deriva.

## Decisão

`henrico.works` integra o portfolio por links editoriais para o subdomínio
`portfolio.henrico.works`.

- O projeto Portfolio permanece como fonte de verdade dos cases.
- `henrico-works` apresenta o contexto do ecossistema e direciona para o portfolio completo.
- A integração aparece no bloco de camadas e no rodapé.
- Não existe cópia automática de HTML, CSS, imagens ou conteúdo entre os repositórios.
- Uma futura rota interna só será criada se tiver função diferente de duplicar os cases.

## Consequências

### Positivas

- Preserva a experiência editorial completa do portfolio.
- Mantém publicação e rollback independentes.
- Reduz deriva de conteúdo e duplicação de manutenção.
- Permite considerar o marco v0.3 concluído com três cases publicados e acessíveis.

### Riscos

- A navegação depende da disponibilidade do subdomínio.
- Mudanças de URL no Portfolio exigem atualização coordenada em `henrico-works`.

## Validação

- `https://portfolio.henrico.works/` deve responder HTTP 200.
- Os links da camada Portfolio e do rodapé devem abrir o subdomínio.
- Os cases Petrobras, Ambev e Bayer devem permanecer navegáveis.
