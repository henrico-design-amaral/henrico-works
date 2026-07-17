# Roadmap — henrico.works

Última atualização: 2026-07-16

---

## Princípio de Evolução

Cada versão resolve um problema real antes de avançar.
Nenhuma versão vai para produção sem validação completa.
Não existe "v1.0" sem todas as fases anteriores funcionando.

---

## v0.1 — Landing Temporária

**Status:** concluído e substituído pela v0.2
**Hospedagem histórica:** Hostinger / Kodee (builder visual)
**Domínio:** henrico.works

**O que é:**
Landing criada no builder da Hostinger como solução temporária enquanto a versão versionada em código não está pronta.

**Limitações:**
- Não versionada via Git
- Não tem controle de deploy auditável
- Depende do builder Kodee para edição

**Critério de saída:** Landing v0.2 aprovada e deployada.

---

## v0.2 — Landing Versionada em Código

**Status:** concluído em 2026-06-12
**Resultado:** repositório GitHub ativo, stack Astro definida e deploy Hostinger conectado a `main`

**O que entrega:**
- Landing em HTML/CSS (stack a definir)
- Código versionado e auditável
- Deploy controlado e reversível
- Commit e push via protocolo hcommit
- Evidência registrada no HenricoOPS

**Critério de saída:** Deploy bem-sucedido + rollback testado.

---

## v0.3 — Portfolio Integrado *(atual)*

**Status:** concluído em 2026-07-16
**Dependência:** v0.2 completo + portfolio publicado com cases reais

**O que entrega:**
- Integração da landing com `https://portfolio.henrico.works/`
- Cases publicados de Petrobras, Ambev e Bayer
- Acesso ao portfolio no bloco de camadas e no rodapé
- Repositório Portfolio preservado como fonte dos cases

**Critério de saída:** portfolio acessível pela landing e 3 cases publicados.

**Decisão:** a integração usa subdomínio; não há cópia dos cases para uma rota interna.

---

## v0.4 — Lab *(próximo)*

**Status:** próximo marco
**Dependência:** v0.3 completo

**O que entrega:**
- Seção `/lab` com experimentos publicados
- Mínimo: 2 itens no lab
- Declaração honesta de status (experimento ≠ produto)

**Critério de saída:** 2 itens publicados.

---

## v0.5 — Notes

**Status:** planejado
**Dependência:** v0.4 completo

**O que entrega:**
- Seção `/notes` com notas editoriais
- Mínimo: 3 notas publicadas
- Sistema de listagem simples (sem CMS na fase inicial)

**Critério de saída:** 3 notas publicadas.

---

## v0.6 — Systems

**Status:** planejado
**Dependência:** v0.5 completo

**O que entrega:**
- Seção `/systems` com documentação pública de metodologia
- Referência ao ecossistema operacional (sem expor dados internos do HenricoOPS)

**Critério de saída:** Seção publicada com conteúdo inicial.

---

## v0.7 — Products

**Status:** planejado
**Dependência:** v0.6 completo + decisão sobre produtos a expor

**O que entrega:**
- Seção `/products` com produtos digitais
- CondoLogPro como primeiro produto (se aprovado para exposição pública)
- Status real de cada produto

**Critério de saída:** Seção publicada com ao menos 1 produto.

---

## Backlog Pós-v0.7

- Integração de analytics respeitosa (sem rastreamento invasivo)
- Sistema de notas com suporte a feed RSS
- About e Contact completos
- SEO estruturado (Open Graph, meta tags)
- Dark mode padrão com opção light
- Performance: Lighthouse > 90 em todas as métricas
