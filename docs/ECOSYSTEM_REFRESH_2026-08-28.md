# Ecosystem Refresh — 2026-08-28

## Objetivo

Atualizar o henrico.works para refletir a arquitetura oficial do ecossistema após a consolidação da família de produtos OPS.

## Arquitetura pública oficial

A estrutura pública passa a ser simples e deliberada:

1. **henrico.works** — base pública do ecossistema.
2. **HenricoOPS** — infraestrutura operacional interna: contexto, memória, agentes, governança, gates, referências, versionamento e continuidade entre ferramentas.
3. **MotoristaOPS** — produto + serviço para motorista particular, com landing pública e dashboard operacional.
4. **CondoLogOPS** — produto condominial que unifica a frente de marketing e a aplicação operacional anteriormente tratadas como CondoLogPro e CondoLogProApp.
5. **PersonalTrainerOPS** — evolução nominal e estrutural do antigo PersonalOps, com autoridade funcional em `henrico-design-amaral/personalops:PRODUCT.md`.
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

Todos seguem a mesma lógica de marca: o sufixo `OPS` indica que o produto organiza uma operação real — não apenas interface.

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

A autoridade funcional é `henrico-design-amaral/personalops:PRODUCT.md`.

PersonalTrainerOPS é uma plataforma SaaS para a operação de personal trainers/professores com seus alunos. Não é gestor de vida, produtividade pessoal, hábitos, foco ou energia.

Papéis canônicos:

- **Admin da plataforma**: administra profissionais, biblioteca global, métricas agregadas e operação da plataforma.
- **Professor / Personal Trainer**: administra o próprio workspace, alunos, prescrição de treinos, frequência, progresso, feedbacks e financeiro.
- **Aluno**: acessa o próprio portal autenticado, semana de treino, execução, histórico e feedback.

Núcleo público correto do produto:

- gestão de alunos;
- biblioteca e prescrição de treinos;
- execução assistida;
- frequência, adesão, progresso e histórico;
- feedback pós-treino;
- perfil e evolução do aluno;
- financeiro do workspace do professor;
- portal autenticado do aluno.

Qualquer referência anterior a “agenda, foco, hábitos, energia, revisão” como tese de PersonalTrainerOPS é considerada falsa e deve ser removida, não reutilizada nem promovida como contexto.

## Metodologia integrada

`henrico-agent-os` permanece fora do catálogo público/canônico como projeto. Sua função segue absorvida como metodologia integrada ao HenricoOPS.

## Direção visual

- Pearl Shadow permanece como identidade visual canônica;
- a página deve mostrar produto e operação, não apenas descrevê-los;
- composição precisa variar por função e conteúdo, evitando repetir a mesma estrutura seção após seção;
- hierarquia explícita entre base, infraestrutura, produtos e prova profissional;
- visualizações e componentes só entram quando representam fatos funcionais reais;
- responsividade é recomposta para tablet e mobile, não apenas reduzida.

## Governança

Mudança implementada em branch dedicada, sujeita a Astro check/build, revisão via PR, Visual QA renderizado e validação de publicação antes do fechamento.
