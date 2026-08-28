# Ecosystem Refresh — 2026-08-28

## Objetivo

Atualizar o henrico.works para refletir a arquitetura oficial do ecossistema após a consolidação da família de produtos OPS.

## Arquitetura pública oficial

A estrutura pública passa a ser simples e deliberada:

1. **henrico.works** — base pública do ecossistema.
2. **HenricoOPS** — infraestrutura operacional interna: contexto, memória, agentes, governança, gates, referências, versionamento e continuidade entre ferramentas.
3. **MotoristaOPS** — produto + serviço para motorista particular, com landing pública e dashboard operacional.
4. **CondoLogOPS** — produto condominial que unifica a frente de marketing e a aplicação operacional anteriormente tratadas como CondoLogPro e CondoLogProApp.
5. **PersonalTrainerOPS** — evolução nominal e estrutural do antigo PersonalOps.
6. **Portfolio** — prova profissional e de repertório, fora da família de produtos OPS.

## Decisões de nomenclatura

- `CondoLogPro` passa a se chamar **CondoLogOPS**.
- `PersonalOps` passa a se chamar **PersonalTrainerOPS**.
- `LavaPro` fica **pausado indefinidamente** e deixa de ser apresentado como produto do ecossistema.

## Família de produtos

A família pública de produtos passa a ter somente três integrantes:

- **MotoristaOPS**
- **CondoLogOPS**
- **PersonalTrainerOPS**

Todos seguem a mesma lógica de marca: o sufixo `OPS` indica que o produto organiza operação, rotina, decisão e evidência — não apenas interface.

## MotoristaOPS

MotoristaOPS permanece como sistema de produto + serviço com duas superfícies complementares:

- `www.motoristaops.com.br`: presença pública, marca, serviços, confiança e conversão.
- `dashboard.motoristaops.com.br`: operação, fechamento, corridas, receita, custos, previsão, trânsito, contexto, importações e inteligência operacional.

O bloco também registra a ligação entre Google Sheets, pipeline de dados, branch `live-data` e dashboard publicado.

## CondoLogOPS

A nova arquitetura de marca unifica duas superfícies sob um único produto:

- **marketing/presença pública**: Astro/static;
- **aplicação operacional**: Next.js + TypeScript + Prisma + PostgreSQL/Supabase.

O produto continua cobrindo o fluxo operacional de receber, identificar, associar, notificar, retirar e manter evidência.

## PersonalTrainerOPS

PersonalTrainerOPS herda a base funcional do PersonalOps e passa a operar sob a família OPS. A direção atual preserva agenda, foco, hábitos, energia, progresso e revisão, com refinamento de produto posterior.

## Metodologia integrada

`henrico-agent-os` permanece fora do catálogo público/canônico como projeto. Sua função segue absorvida como metodologia integrada ao HenricoOPS.

## Direção visual

- base dark/grafite + dourado preservada;
- grid editorial e assimétrico;
- maior espaçamento vertical e separação de níveis;
- hierarquia explícita entre base, infraestrutura, produtos e prova profissional;
- cores semânticas usadas como sinal, não como decoração;
- responsividade reorganizada para tablet e mobile.

## Governança

Mudança implementada em branch dedicada, sujeita a Astro check/build, revisão via PR e validação de publicação antes do fechamento.
