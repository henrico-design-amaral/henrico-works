# CHANGELOG — henrico-works

Todas as mudanças significativas deste projeto são documentadas aqui.
Formato baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/).

---

## [Unreleased]

### Added
- `DESIGN.md` canônico para consumo de agentes, derivado da autoridade Pearl Shadow do projeto.
- `docs/design/HOMEPAGE_DESIGN_CONTRACT_2026-08-28.md` com Reference Pack, arquitetura de informação, composição, responsividade e critérios de aceite V3.
- Evidência operacional do diagnóstico e da correção visual em `ops/evidence/2026-08-28-pearl-shadow-redesign.md`.

### Changed
- Home reconstruída como dossier técnico-editorial, substituindo a composição genérica de dashboard/cards por ledger de produtos, índice factual, linhas editoriais e prova profissional real.
- Hierarquia tipográfica realinhada ao Portfolio com Syne para display, Inter para leitura e JetBrains Mono para metadados.
- MotoristaOPS, CondoLogOPS e PersonalTrainerOPS passam a ser apresentados pelo problema operacional, tese e estrutura de cada produto, sob uma única identidade henrico.works.
- HenricoOPS retorna ao papel de infraestrutura de bastidores; Portfolio volta ao papel de prova profissional com acesso direto aos cases Petrobras, Ambev e Bayer.
- Copy principal passa a obedecer à regra de marca sem títulos em primeira pessoa e recupera a frase estrutural `Interfaces são consequência. Estrutura é o produto.`.

### Fixed
- Removidos da camada pública ativa os acentos dourado/amarelo, cyan e roxo que contrariavam Pearl Shadow v2.
- Neutralizados estados residuais herdados de `global.css` no header, navegação e skip-link por meio de `pearl-shadow-guard.css` carregado por último.
- Reduzido o excesso de escala tipográfica e de contenção visual sem função.

### Validation
- PR #15: `Astro check and build` concluído com sucesso antes do merge.
- PR #16: hardening dos estados residuais concluído com `Astro check and build` em sucesso.
- `main` após os dois merges: `ebe4e56a3ecd51193a3fdb7bdd598c97a1ba1862`.

### Deployment
- A Hostinger continua configurada para acompanhar `main`, porém a verificação pública em 2026-08-28 ainda retornava a versão anterior `v0.5.0` (`Uma base. Três produtos.`).
- O redesenho não é considerado publicado nem visualmente encerrado até a URL pública refletir o novo build e passar por QA renderizado desktop/mobile.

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
  - Seção do Contato alterada para fundo `#17120E` (bg-root), canais configurados com borda Pearl e destaque tipográfico ampliado no e-mail.
  - Fundo do Footer alterado para `#0B0908` (surface-dark) para ancoragem estrutural escura.
  - Favicon SVG atualizado com o fundo `#17120E` e monograma `#C9B89F`.
  - Remoção do box (background, borda e padding) do menu de navegação no header, aplicando um espaçamento horizontal sutil e efeito de hover com underline deslizante (motion de escala X via pseudo-elemento).

## [0.2.4] — 2026-06-12

### Changed
- Alinhamento total com o portfólio de Henrico Amaral (Sistema Visual **Pearl Shadow**):
  - Substituição total do Obsidian/preto puro e do azul técnico visível por tons quentes terrosos de Sand, Mocha e Cocoa.
  - Atualização dos tokens globais em `src/styles/global.css` para base terrosa Shadow (`#120F0C` a `#2B2118`) e superfícies quentes (`#1A1410` a `#302419`).
  - Mapeamento das variáveis de compatibilidade para usar acento primário Sand (`#B69F83`) e secundário Mocha (`#8A6A4E`), eliminando todas as referências a azul ou verde visíveis.
  - Gradiente radial do Hero atualizado para mesclar cacau profundo e areia quente desbotado.
  - Botões, prompt do terminal, cursor piscante e linha de scroll do Hero atualizados para usar acento Sand (`var(--color-accent-primary)`).
  - Indicador pulsante do CurrentState atualizado de azul para Sand (`var(--color-accent-primary)`), com animação de pulsação e sombra correspondentes.
  - Rótulo de status live em Layers limpo para usar Sand em vez de verde.
  - Favicon SVG atualizado com fundo Pearl Shadow root (`#120F0C`) e monograma Sand (`#B69F83`).
  - Criada a nova decisão de design `docs/decisions/0002-pearl-shadow-visual-system.md` detalhando a remoção de cores frias/metálicas e tokens da paleta Pearl Shadow.
  - Guia de marca em `docs/brand.md` atualizado com as especificações cromáticas e termos proibidos sob a governança Pearl Shadow.

## [0.2.3] — 2026-06-12

