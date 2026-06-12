# Information Architecture — henrico.works

Última atualização: 2026-06-12

---

## Estrutura de Navegação

```
henrico.works
├── Home
├── Portfolio
├── Lab
├── Systems
├── Products
├── Notes
├── About
└── Contact
```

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

**URL:** `henrico.works/portfolio`
**Função:** Cases de trabalho real — projetos entregues, processos documentados, resultados concretos.
**Conteúdo esperado:**
- Cards de cases com categoria, contexto, solução e resultado
- Filtros por área (design, produto, sistemas, IA)
- Sem lorem ipsum — apenas trabalho real ou declaração de ausência

---

### Lab

**URL:** `henrico.works/lab`
**Função:** Experimentos públicos, protótipos, testes de ferramentas e explorações técnicas.
**Conteúdo esperado:**
- Projetos em progresso ou finalizados com caráter experimental
- Pode incluir ferramentas, scripts, interfaces, conceitos
- Honesto sobre o estado (experimento ≠ produto)

---

### Systems

**URL:** `henrico.works/systems`
**Função:** Documentação de sistemas, metodologias e infraestrutura de trabalho.
**Conteúdo esperado:**
- Como o ecossistema operacional funciona
- Metodologias de design e operação
- Frameworks e processos documentados
- Pode incluir referências ao HenricoOPS (sem expor dados internos)

---

### Products

**URL:** `henrico.works/products`
**Função:** Produtos digitais construídos ou em construção.
**Conteúdo esperado:**
- CondoLogPro (futuramente)
- Outros produtos SaaS ou ferramentas
- Status real: beta, produção, ideia ativa
- Links para demos ou repositórios públicos quando disponíveis

---

### Notes

**URL:** `henrico.works/notes`
**Função:** Notas editoriais, reflexões técnicas, textos curtos.
**Conteúdo esperado:**
- Curtos: entre 200–800 palavras
- Tom técnico-editorial
- Sobre design, produto, IA, sistemas, operações
- Sem SEO artificioso — escrita para humanos

---

### About

**URL:** `henrico.works/about`
**Função:** Quem é Henrico Amaral, o que faz e como pensa.
**Conteúdo esperado:**
- Posicionamento claro (não é bio de LinkedIn)
- Contexto de trabalho real
- Território de atuação
- O que não faz / o que não é

---

### Contact

**URL:** `henrico.works/contact`
**Função:** Canal de contato direto.
**Conteúdo esperado:**
- E-mail público: `henrico@henrico.works`
- Sem formulários complexos na fase inicial
- Clareza sobre o tipo de trabalho que aceita

---

## Notas de Arquitetura

- Cada seção é independente — pode ser desenvolvida em fases separadas.
- Roadmap de implementação em `docs/roadmap.md`.
- Conteúdo de cada seção documentado em `content/`.
- A estrutura pode expandir, mas o tronco principal deve se manter estável.
