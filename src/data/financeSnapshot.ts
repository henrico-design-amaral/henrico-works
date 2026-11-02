export type DebtStatus = 'negative' | 'overdue' | 'agreement' | 'review' | 'paid';
export type Priority = 'P1' | 'P2' | 'P3';

export type DebtItem = {
  creditor: string;
  status: DebtStatus;
  original: number | null;
  offer: number | null;
  discount: number | null;
  priority: Priority;
  certainty: 'confirmado' | 'validar';
  note: string;
  paidAmount?: number;
  paidAt?: string;
  agreement?: {
    downPayment: number;
    installmentCount: number;
    installmentValue: number;
    totalAgreement: number;
    firstDueDate: string;
    dueDay: number;
  };
};

export const snapshotMeta = {
  updatedAt: '29/09/2026',
  source: 'Banco MCP/Open Finance + Neon henrico-finance + ofertas Serasa anexadas',
  transactionSync: 'active' as const,
  bankStatus: 'Banco MCP ativo com Nubank e C6; snapshot financeiro sincronizado automaticamente.'
};

export const debtSummary = {
  records: 14,
  negative: 8,
  overdue: 1,
  review: 1,
  knownOfferTotal: 34497.38,
  comparableOriginal: 465683.31,
  comparableOffer: 15502.61,
  comparableSavings: 450180.70,
  weightedDiscount: 96.67,
  paid: 3801.58,
  cashPaidByUser: 379.79,
  familyFundedSettlement: 3421.79,
  settledDebts: 2,
  settledSavings: 273637.84,
  targetDate: '31/12/2026',
  agreements: 3,
  contractedAgreementsTotal: 33215.15,
  nextAgreementDueDate: '30/09/2026',
  nextAgreementDueTotal: 441.55
};

export const debts: DebtItem[] = [
  { creditor: 'Itaú', status: 'negative', original: 5369.44, offer: 259.35, discount: 95, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'Itaú', status: 'negative', original: 7878.91, offer: 402.62, discount: 94, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'Itaú', status: 'negative', original: 14581.14, offer: 680.94, discount: 95, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'Itaú', status: 'negative', original: 30120.24, offer: 1388.54, discount: 95, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'Itaú', status: 'negative', original: 31040.84, offer: 1430.98, discount: 95, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'Itaú', status: 'negative', original: 34737.29, offer: 1594.43, discount: 95, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'Itaú', status: 'negative', original: 46130.02, offer: 2117.37, discount: 95, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'Itaú', status: 'negative', original: 18324.16, offer: 3820.59, discount: 79, priority: 'P1', certainty: 'confirmado', note: 'Oferta negativada exibida no Serasa.' },
  { creditor: 'ARC4 Gestão de Ativos', status: 'agreement', original: 2053.94, offer: 1652.75, discount: 12.2, priority: 'P2', certainty: 'confirmado', paidAmount: 150.25, paidAt: '29/09/2026', note: 'Acordo confirmado: 12× de R$ 150,25. Parcela 1/12 paga em 29/09/2026; restam 11 parcelas, todo dia 05. Total do acordo: R$ 1.803,00; saldo remanescente: R$ 1.652,75.' },
  { creditor: 'Mercado Pago', status: 'overdue', original: 857.77, offer: 386.00, discount: 55, priority: 'P2', certainty: 'confirmado', note: 'Conta atrasada no CPF.' },
  { creditor: 'Creditas', status: 'paid', original: 276643.50, offer: 3421.79, discount: 98, priority: 'P2', certainty: 'confirmado', paidAmount: 3421.79, paidAt: '29/09/2026', note: 'Quitação confirmada por R$ 3.421,79 em 3× no cartão de crédito do pai. A mãe será responsável pelo pagamento da fatura; portanto, não entra como dívida de cartão nem como saída do caixa pessoal do Henrico.' },
  { creditor: 'Fatury Protestos e Custos', status: 'review', original: null, offer: 1246.48, discount: 15, priority: 'P3', certainty: 'validar', note: 'Resumo provisório de 9 ofertas. Abrir detalhes para cadastrar cada contrato separadamente.' },
  { creditor: 'Banco Safra', status: 'agreement', original: null, offer: 4277.60, discount: null, priority: 'P2', certainty: 'confirmado', paidAmount: 200, paidAt: '28/09/2026', note: 'Acordo ativo. Entrada de R$ 200,00 paga em 28/09/2026; restam 20 parcelas de R$ 213,88. Saldo contratual remanescente: R$ 4.277,60.', agreement: { downPayment: 200, installmentCount: 20, installmentValue: 213.88, totalAgreement: 4477.60, firstDueDate: '30/09/2026', dueDay: 30 } },
  { creditor: 'Crefaz', status: 'paid', original: 445.67, offer: 29.54, discount: 94, priority: 'P3', certainty: 'confirmado', paidAmount: 29.54, paidAt: '28/09/2026', note: 'Quitada em 28/09/2026 por R$ 29,54. Economia de R$ 416,13; desconto efetivo aproximado de 93,4% (oferta informada como 94%).' }
];

