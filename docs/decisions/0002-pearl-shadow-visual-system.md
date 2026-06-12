# ADR 0002 — Sistema Visual Pearl Shadow (Refinamento v2)

## Status
Aprovado

## Data
2026-06-12

## Contexto
A landing page v0.2 do `henrico.works` passou por uma transição inicial para o sistema "Pearl Shadow". Contudo, a aplicação cromática ainda resultava em um contraste tímido, com o Pearl atuando apenas como detalhe de tipografia e o fundo excessivamente escuro e homogêneo (dominado por marrons pesados e áreas escuras desvinculadas da autoridade editorial do portfólio de Henrico Amaral). A escala dos componentes em desktop parecia diminuta e o hero estava vazio.

## Problemas Identificados
1. **Pearl como Detalhe e não como Campo**: O portfólio principal do ecossistema trabalha com a paleta **Pearl** claro como campo visual ativo e dominante. A versão escura (Shadow) deve herdar essa presença tipográfica forte, e não apenas reduzir os textos a cinzas industriais ou marrons apagados.
2. **Homogeneidade Escura**: A falta de alternância real entre fundos de seções causava uma perda de profundidade tridimensional, fazendo a página parecer um "dark mode cinza/preto" genérico.
3. **Escala Visual Tímida**: O grid restrito a `72rem` (1152px) e os espaçamentos curtos criavam uma aparência comprimida, pouco imersiva para o desktop.
4. **Presença do Vermelho**: O vermelho cirúrgico `#A60311` nos logotipos causava dispersão e dividia atenção com os acentos quentes terrosos.

## Decisão
Avançar a governança visual do `henrico.works` para o **"Pearl Shadow v2"**:

* **Pearl como campo visual ativo**: A tipografia principal e os elementos de leitura recebem maior peso visual e tons mais contrastantes (`#F2EFE9` e `#EDE7DE`), criando um contraste refinado contra o fundo.
* **Alternância Tonal de Seções**: O site deixa de ser uma página escura contínua e passa a alternar ritmicamente entre os tons terrosos do Pearl Shadow: `#17120E` (bg-root), `#211A14` (bg-section), `#2B2118` (bg-band) e `#34271C` (bg-warm).
* **Expansão do Grid**: O container de largura máxima foi estendido para `84rem` (1344px) para maior imponência espacial no desktop.
* **Erradicação do Vermelho nos Logos**: Toda a interface activa (incluindo o ponto final dos logos no header, footer e hero) foi purificada e passa a usar o acento Sand (`#C9B89F`), tornando a página 100% dependente da paleta de marrons quentes, cocoa e areia.
* **Aura Pearl Shadow**: Inclusão de um gradiente radial suave em tom de casca terrosa (`#4A3928`) no fundo do Hero, preenchendo o vazio da primeira dobra com calor de estúdio.

## Tokens Principais (v2)

```css
/* Base escura, sem preto puro */
--color-bg-root: #17120E;
--color-bg-deep: #120F0C;
--color-bg-section: #211A14;
--color-bg-band: #2B2118;
--color-bg-warm: #34271C;

/* Superfícies */
--color-surface-01: #211A14;
--color-surface-02: #2B2118;
--color-surface-03: #3A2A1E;
--color-surface-dark: #0B0908;
--color-surface-pearl-shadow: #4A3928;

/* Pearl editorial */
--color-pearl-50: #F2EFE9;
--color-pearl-100: #EDE7DE;
--color-pearl-base: #DAD5CD;
--color-pearl-200: #C9C4BC;
--color-pearl-muted: #BFAF98;
--color-pearl-soft: #A89178;
--color-pearl-faint: #7D6F62;

/* Acentos e Suporte (Sand / Mocha) */
--color-accent-primary: #C9B89F; /* Sand */
--color-accent-secondary: #A88767; /* Mocha */
--color-accent-strong: #DAD5CD;
--color-accent-soft: rgba(201, 184, 159, 0.16);

/* Bordas */
--color-border-subtle: rgba(218, 213, 205, 0.12);
--color-border-medium: rgba(218, 213, 205, 0.20);
--color-border-strong: rgba(218, 213, 205, 0.32);
```

## Termos Proibidos
Fica expressamente proibido o uso de termos, variáveis CSS ou classes baseadas em cores frias, verde, laranjas ou metálicos saturados na interface ativa:
* `blue`
* `cyan`
* `signal-blue`
* `green`
* `amber`
* `copper`
* `orange`
* `gold`
* `gilded`
* `honey`
* `#ABC5CF`
* `#c2884a`
* `#C9A96E`
* `#BE9C6E`
* `#826d46`

## Consequências
* A landing page adquire robustez visual, deixando de parecer uma ferramenta escura padrão e consolidando-se como a extensão Shadow editorial legítima do portfólio.
* O contraste de leitura e a legibilidade de textos pequenos aumentaram significativamente, mitigando cansaço visual.
* O Hero ganhou impacto de estúdio com a inserção da aura e expansão do grid de desktop.
