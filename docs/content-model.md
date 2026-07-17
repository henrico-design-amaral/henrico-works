# Content Model — henrico.works

Última atualização: 2026-07-16

---

## Princípio

Todo conteúdo em `henrico.works` é baseado em trabalho real.
Sem lorem ipsum. Sem placeholder permanente. Sem promessa sem evidência.

---

## Tipos de Conteúdo

### Case (Portfolio)

**Fonte de verdade:** projeto `Portfolio` (repositório separado)
**Publicação:** `https://portfolio.henrico.works/`
**Integração em henrico.works:** links editoriais no bloco de camadas e no rodapé
**Reserva local:** `content/portfolio/` pode guardar metadados de integração futuros, mas não duplica os cases publicados

O schema abaixo continua como referência se uma camada local de indexação for criada:

**Formato previsto:** Markdown (`.md`)
**Campos obrigatórios:**
- `title`: Nome do projeto
- `category`: Área (product design, IA, sistemas, operações)
- `status`: entregue | em andamento | legado
- `context`: O problema real que existia
- `solution`: O que foi feito
- `result`: O que mudou
- `year`: Ano de execução

**Campos opcionais:**
- `client`: Cliente ou contexto (pode ser omitido)
- `tools`: Ferramentas utilizadas
- `images`: Capturas, protótipos, referências visuais
- `link`: URL pública (se aplicável)

---

### Nota (Notes)

**Local:** `content/notes/`
**Formato:** Markdown (`.md`)
**Tamanho:** 200–800 palavras
**Campos obrigatórios:**
- `title`: Título direto
- `date`: Data de publicação
- `slug`: Identificador único para URL
- `summary`: 1–2 frases descrevendo o conteúdo

**Tom:** técnico-editorial. Frases curtas. Sem padding.

---

### Experimento (Lab)

**Local:** `content/lab/`
**Formato:** Markdown (`.md`) ou pasta com arquivos
**Campos obrigatórios:**
- `title`: Nome do experimento
- `status`: em progresso | concluído | arquivado
- `goal`: O que estava sendo explorado
- `findings`: O que foi encontrado (pode ser "inconclusivo")
- `date`: Data de início

---

### Sistema ou Metodologia (Systems)

**Local:** `content/systems/`
**Formato:** Markdown (`.md`)
**Campos obrigatórios:**
- `title`: Nome do sistema ou metodologia
- `description`: O que resolve
- `structure`: Como funciona (pode ser um diagrama textual)
- `status`: ativo | experimental | legado

---

### Produto (Products)

**Local:** `content/products/`
**Formato:** Markdown (`.md`)
**Campos obrigatórios:**
- `title`: Nome do produto
- `tagline`: Frase de posicionamento
- `status`: beta | produção | ideia ativa | descontinuado
- `description`: O que faz e para quem
- `tech`: Stack técnica (se relevante e público)

**Campos opcionais:**
- `url`: URL do produto
- `repo`: Repositório público (se aplicável)
- `launch`: Data de lançamento

---

## Regras de Conteúdo

1. **Nenhum conteúdo fictício em produção.** Placeholders são permitidos apenas em arquivos de rascunho dentro de `content/`.
2. **Datas reais.** Nunca datas aproximadas ou inventadas.
3. **Links externos só se funcionarem.** Verificar antes de publicar.
4. **Imagens com alt text sempre.** Acessibilidade não é opcional.
5. **Conteúdo em PT-BR como padrão.** Inglês como exceção documentada.

---

## Estrutura de Arquivos por Seção

```
content/
├── landing/
│   └── v0.1.md              # Registro histórico da landing temporária
├── portfolio/
│   └── [integração].md     # Metadados futuros; cases vivem no projeto Portfolio
├── lab/
│   └── [slug-do-exp].md     # Um arquivo por experimento
├── systems/
│   └── [slug-do-sistema].md # Um arquivo por sistema
├── products/
│   └── [slug-do-produto].md # Um arquivo por produto
└── notes/
    └── YYYY-MM-DD-[slug].md # Um arquivo por nota
```