export const debtAgreements = [
  {
    creditor: 'Banco Safra',
    status: 'active',
    downPayment: 200,
    installmentCount: 20,
    installmentValue: 213.88,
    totalAgreement: 4477.60,
    firstDueDate: '30/09/2026',
    dueDay: 30,
    estimatedEnd: 'mai/2028',
    downPaymentPaidAt: '28/09/2026',
    paidToDate: 200,
    remainingAmount: 4277.60,
    nextPaymentDate: '30/10/2026',
    nextPaymentAmount: 213.88,
    note: 'Entrada de R$ 200,00 paga antecipadamente em 28/09/2026. Restam 20 parcelas mensais de R$ 213,88. Para meses sem dia 30, seguir a data efetiva prevista no contrato.'
  },
  {
    creditor: 'ARC4 Gestão de Ativos',
    status: 'active',
    downPayment: 150.25,
    installmentCount: 12,
    installmentValue: 150.25,
    totalAgreement: 1803.00,
    firstDueDate: '29/09/2026',
    dueDay: 5,
    estimatedEnd: 'ago/2027',
    downPaymentPaidAt: '29/09/2026',
    paidToDate: 150.25,
    remainingAmount: 1652.75,
    nextPaymentDate: '05/10/2026',
    nextPaymentAmount: 150.25,
    note: 'Parcela 1/12 de R$ 150,25 paga em 29/09/2026. Restam 11 parcelas de R$ 150,25, com vencimento todo dia 05.'
  },
  {
    creditor: 'Itaú',
    status: 'active',
    downPayment: 441.55,
    installmentCount: 60,
    installmentValue: 441.55,
    totalAgreement: 26934.55,
    firstDueDate: '30/09/2026',
    dueDay: 30,
    estimatedEnd: 'set/2031',
    downPaymentPaidAt: null,
    paidToDate: 0,
    remainingAmount: 26934.55,
    nextPaymentDate: '30/09/2026',
    nextPaymentAmount: 441.55,
    note: 'Entrada de R$ 441,55 ainda pendente para 30/09/2026. Depois, 60 parcelas mensais de R$ 441,55. As ofertas antigas do Itaú permanecem no inventário como histórico até confirmarmos formalmente o escopo do acordo.'
  }
] as const;

export const debtPaymentSummary = {
  nextDueDate: '30/09/2026',
  nextDueTotal: 441.55,
  nextDueDetail: 'Itaú · entrada R$ 441,55',
  combinedMonthlyAfterEntry: 805.68,
  combinedMonthlyUntil: 'ago/2027',
  monthlyAfterArc4: 655.43,
  monthlyAfterArc4Until: 'mai/2028',
  itauMonthlyAfterSafra: 441.55,
  totalContracted: 33215.15,
  activeAgreementsRemaining: 32864.90,
  paidToDate: 350.25,
  note: 'Itaú e Safra vencem no dia 30; ARC4 vence no dia 05. Em meses sem dia 30, usar a data prevista no contrato; o dashboard não presume automaticamente o dia útil anterior ou seguinte.'
};

export const debtPayments = [
  { creditor: 'Banco Safra', date: '28/09/2026', amount: 200, kind: 'Entrada de acordo', status: 'confirmado' },
  { creditor: 'Crefaz', date: '28/09/2026', amount: 29.54, kind: 'Quitação integral', status: 'confirmado', original: 445.67, savings: 416.13 },
  { creditor: 'ARC4 Gestão de Ativos', date: '29/09/2026', amount: 150.25, kind: 'Parcela 1/12 do acordo', status: 'confirmado' },
  { creditor: 'Creditas', date: '29/09/2026', amount: 3421.79, kind: 'Quitação integral · 3× no cartão do pai', status: 'confirmado', funding: 'Família · mãe pagará o cartão do pai', affectsPersonalCashflow: false, original: 276643.50, savings: 273221.71 }
] as const;

export const debtComposition = [
  { label: 'Itaú', value: 26934.55, share: 78.08 },
  { label: 'Banco Safra', value: 4277.60, share: 12.40 },
  { label: 'ARC4', value: 1652.75, share: 4.79 },
  { label: 'Fatury', value: 1246.48, share: 3.61 },
  { label: 'Mercado Pago', value: 386.00, share: 1.12 }
];

