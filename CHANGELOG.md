# CHANGELOG — henrico-works

Todas as mudanças significativas deste projeto são documentadas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

---

## [Unreleased]

## [0.4.0] — 2026-07-21

### Added
- Hub público do ecossistema com entradas de Portfolio, CondoLogPro, PersonalOPS e LavaPro.
- Mapa visual do ecossistema e apresentação explícita do HenricoOPS como camada de orquestração sem identidade visual.
- Contexto, estado e cor semântica próprios para cada projeto visível.
- Navegação mobile, progressão visual, reveals e modal de visão dos produtos em construção.

### Changed
- Recriada a landing principal para comunicar projetos e evidências, não apenas camadas institucionais.
- Aplicada a identidade-mãe em grafite, prata e dourado, com bordô, teal, índigo e azul-aço por contexto de produto.
- Atualizadas as seções de manifesto, ecossistema, arquitetura, método, sobre, estado atual e contato.
- Estado público normalizado para `v0.4.0 / hub`.

### Deployment
- PR #4 mesclado em `main` com o commit `7b8d7280e003fa6391efec770930456157c3103e`.
- Deploy automático da Hostinger verificado em `https://henrico.works/` com HTTP 200.
- Portfolio externo verificado em `https://portfolio.henrico.works/` com HTTP 200.

## [0.3.0] — 2026-07-16

### Added
- Integração oficial com o portfolio publicado em `https://portfolio.henrico.works/` no bloco de camadas e no rodapé.
- Decisão arquitetural para manter o portfolio em subdomínio e repositório próprios.

### Changed
- Atualizado o bloco `Portfolio e cases reais` para refletir a publicação dos cases de Petrobras, Ambev e Bayer e incluir acesso direto a `https://portfolio.henrico.works/`.
- Atualizado o bloco `Estado atual` para registrar a landing publicada, o deploy ativo na Hostinger e a próxima frente de lab e conteúdos.
- Normalizadas as referências ativas de versão, fase, deploy, roadmap, arquitetura de informação e modelo de conteúdo para a release `v0.3.0`.
- O próximo marco público passa a ser o Lab `v0.4`.

## [0.2.5] — 2026-06-12

### Changed
- Refinamento visual da landing page (Sistema Visual **Pearl Shadow v2**):
  - Atualização dos tokens de cores em `src/styles/global.css` para definir bases terrosas alternadas de `#17120E` a `#34271C` e acentos areia refinados (`#C9B89F` e `#A88767`).
  - Redirecionamento de variáveis do logotipo e do header para o acento Sand, removendo o vermelho profundo de logos ativos.
  - Expansão do grid de container máximo de desktop para `84rem` (1344px) para maior escala espacial.
  - Reduzido o padding vertical superior do Hero para melhor alinhamento acima da dobra.
  - Inserção de aura radial com brilho terroso Pearl Shadow (`rgba(74, 57, 40, 0.15)`) atrás da headline do Hero.
  - Hero com títulos expandidos a `30ch` e botões com acentos Sand e contornos Pearl.
  - Fundo do Manifesto alterado para a faixa editorial quente `#2B2118` (bg-band) e contraste de texto ampliado para Pearl-100.
  - Lista de Camadas redefinida para fundo `#211A14` (bg-section) com itens expandidos, linhas mais marcantes em `border-medium`, e títulos em escala maior.
  - Fundo do Sobre alterado para `#34271C` (bg-warm) com tags de skill em maior contraste.
  - Seção do Estado Atual atualizada para fundo `#211A14` (bg-section) e o JSON card reconfigurado com fundo `#0B0908` (surface-dark) para contraste premium.
  - Seção do Contato alterada para `#17120E` (bg-root), canais configurados com borda Pearl e destaque tipográfico ampliado no e-mail.
  - Fundo do Footer alterado para `#0B0908` (surface-dark) para ancoragem estrutural escura.
  - Favicon SVG atualizado com o fundo `#17120E` e monograma `#C9B89F`.
  - Remoção do box (background, borda e padding) do menu de navegação no header, aplicando um espaçamento horizontal sutil e efeito de hover com underline deslizante (motion de escala X via pseudo-elemento).

## [0.2.4] — 2026-06-12

### Changed
- Alinhamento total com o portfólio de Henrico Amaral (Sistema Visual **Pearl Shadow**):
  - Substituição total do Obsidian/preto puro e do azul técnico visível por tons quentes terrosos de Sand, Mocha e Cocoa.
  - Atualização dos tokens globais em `src/styles/global.css` para definir bases terrosas escuras e superfícies quentes.
  - Remapeamento dos tokens de compatibilidade para usar acento primário Sand e secundário Mocha, eliminando referências a azul ou verde visíveis.
  - Criada a decisão de design `docs/decisions/0002-pearl-shadow-visual-system.md`.

## [0.2.3] — 2026-06-12

### Changed
- Alinhamento visual com o portfólio de Henrico Amaral (Sistema Visual **Pearl Noir**).
- Implementados tokens Pearl Noir, sinal técnico azul desaturado e vermelho de decisão.
- Criado o ADR `docs/decisions/0002-pearl-noir-visual-system.md`.

## [0.2.2] — 2026-06-12

### Fixed
- Hotfix visual e estrutural do hero e do header.
- Melhorias de legibilidade, navegação, contato e carregamento imediato da headline.

## [0.2.0] — 2026-06-12

### Added
- Fundação Astro v5, landing one-page, componentes base e configuração de build estático.
- Telemetria Astro desabilitada.
- Build passando: uma página estática gerada.

## [0.1.0] — 2026-06-12

### Added
- Fundação operacional do projeto `henrico-works`.
- Estrutura de diretórios, documentação, governança, infraestrutura Hostinger e scripts de verificação.

### Notes
- Landing inicial temporária.
