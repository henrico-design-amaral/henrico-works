# Information Architecture — henrico.works

Última atualização: 2026-07-16

---

## Estrutura publicada

```
henrico.works
├── /                  landing editorial
│   ├── #manifesto
│   ├── #camadas
│   ├── #sobre
│   ├── #estado
│   └── #contato
└── portfolio.henrico.works   portfolio integrado por subdomínio
```

## Rotas planejadas

- `/lab`
- `/notes`
- `/systems`
- `/products`

---

## Seções

### Home

**URL:** `henrico.works/`
**Função:** Apresentação central da identidade e do trabalho.
**Conteúdo esperado:**
- Declaração de posição (headline + subheadline)
- Navegação para seções principais
- Destaques selecionados (portfolio, notas, produtos)
- Frase estrutural e assinatura

---

### Portfolio

**URL:** `https://portfolio.henrico.works/`
**Função:** Cases de trabalho real — projetos entregues, processos documentados, resultados concretos.
**Conteúdo esperado:**
- Cases completos de Petrobras, Ambev e Bayer
- Contexto, processo, decisões, impacto e navegação entre cases
- Repositório e publicação próprios, integrados pela landing principal

**Fonte de verdade:** projeto `Portfolio`, separado de `henrico-works`.

---

### Lab

**URL planejada:** `henrico.works/lab`
**Função:** Experimentos públicos, protótipos, testes de ferramentas e explorações técnicas.
**Conteúdo esperado:**
- Projetos em progresso ou finalizados com caráter experimental
- Pode incluir ferramentas, scripts, interfaces, conceitos
- Honesto sobre o estado (experimento ≠ produto)

---

### Systems

**URL planejada:** `henrico.works/systems`
**Função:** Documentação de sistemas, metodologias e infraestrutura de trabalho.
**Conteúdo esperado:**
- Como o ecossistema operacional funciona
- Metodologias de design e operação
- Frameworks e processos documentados
- Pode incluir referências ao HenricoOPS (sem expor dados internos)

---

### Products

**URL planejada:** `henrico.works/products`
**Função:** Produtos digitais construídos ou em construção.
**Conteúdo esperado:**
- CondoLogPro (futuramente)
- Outros produtos SaaS ou ferramentas
- Status real: beta, produção, ideia ativa
- Links para demos ou repositórios públicos quando disponíveis

---

### Notes

**URL planejada:** `henrico.works/notes`
**Função:** Notas editoriais, reflexões técnicas, textos curtos.
**Conteúdo esperado:**
- Curtos: entre 200–800 palavras
- Tom técnico-editorial
- Sobre design, produto, IA, sistemas, operações
- Sem SEO artificioso — escrita para humanos

---

### About

**URL atual:** `henrico.works/#sobre`
**Função:** Quem é Henrico Amaral, o que faz e como pensa.
**Conteúdo esperado:**
- Posicionamento claro (não é bio de LinkedIn)
- Contexto de trabalho real
- Território de atuação
- O que não faz / o que não é

---

### Contact

**URL atual:** `henrico.works/#contato`
**Função:** Canal de contato direto.
**Conteúdo esperado:**
- E-mail público: `henrico@henrico.works`
- Sem formulários complexos na fase inicial
- Clareza sobre o tipo de trabalho que aceita

---

## Notas de Arquitetura

- A landing é one-page; rotas independentes entram apenas quando houver conteúdo real suficiente.
- O portfolio é a exceção publicada: usa subdomínio e repositório próprios.
- Roadmap de implementação em `docs/roadmap.md`.
- Conteúdo de cada seção documentado em `content/`.
- A estrutura pode expandir, mas o tronco principal deve se manter estável.