export const operationalDataSources = [
  {
    provider: 'Uber Driver',
    label: 'Histórico de corridas e ganhos',
    url: 'https://drivers.uber.com/earnings/activities',
    access: 'autenticado',
    status: 'parcial',
    verifiedRange: '26/10/2026–02/11/2026',
    detail: 'Fonte canônica operacional da Uber. A página autenticada expõe eventos por semana com categoria, data/hora, ganho e link individual da corrida.',
    validation: 'Histórico completo ainda não validado: no modo atual de chat o navegador permite leitura da aba aberta, mas não permite trocar o intervalo de datas nem acionar Carregar mais.'
  }
] as const;

export const moneyInChannels = [
  { label: 'Receita de trabalho', detail: 'Uber, 99, particular e outros serviços', value: null },
  { label: 'Apoio familiar', detail: 'Depósitos familiares identificados separadamente', value: null },
  { label: 'Transferências próprias', detail: 'C6 ↔ Nubank: não contam como renda', value: null }
];

export const moneyOutCategories = [
  { label: 'Moradia', value: null },
  { label: 'Combustível', value: null },
  { label: 'Alimentação', value: null },
  { label: 'Saúde', value: null },
  { label: 'Mobilidade', value: null },
  { label: 'Veículo / operação', value: null },
  { label: 'Assinaturas', value: null },
  { label: 'Cuidados pessoais', value: null },
  { label: 'Dívidas', value: null },
  { label: 'Outros', value: null }
];

export const financialRules = [
  { title: 'Renda não é movimentação', text: 'Transferência entre contas próprias não aumenta patrimônio e não pode inflar a receita.' },
  { title: 'Apoio familiar fica separado', text: 'Ajuda da família entra no caixa, mas não é confundida com renda gerada pelo trabalho.' },
  { title: 'Reserva não é gasto', text: 'Aporte na reserva de emergência é transferência para patrimônio. Meta inicial: R$ 3.000, com R$ 30–50 por dia conforme o resultado do trabalho.' },
  { title: 'Acordo vence antes do caixa livre', text: 'Safra e ARC4 já tiveram o primeiro pagamento. Para 30/09/2026, reservar R$ 441,55 para a entrada do Itaú. Depois, enquanto os três acordos estiverem ativos, o compromisso mensal é R$ 805,68.' },
  { title: 'Ajuda familiar não vira despesa pessoal', text: 'A quitação da Creditas foi feita em 3× no cartão do pai e será paga pela mãe. A dívida do Henrico está quitada, mas R$ 3.421,79 não entra como saída do caixa pessoal nem como fatura própria.' },
  { title: 'Dívida usa caixa livre', text: 'Quitações extras devem sair do excedente real depois das obrigações correntes, faturas, acordos ativos e aporte mínimo da reserva, não de novo crédito caro.' },
  { title: 'Carro só volta ao plano depois', text: 'A decisão do próximo veículo permanece pausada até a casa financeira estar organizada.' }
];

export const actionPlan = [
  { step: '01', title: 'Proteger os acordos ativos', text: 'Safra e ARC4 já tiveram o primeiro pagamento. Reservar R$ 441,55 para a entrada do Itaú em 30/09/2026. Em outubro, os três acordos somam R$ 805,68 no mês.' },
  { step: '02', title: 'Classificar o fluxo bancário', text: 'Usar categorias do Banco MCP e regras pessoais para reduzir “Outros”, identificar recorrências e separar consumo de transferência.' },
  { step: '03', title: 'Definir caixa livre real', text: 'Separar renda do trabalho, apoio familiar, despesas essenciais, reserva e compromissos para saber quanto pode ir para dívidas.' },
  { step: '04', title: 'Executar a quitação', text: 'Escolher entre limpar negativação primeiro ou capturar os melhores descontos, sem comprometer despesas correntes.' },
  { step: '05', title: 'Consolidar a reserva', text: 'Manter aportes diários de R$ 30–50 até completar a primeira etapa de R$ 3.000, acompanhando saldo e consistência no dashboard.' }
];

export const healthChecks = [
  { label: 'Inventário de dívidas', status: 'parcial', detail: '14 registros; 3 acordos ativos (Safra, Itaú e ARC4) e 2 dívidas quitadas (Crefaz e Creditas). Fatury ainda exige validação; ofertas antigas do Itaú ficam preservadas como histórico.' },
  { label: 'Fluxo bancário', status: 'ativo', detail: 'Nubank e C6 sincronizados pelo Banco MCP/Open Finance.' },
  { label: 'Orçamento mensal', status: 'ativo', detail: 'Entradas, saídas e categorias já alimentam o dashboard; classificação está em refinamento.' },
  { label: 'Reserva de emergência', status: 'ativa', detail: 'Meta inicial R$ 3.000; aportes-alvo de R$ 30–50 por dia conforme o resultado diário.' },
  { label: 'Compra do carro', status: 'pausada', detail: 'Mantida fora do plano até a estrutura financeira melhorar.' }
];