### Changed
- Alinhamento visual com o portfólio de Henrico Amaral (Sistema Visual **Pearl Noir**):
  - Extinção total de variáveis e referências a cobre, âmbar, laranjas, honey, gold e gilded.
  - Implementados tokens Pearl Noir no `src/styles/global.css`: base terrosa escura Cocoa/Mocha (`#0B0908` a `#3B2F25`), tipografia refinada Pearl (`#F2EFE9` a `#8C7567`), sinal técnico azul desaturado (`#ABC5CF`) e vermelho de decisão (`#A60311`).
  - Atualizado o gradiente de fundo do Hero para cacau profundo e azul desbotado.
  - O ponto da marca (`henrico.works.`) no Header, Hero e Footer passa a usar o acento vermelho de decisão.
  - Citação do Manifesto ajustada para usar tom parchment para calor tipográfico.
  - Indicador pulsante do CurrentState atualizado para usar sinal azul desaturado com sombra correspondente.
  - Favicon SVG atualizado com fundo Pearl Noir (`#0B0908`) e monograma azul.
  - Criado o ADR `docs/decisions/0002-pearl-noir-visual-system.md` formalizando a decisão e a governança de cores.
  - Atualizada a documentação de guia de marca em `docs/brand.md`.
  - Corrigido o script `Verify-HenricoWorksFoundation.ps1` para ignorar `node_modules`, `.git`, `.astro` e `dist` na verificação de secrets.

## [0.2.2] — 2026-06-12

### Fixed
- Hotfix visual e estrutural do hero e do header (branch `feature/landing-v0.2-hero-hotfix`):
  - Marca `henrico.works.` destacada com ponto final em cobre (`--color-accent`).
  - Legibilidade do Header aprimorada (tamanho e peso do logo aumentados; links com maior contraste).
  - Hero ocupando toda a dobra inicial (`min-height: 100dvh`) como destaque principal, com elementos centralizados e respiros aprimorados.
  - Headline principal `Design, produto e sistemas para organizar trabalhos complexos.` e descrição atualizados.
  - Removida a dependência de animação (`fade-in`) da headline principal do Hero para carregamento instantâneo.
  - Terminal de comandos miniaturizado como detalhe secundário no desktop e ocultado em telas menores (<900px).
  - Adicionados canais de contato para LinkedIn (`https://www.linkedin.com/in/henrico-amaral/`) e WhatsApp (`https://wa.me/5511953970704`) nas seções de contato e no rodapé (footer), com ponto final estilizado da marca também no rodapé.
  - Dobras de altura total: Ajustada a classe `.section` globalmente para ocupar toda a dobra (`min-height: 100dvh`), com alinhamento flexbox centralizado vertical e horizontalmente para todas as seções (Manifesto, Camadas, Sobre, Estado Atual e Contato).

## [0.2.0] — 2026-06-12

### Added
- Branch `feature/landing-v0.2-astro-foundation` criada
- Astro v5 instalado como framework de build
- `astro.config.mjs` com configuração mínima e site URL
- `package.json` com scripts `dev`, `build`, `preview`, `check`
- `tsconfig.json` com configuração base do Astro
- `src/layouts/BaseLayout.astro` com design tokens completos, reset CSS e tipografia editorial
- `src/pages/index.astro` com landing one-page estruturada
- `src/components/Header.astro` — header fixo com backdrop blur e nav monospace
- `src/components/Hero.astro` — hero com terminal animado, cursor piscante e scroll indicator
- `src/components/Manifesto.astro` — manifesto editorial com citação serif e sticky heading
- `src/components/Layers.astro` — 4 camadas do ecossistema em lista editorial
- `src/components/About.astro` — apresentação com avatar animado e skill tags
- `src/components/CurrentState.astro` — card de status técnico e link GitHub
- `src/components/Contact.astro` — contato direto por e-mail com nota editorial
- `src/components/Footer.astro` — rodapé com navegação e metadados de versão
- `public/favicon.svg` — favicon SVG minimalista
- Telemetria Astro desabilitada
- Build passa: 1 página, 2.03s, output static

### Notes
- Deploy na Hostinger ainda não configurado (próximo passo: v0.2 deploy)
- Fonte Inter carregada via system font stack (sem CDN externo)

## [0.1.0] — 2026-06-12

### Added
- Fundação operacional do projeto `henrico-works`
- Estrutura de diretórios completa (docs, infra, content, public, src, scripts, ops)
- README.md com declaração de função, relações e regras
- PROJECT_CONTROL.md com governança, riscos e próximos passos
- docs/brand.md com identidade e tom do projeto
- docs/information-architecture.md com arquitetura de conteúdo
- docs/roadmap.md com versões planejadas
- docs/content-model.md com modelo de conteúdo
- docs/decisions/0001-project-foundation.md com decisão arquitetural
- infra/hostinger/ com documentação de DNS, deploy, email, redirects e rollback
- content/landing/v0.1.md descrevendo a landing temporária
- scripts/Initialize-HenricoWorksFoundation.ps1
- scripts/Verify-HenricoWorksFoundation.ps1
- .gitignore com padrões de segurança
- Git inicializado localmente
- Projeto registrado no HenricoOPS

### Notes
- Landing atual é versão temporária (Hostinger/Kodee)
- Remoto GitHub pendente de criação
