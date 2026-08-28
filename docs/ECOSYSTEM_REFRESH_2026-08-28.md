# Ecosystem Refresh — 2026-08-28

## Objetivo

Atualizar o henrico.works para refletir o estado canônico atual do ecossistema e melhorar a hierarquia visual da landing pública.

## Arquitetura pública

A página passa a distinguir quatro níveis:

1. **HenricoOPS** — núcleo operacional: contexto, memória, agentes, governança, gates, referências, versionamento e continuidade entre ferramentas.
2. **Projetos canônicos** — henrico.works, Portfolio, MotoristaOPS, CondoLogPro, CondoLogProApp, PersonalOps e LavaPro em standby.
3. **Operating lanes** — Vida em Revisão, LinkedIn / Repositioning, Uber Materials e Tool Radar.
4. **Estado operacional** — leitura compacta do papel e status atual de cada frente.

## MotoristaOPS

MotoristaOPS passa a ser apresentado como um sistema de produto + serviço com duas superfícies complementares:

- `www.motoristaops.com.br`: presença pública, marca, serviços, confiança e conversão.
- `dashboard.motoristaops.com.br`: operação, fechamento, corridas, receita, custos, previsão, trânsito, contexto, importações e inteligência operacional.

O bloco também registra a ligação entre Google Sheets, pipeline de dados, branch `live-data` e dashboard publicado.

## CondoLogPro

A arquitetura agora deixa explícita a separação entre:

- `CondoLogPro`: site de marketing em Astro/static.
- `CondoLogProApp`: aplicação operacional em Next.js + TypeScript + Prisma + PostgreSQL/Supabase.

## Metodologia integrada

`henrico-agent-os` deixa de aparecer como projeto público/canônico. Sua função é tratada como metodologia integrada ao HenricoOPS.

## Direção visual

- preservação da base dark/grafite + dourado do henrico.works;
- grid mais editorial e menos uniforme;
- maior espaçamento vertical e melhor separação de níveis de informação;
- cards com densidade proporcional à importância e complexidade de cada projeto;
- cores semânticas usadas como sinal, não como decoração;
- responsividade reorganizada para tablet e mobile;
- novo mapa de sistema com HenricoOPS no centro da hierarquia conceitual.

## Governança

Mudança implementada em branch dedicada, sujeita a Astro check/build, revisão via PR e validação de publicação antes do fechamento.
