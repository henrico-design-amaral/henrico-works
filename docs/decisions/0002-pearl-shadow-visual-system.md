# ADR 0002 — Sistema Visual Pearl Shadow

## Status
Aprovado

## Data
2026-06-12

## Contexto
A landing page v0.2 do `henrico.works` passou por uma rodada anterior de correções cromáticas ("Pearl Noir") para remover acentos excessivos de cobre/âmbar que remetiam à estética do Claude/IA. Entretanto, a versão ainda utilizava tons escuros baseados em preto puro/Obsidian e interferências frias em azul desaturado (`#ABC5CF`), resultando em uma aparência "dark-tech genérica" que causava uma ruptura com a identidade quente, editorial e refinada do portfólio de Henrico Amaral (baseado na matriz Pearl/Ivory).

## Problema
1. **Ruptura de Matriz**: O portfólio principal do ecossistema trabalha com a paleta **Pearl** claro (tons de pérola, pergaminho, cacau e café). Ter a landing em Obsidian e azul criava um produto paralelo, em vez de uma extensão natural do ecossistema.
2. **Estética Dark-Tech Genérica**: O uso de azul para sinalização técnica, cursor e links e o contraste sobre preto puro geravam um visual típico de console/ferramentas técnicas genéricas, distanciando o projeto da identidade editorial sofisticada e focada em design de produto.
3. **Erradicação do Azul e Verde**: Para obter uma versão escura coesa, todas as cores frias (azuis e verdes) e tons metálicos saturados (cobre/âmbar) precisavam ser eliminados da interface ativa.

## Decisão
Adotar o sistema visual **"Pearl Shadow"** como a definitiva governança cromática para o `henrico.works`.
Pearl Shadow estabelece:

* **Pearl como matriz editorial**: A tipografia elegante mantém a primazia de leitura com tons de pérola clara.
* **Shadow como ambiente operacional**: O fundo do site assume uma inversão escura do Pearl claro, baseando-se em tons terrosos escuros e quentes (`#120F0C`), evitando o preto puro e cinzas industriais.
* **Sand / Mocha / Cocoa como suporte**: As superfícies dos cartões, bordas e acentos de foco utilizam exclusivamente a gradação quente terrosa de marrons, cacau e areia.
* **Eliminação de Sinais Frios**: O azul técnico desaturado e o verde de status estão completamente banidos da interface visível nesta versão. Toda sinalização ativa de sistema passa a usar o tom areia (`var(--color-accent-primary)`).
* **Vermelho de Decisão Mapeado**: O vermelho profundo (`#A60311`) fica disponível apenas para microacentos opcionais e cirúrgicos de decisão extrema (ex: o ponto final no header/footer da marca).

## Tokens Principais

```css
/* Base escura, sem preto puro */
--color-bg-root: #120F0C;
--color-bg-deep: #17120E;
--color-bg-section: #211A14;
--color-bg-band: #2B2118;

/* Superfícies */
--color-surface-01: #1A1410;
--color-surface-02: #241B15;
--color-surface-03: #302419;
--color-surface-pearl: #EDE7DE;

/* Pearl editorial */
--color-pearl-50: #F2EFE9;
--color-pearl-100: #EDE7DE;
--color-pearl-base: #DAD5CD;
--color-pearl-200: #C9C4BC;
--color-pearl-muted: #AFA18E;
--color-pearl-faint: #7D6F62;

/* Sand / Mocha / Cocoa */
--color-sand-100: #D8CAB7;
--color-sand-200: #C6B49D;
--color-sand-300: #B69F83;
--color-mocha-500: #8A6A4E;
--color-mocha-600: #6F5139;
--color-cocoa-700: #543221;
--color-cocoa-800: #3A2419;
--color-cocoa-900: #261B14;

/* Ink */
--color-ink-900: #120F0C;
--color-ink-800: #1A1410;
--color-ink-700: #241B15;

/* Acentos permitidos */
--color-accent-primary: #B69F83;
--color-accent-secondary: #8A6A4E;
--color-accent-soft: rgba(182, 159, 131, 0.14);
--color-accent-line: rgba(218, 213, 205, 0.16);

/* Bordas */
--color-border-subtle: rgba(218, 213, 205, 0.10);
--color-border-medium: rgba(218, 213, 205, 0.18);
--color-border-strong: rgba(218, 213, 205, 0.28);
```

## Termos Proibidos
Fica expressamente proibido o uso de termos, variáveis CSS ou classes baseadas em cores frias ou metálicos saturados na interface ativa:
* `blue`
* `cyan`
* `signal-blue`
* `green`
* `amber`
* `copper`
* `orange`
* `gold`
* `gilded`
* `#ABC5CF`
* `#c2884a`
* `#C9A96E`
* `#BE9C6E`
* `#826d46`

## Consequências
* O `henrico.works` passa a ter coerência máxima com o portfólio Pearl, parecendo uma variante escura oficial (Shadow) da mesma marca.
* A interface ganha um ar editorial, maduro e premium, abandonando a estética de ferramenta utilitária/IA.
* Os acentos Sand/Mocha trazem conforto de leitura sob ambientes com pouca luz, mantendo a sofisticação da tipografia pérola.

## Critérios de Aceite Visual
1. **Zero Azul e Verde**: Nenhum pixel ou sinal ativo visível em azul ou verde.
2. **Acentos Areia**: Links, botões de ação e indicadores usam a gradação terrosa de Sand/Mocha.
3. **Base Suave**: O fundo é um marrom terroso escuro e suave, sem áreas baseadas em preto absoluto ou cinza industrial.
4. **Respiro**: O Hero e seções preservam o alinhamento flex centralizado, ocupando a dobra completa e mantendo excelente legibilidade.
