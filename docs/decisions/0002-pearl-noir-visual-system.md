# ADR 0002 — Sistema Visual Pearl Noir

## Status
Aprovado

## Data
2026-06-12

## Contexto
A landing page v0.2 do `henrico.works` foi inicialmente estruturada com uma paleta de cores escura com acentos em cobre/âmbar. Esse tom, embora esteticamente agradável no vácuo, aproxima a página da estética visual de ferramentas de IA (como a Claude/Anthropic) e gera uma desassociação com a identidade visual principal do portfólio de Henrico Amaral.

## Problema
1. **Ruptura de Marca**: O portfólio de Henrico Amaral trabalha com uma linguagem visual Pearl/editorial (fundo claro, tons pergaminho, cacau e café, com interferência de azul desaturado e vermelho cirúrgico).
2. **Identidade IA Genérica**: O uso de âmbar/cobre no `henrico.works` cria a impressão de um produto automatizado de IA, enfraquecendo o tom técnico, autoral e focado em operações complexas e design editorial.

## Decisão
Adotar o sistema visual **"Pearl Noir"** para o `henrico.works`, de modo que o projeto passe a atuar como a versão escura operacional (dark-system) do portfólio principal:

* **Pearl como matriz editorial**: Tons claros e refinados de pérola sustentam a tipografia de leitura e títulos, garantindo alta legibilidade.
* **Noir como ambiente escuro**: O fundo do site assume tons de Obsidian escuro terroso.
* **Cocoa/Mocha como profundidade**: Tons de cacau e marrons quentes profundos compõem os fundos de seções, cartões, superfícies e rodapé.
* **Azul do portfólio como interferência técnica**: O azul desaturado (#ABC5CF) é usado cirurgicamente apenas para sinalização funcional (status ativo, links, linhas de sistema).
* **Vermelho profundo como microacento de decisão**: O vermelho (#A60311) é usado estritamente como detalhe raro (como o ponto final da marca `henrico.works.`).

## Tokens Principais

```css
--color-bg-root: #0B0908;
--color-bg-deep: #12100E;
--color-bg-section: #1A1816;
--color-surface-01: #211C18;
--color-surface-02: #2A211B;
--color-surface-03: #3B2F25;

--color-pearl-50: #F2EFE9;
--color-pearl-100: #EDE7DE;
--color-pearl-base: #DAD5CD;
--color-pearl-200: #D8CAB7;
--color-pearl-muted: #B69F83;
--color-pearl-faint: #8C7567;

--color-cocoa-500: #80654B;
--color-cocoa-700: #543221;
--color-cocoa-800: #3A2419;
--color-cocoa-900: #261B14;

--color-signal-blue: #ABC5CF;
--color-signal-blue-soft: rgba(171, 197, 207, 0.12);
--color-signal-red: #A60311;
--color-signal-red-soft: rgba(166, 3, 17, 0.14);

--color-border-subtle: rgba(218, 213, 205, 0.10);
--color-border-medium: rgba(218, 213, 205, 0.18);
--color-border-strong: rgba(218, 213, 205, 0.28);
```

## Termos Proibidos
Fica terminantemente proibido o uso de termos, variáveis CSS ou classes baseadas em:
* `amber`
* `copper`
* `honey`
* `gold`
* `gilded`
* `orange`
* `#c2884a`
* `#C9A96E`
* `#BE9C6E`
* `#826d46`

## Consequências
* A landing page passa a ter consistência total como parte do ecossistema e extensão direta do portfólio.
* Acaba-se a conotação visual de "ferramenta de IA genérica".
* O código e a folha de estilos global são simplificados e centralizados sob um sistema de tokens unificado e documentado.
