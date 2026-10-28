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
