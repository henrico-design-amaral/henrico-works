export type DebtStatus = 'negative' | 'overdue' | 'agreement' | 'review';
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
  updatedAt: '16/09/2026',
  source: 'Banco MCP/Open Finance + Neon henrico-finance + ofertas Serasa anexadas',
  transactionSync: 'active' as const,
  bankStatus: 'Banco MCP ativo com Nubank e C6; snapshot financeiro sincronizado automaticamente.'
};

export const debtSummary = {
  records: 13,
  negative: 9,
  overdue: 2,
  review: 1,
  knownOfferTotal: 21226.69,
  comparableOriginal: 465683.31,
  comparableOffer: 15502.61,
  comparableSavings: 450180.70,
  weightedDiscount: 96.67,
  paid: 0,
  targetDate: '31/12/2026'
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
  { creditor: 'ARC4 Gestão de Ativos', status: 'negative', original: 2053.94, offer: null, discount: 49, priority: 'P2', certainty: 'validar', note: 'SuperSim. Tela mostra até 12× de R$ 148,09; condição à vista precisa ser confirmada.' },
  { creditor: 'Mercado Pago', status: 'overdue', original: 857.77, offer: 386.00, discount: 55, priority: 'P2', certainty: 'confirmado', note: 'Conta atrasada no CPF.' },
  { creditor: 'Creditas', status: 'overdue', original: 276643.50, offer: 3421.79, discount: 98, priority: 'P2', certainty: 'validar', note: 'Oferta agrupa 10 dívidas. Confirmar se o pagamento encerra integralmente todas elas.' },
  { creditor: 'Fatury Protestos e Custos', status: 'review', original: null, offer: 1246.48, discount: 15, priority: 'P3', certainty: 'validar', note: 'Resumo provisório de 9 ofertas. Abrir detalhes para cadastrar cada contrato separadamente.' },
  { creditor: 'Banco Safra', status: 'agreement', original: null, offer: 4477.60, discount: null, priority: 'P2', certainty: 'confirmado', note: 'Acordo confirmado: entrada de R$ 200,00 em 30/09/2026 + 20 parcelas de R$ 213,88, com vencimento informado para todo dia 30. Total contratual: R$ 4.477,60.', agreement: { downPayment: 200, installmentCount: 20, installmentValue: 213.88, totalAgreement: 4477.60, firstDueDate: '30/09/2026', dueDay: 30 } }
];

export const debtComposition = [
  { label: 'Itaú', value: 11694.82, share: 55.09 },
  { label: 'Banco Safra', value: 4477.60, share: 21.09 },
  { label: 'Creditas', value: 3421.79, share: 16.12 },
  { label: 'Fatury', value: 1246.48, share: 5.87 },
  { label: 'Mercado Pago', value: 386.00, share: 1.82 }
];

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
  { title: 'Dívida usa caixa livre', text: 'Pagamento de acordo deve sair do excedente real depois das obrigações correntes e do aporte mínimo da reserva, não de novo crédito caro.' },
  { title: 'Carro só volta ao plano depois', text: 'A decisão do próximo veículo permanece pausada até a casa financeira estar organizada.' }
];

export const actionPlan = [
  { step: '01', title: 'Fechar o inventário', text: 'Safra já está em acordo. Confirmar ARC4, Fatury e a quitação integral das 10 dívidas agrupadas pela Creditas.' },
  { step: '02', title: 'Classificar o fluxo bancário', text: 'Usar categorias do Banco MCP e regras pessoais para reduzir “Outros”, identificar recorrências e separar consumo de transferência.' },
  { step: '03', title: 'Definir caixa livre real', text: 'Separar renda do trabalho, apoio familiar, despesas essenciais, reserva e compromissos para saber quanto pode ir para dívidas.' },
  { step: '04', title: 'Executar a quitação', text: 'Escolher entre limpar negativação primeiro ou capturar os melhores descontos, sem comprometer despesas correntes.' },
  { step: '05', title: 'Consolidar a reserva', text: 'Manter aportes diários de R$ 30–50 até completar a primeira etapa de R$ 3.000, acompanhando saldo e consistência no dashboard.' }
];

export const healthChecks = [
  { label: 'Inventário de dívidas', status: 'parcial', detail: '13 registros; Safra confirmado em acordo e 3 blocos ainda precisam de validação.' },
  { label: 'Fluxo bancário', status: 'ativo', detail: 'Nubank e C6 sincronizados pelo Banco MCP/Open Finance.' },
  { label: 'Orçamento mensal', status: 'ativo', detail: 'Entradas, saídas e categorias já alimentam o dashboard; classificação está em refinamento.' },
  { label: 'Reserva de emergência', status: 'ativa', detail: 'Meta inicial R$ 3.000; aportes-alvo de R$ 30–50 por dia conforme o resultado diário.' },
  { label: 'Compra do carro', status: 'pausada', detail: 'Mantida fora do plano até a estrutura financeira melhorar.' }
];
