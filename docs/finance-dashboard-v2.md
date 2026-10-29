# Financeiro v2 — consolidação visual e segurança

Status: **PR em validação; não publicado**. Superfície planejada: \`https://henrico.works/dashboard/\`.

## Condomínio Vale dos Pinheiros: conciliação confirmada em 28/10/2026

A referência privada é `ops/finance/vale-dos-pinheiros-reconciliation-2026.json`, jamais embutida no HTML público nem nos assets de `public/`.

**Pagamentos bancários de 28/09/2026**: três débitos ao beneficiário identificado, num total de **R$ 1.306,40**:

| Pagamento confirmado no extrato | Valor | Natureza informada pelo titular |
|---|---:|---|
| 28/09/2026 | R$ 504,62 | Mensalidade normal do condomínio (maior valor) |
| 28/09/2026 | R$ 359,35 | Parcela do acordo que permanece no calendário de outubro (menor valor) |
| 28/09/2026 | R$ 442,43 | Segundo acordo do período anterior, não previsto na composição relatada para outubro |

A classificação acima é confirmada pelo titular; **a competência efetiva de cada boleto permanece não verificada**. Data de débito não prova o mês a que se refere a obrigação.

- Em setembro, havia uma mensalidade normal e duas parcelas de acordo.
- Em outubro, o titular informou uma mensalidade normal e **apenas um** acordo.
- Como parâmetro histórico, **R$ 504,62 + R$ 359,35 = R$ 863,97** se os valores das duas obrigações remanescentes permanecerem iguais. Esse total **não é boleto nem obrigação atual verificada**.
- Comparando os valores observados em 28/09 com esse cenário condicional, a diferença seria de **R$ 442,43**. Não tratar esse valor como economia efetivamente realizada sem dados de outubro.
- Não há prova bancária nominal de quitação das obrigações de outubro nas contas consultadas até 28/10. Tampouco é possível declarar atraso com base nisso.
- Uma parcela não mais prevista no calendário **não demonstra que seu acordo foi extinto, liquidado ou quitado**.

**Modelagem**: contabilizar mensalidade e acordos separadamente em `Moradia / Condomínio / mensalidade normal` e `Moradia / Condomínio / parcela de acordo`. A classificação específica de 28/09 usa **beneficiário + data + valor**, não heurística de valores para meses futuros. Quando faltar correspondência completa, exibir `Condomínio Vale dos Pinheiros · tipo a conciliar`.

O importador privado do dashboard aceita `housingSchedule` no snapshot consolidado ou `type: housing_obligation_reconciliation` diretamente. Quando os pagamentos importados incluírem `paymentType`, a interface exibirá cada valor com sua finalidade, sem tratar setembro como competência confirmada. Com apenas o arquivo de obrigações, não inventar saldos ou fluxo bancário.

## Autoridades de dados

1. Banco MCP / Open Finance: lançamentos POSTED, saldos, beneficiário, datas e metadados bancários.
2. Decisões expressas pelo titular: finalidade de despesas quando o extrato não comprova a natureza (ex.: aluguel e PPF).
3. Orçamento aprovado e contratos: previsão de obrigação, competência, vencimento e montante.
4. Conciliação: só exibir **quitado** quando uma obrigação estiver vinculada a uma confirmação bancária compatível em data, valor, beneficiário e competência. Uma transferência para um terceiro não é, por si só, prova de quitação de uma conta específica.
5. Lançamentos sem beneficiário identificável (PIX / intermediadores) ficam com rótulo **Revisar**, nunca assumidos automaticamente.

### Categoria de cada lançamento

- Consumo conta corrente: \`accountType=BANK\` e \`direction=debit\`, excetuando \`internalTransfer\`, \`assetTransfer\` e \`cardPayment\`.
- Consumo de cartão: \`accountType=CREDIT\` e \`direction=credit\` no conector; os \`CREDIT/DEBIT\` de pagamento devem ser excluídos do consumo.
- Entrada de Uber ou 99 só quando identificada; depósitos não equivalem a faturamento de viagens.
- Dinheiro convertido do limite do cartão não é receita de trabalho nem transferência interna; é financiamento.
- Transferências próprias exigem evidência de mesma titularidade, valores e contas distintas; não basta valor coincidente.
- A fatura aberta só existe como número oficial quando o próprio banco fornece documento do ciclo aberto. \`PENDING\` agregado pode conter parcelas futuras.

## API privada: não disponível nesta etapa

O site atual é compilado por Astro como HTML estático. \`noindex\` não restringe quem pode abrir a URL. A antiga rota incluía o snapshot financeiro diretamente no HTML estático.

A v2 **não importa JSON financeiro em tempo de compilação**, não contém credenciais e oferece importação local apenas em memória. Ela não persiste valores financeiros no navegador. Fechar ou recarregar a aba descarta o snapshot e as classificações não exportadas.

Estado da infraestrutura em 28/10/2026: Neon Auth ativo em \`henrico-finance\`; tabela \`transactions\` sem registros; Data API não provisionada. Para substituição **definitiva e sincronizada entre dispositivos**, faltam ingestão privada do Banco, autorização do proprietário, RLS, API com sessão verificada e QA de acesso. Não publicar extrato em páginas abertas.

### Esquema de importação privada, versão inicial

\`\`\`json
{
  "generatedAt": "2026-10-28T14:00:00Z",
  "accounts": [{"institution": "Instituição", "name": "Conta", "type": "BANK", "balance": 0}],
  "transactions": [
    {
      "id": "external-unique-id",
      "date": "2026-10-28",
      "account": "Instituição · Conta",
      "accountType": "BANK",
      "description": "Descrição bancária",
      "merchant": "Favorecido identificado",
      "amount": -10.5,
      "direction": "debit",
      "category": "Alimentação",
      "internalTransfer": false,
      "assetTransfer": false,
      "cardPayment": false
    }
  ],
  "budget": [{"month": "2026-10", "category": "Alimentação", "name": "Alimentação", "plannedAmount": 500}],
  "obligations": [
    {"name": "Conta de exemplo", "category": "Moradia", "amount": 100, "dueDate": "2026-10-30", "status": "review", "paymentConfirmed": false}
  ],
  "bills": [{"bank": "Banco", "dueDate": "2026-11-09", "totalAmount": 0, "status": "unknown"}],
  "loans": [{"name": "Contrato", "outstandingBalance": 0}]
}
\`\`\`

A v2 também aceita \`transactionsRecent\` do antigo snapshot do Banco, sinalizando **cobertura parcial** quando o extrato completo não está presente. **Atenção:** não escrever esse JSON em \`public/\` ou no código da página.

## Fluxos funcionais

- Visão geral: saldo, repasses, consumo de conta/cartão e fluxo líquido.
- Fluxos: barras por fonte/categoria, evolução diária e orçamento previsto × realizado por competência.
- Compromissos: status confirmado/revisão/previsão, calendário e inclusão temporária nesta sessão.
- Operação: Uber, 99, custos do carro, com limitação de lucro por ausência de dados de corridas.
- Contas: saldos bancários, cartões, faturas e empréstimos quando constarem do arquivo importado.
- Extrato: pesquisa por descrição/favorecido, filtros, categoria revisável, paginação e exportação local das correções.
- Segurança: transparência da fonte e cobertura, sem telemetria de PII.

## Gate de publicação

1. \`npm run test\` com verificação de sintaxe do script web e casos de classificação, cartão sem dupla contagem e ausência de dados no template.
2. \`npm run check\` e \`npm run build\` em CI.
3. Teste visual em 320px, 390px, 768px, 1024px, 1440px; teclado, contraste, rótulos e barras com rolagem horizontal local.
4. Auditoria de artefato \`dist/dashboard/index.html\` sem extratos, saldos pessoais, nomes de favorecidos ou outros identificadores privados.
5. Integração autenticada testada em ambiente protegido antes de substituir a interface operacional permanente.
6. Após gates e merge, confirmar deploy e verificar online a rota. Merge de PR **não é** prova de publicação por si só.

Não alterar as outras rotas, repositórios ou contas externas como consequência automática desta implementação.

## Auditoria do briefing FINANCE_DASHBOARD_V2 — 29/10/2026

**Escopo:** henrico-design-amaral/henrico-works, PR #45, branch feat/finance-dashboard-v2-secure-20261028, rota /dashboard/. O briefing não autoriza deployment, merge, alteração de saldos, reclassificações bancárias ou novas credenciais.

### Fase 0 — inventário e risco P0

- A rota legada em main ainda importa financeSnapshot e bankSnapshot.generated.json durante a compilação Astro estática. **Bloqueio P0 para publicação de informação sensível.** noindex e referrer não são controle de acesso.
- A V2 mantém cifras privadas fora do HTML e importa JSON somente por interação local. Essa arquitetura não é um aplicativo autenticado, nem efetua sincronização bancária.
- A rota V2 usa src/styles/finance-v2.css e public/scripts/finance-v2.js, e não carrega os antigos arquivos finance-dashboard.css, finance-control.css e finance-dashboard-kpi-fix.css. Componentes Astro históricos permanecem preservados.
- O PowerShell enviado é um inicializador de briefing/branch/CLI, não é a UI e não foi executado. A implementação foi realizada diretamente no GitHub.
- Nenhum dado bancário real, credencial, snapshot privado ou saldo pessoal foi incorporado a fixtures de desenvolvimento.

### Fases 1–2 — implementação controlada

| Necessidade | Implementação na branch |
|---|---|
| Situação financeira | Cabeçalho compacto Visão financeira, quatro KPIs bancários, faixa complementar de trabalho, compromissos, próximo vencimento e caixa livre confirmado |
| Classificação contábil | Movimento bancário bruto separado de trabalho; transferências próprias não viram renda; pagamento de cartão não duplica consumo |
| Qualidade da fonte | Estado local, parcial/desatualizado, atualização da origem, ausência explícita de dados; nunca transformar valor desconhecido em zero |
| Próximos passos | Até três alertas derivados da fonte; agenda filtrável para 7/30 dias, sem presumir quitação ou inadimplência |
| Gráficos | Barras por categoria com participação calculada; evolução diária e tabela de dados acessível; série gráfica requer dois ou mais dias |
| Interação | Importação e limpeza local, filtro mensal funcional, categorias revisáveis, menu mobile colapsável e ocultação apenas visual de valores |
| Arquitetura | Componentes Astro FinanceCommandKpis e FinanceDecisionCenter; estilos dedicados; JS de cálculo separado da marca |
| Escopo | Percentuais de caixinhas e outros fatos operacionais do MotoristaOPS não foram inseridos no financeiro pessoal |

### Fase 3 — validação

- npm run test inclui os testes de regras existentes e regressões com DOM e transações **inteiramente sintéticos**: fluxos brutos versus trabalho, cartão, períodos, dados parciais, privacidade visual, saldos ausentes, compromissos manuais e vencimentos.
- GitHub Actions Validate Astro e QA Build Artifact executam npm run test, npm run check e npm run build. A conclusão válida precisa ser a do commit HEAD da branch, não de commit intermediário.
- **QA visual automatizado concluído em branch:** workflow Finance V2 Visual QA (Synthetic Only), execução 40968010291, aprovado em 360/390/768/1024/1440 px; 10 capturas PNG sintéticas, importação local, controles de privacidade, menu mobile, filtro de vencimentos, preferências de motion e ausência de overflow horizontal/erros JS. A primeira dobra foi inspecionada visualmente nas capturas desktop 1440 e mobile 390/360. **Ainda pendentes** auditoria manual aprofundada de contraste WCAG AA, leitura por tecnologia assistiva e aceitação de uso em dispositivo real.
- **Backend autenticado pendente:** ingestão privada, autorização por proprietário, sessão validada e isolamento da API continuam bloqueadores de uma versão com dados vivos.
- Não houve publicação, merge, edição do Banco MCP nem movimentação financeira neste trabalho.

### Fase 4 — gate de publicação

1. Confirmar ausência de PII e dados privados no artefato dist/dashboard/index.html e nos scripts distribuídos.
2. Conferir manualmente a primeira dobra, responsividade 360–1440 px, contraste, teclado, estados vazios e partial source com fixture sintética.
3. Validar que Caixa livre confirmado só é exibido mediante entrada explícita de liquidez confirmada na fonte local; nunca inventar caixa a partir do saldo bancário ou de caixinhas.
4. Não confundir máscara visual de privacidade com autenticação. A sincronização contínua só pode ser proposta após segurança server-side comprovada.
5. Não realizar merge ou deploy antes de concluir QA visual, a resolução do risco P0 e aprovação do operador.
