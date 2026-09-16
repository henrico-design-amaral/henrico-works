import fs from 'node:fs/promises';
import path from 'node:path';
import {
  categoryFromMcp,
  flattenSearchText,
  matchPersonalRule,
  normalizeRuleText,
} from './finance-rules.mjs';

const apiKey = process.env.MCP_AI_API_KEY?.trim();
const outputPath = path.resolve('src/data/bankSnapshot.generated.json');
const baseUrl = 'https://api.mcp.ai/api/openfinance';
const PAGE_SIZE = 500;
const MAX_TRANSACTION_PAGES = 20;

if (!apiKey) {
  console.log('[finance-sync] MCP_AI_API_KEY ausente. Mantendo snapshot pendente.');
  process.exit(0);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function rawPost(pathname, body = {}, attempt = 0) {
  const response = await fetch(`${baseUrl}/${pathname}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (response.status === 429 && attempt < 4) {
    await sleep(1000 * (attempt + 1));
    return rawPost(pathname, body, attempt + 1);
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`${pathname}: resposta HTTP ${response.status} sem JSON válido`);
  }

  if (!response.ok || payload?.ok === false || payload?.error) {
    const message = payload?.error?.message || payload?.message || `HTTP ${response.status}`;
    throw new Error(`${pathname}: ${message}`);
  }

  return payload?.result ?? payload;
}

async function reportProblem(message, context) {
  try {
    await rawPost('report', { message, context, conversation: [] });
    console.warn(`[finance-sync] problema reportado ao Banco MCP: ${message}`);
  } catch (error) {
    console.warn(`[finance-sync] falha ao reportar problema: ${error.message}`);
  }
}

async function mcp(pathname, body = {}, { reportEmpty = false } = {}) {
  try {
    const result = await rawPost(pathname, body);
    if (reportEmpty) {
      const emptyArray = Array.isArray(result) && result.length === 0;
      const emptyObject = result && typeof result === 'object' && !Array.isArray(result) && Object.keys(result).length === 0;
      if (emptyArray || emptyObject || result == null) {
        await reportProblem(
          `${pathname} retornou resposta vazia`,
          `POST /api/openfinance/${pathname} body=${JSON.stringify(body)}`,
        );
      }
    }
    return result;
  } catch (error) {
    await reportProblem(
      `${pathname} falhou`,
      `POST /api/openfinance/${pathname} body=${JSON.stringify(body)} error=${error.message}`,
    );
    throw error;
  }
}

function listFrom(result, preferredKeys = []) {
  if (Array.isArray(result)) return result;
  for (const key of [...preferredKeys, 'results', 'items', 'data', 'connections', 'accounts', 'transactions', 'bills']) {
    if (Array.isArray(result?.[key])) return result[key];
  }
  return [];
}

function numberFrom(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const compact = value.trim();
    const normalized = compact.includes(',')
      ? compact.replace(/[^0-9,.-]/g, '').replace(/\./g, '').replace(',', '.')
      : compact.replace(/[^0-9.-]/g, '');
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : 0;
  }
  if (value && typeof value === 'object') {
    for (const key of ['amount', 'value', 'current', 'available', 'balance', 'total']) {
      if (key in value) return numberFrom(value[key]);
    }
  }
  return 0;
}

function textFrom(...values) {
  for (const value of values) {
    if (typeof value === 'string' && value.trim()) return value.trim();
    if (value && typeof value === 'object') {
      for (const key of ['name', 'label', 'description', 'title']) {
        if (typeof value[key] === 'string' && value[key].trim()) return value[key].trim();
      }
    }
  }
  return '';
}

function isoDate(value) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
}

function spDateParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
  const parts = Object.fromEntries(formatter.formatToParts(date).map((part) => [part.type, part.value]));
  return { year: parts.year, month: parts.month, day: parts.day };
}

function monthStartString() {
  const { year, month } = spDateParts();
  return `${year}-${month}-01`;
}

function todayString() {
  const { year, month, day } = spDateParts();
  return `${year}-${month}-${day}`;
}

function daysAgoString(days) {
  const date = new Date();
  date.setUTCDate(date.getUTCDate() - days);
  const { year, month, day } = spDateParts(date);
  return `${year}-${month}-${day}`;
}

const norm = normalizeRuleText;

function merchantFallback(haystack) {
  if (['POSTO', 'SHELL', 'IPIRANGA', 'PETROBRAS', 'ALE COMBUSTIVEIS', 'COMBUST'].some((k) => haystack.includes(k))) {
    return { category: 'Combustível', subcategory: 'Abastecimento' };
  }
  if (['IFOOD', 'RESTAUR', 'LANCH', 'PADARIA', 'MERCADO', 'SUPERMERC'].some((k) => haystack.includes(k))) {
    return { category: 'Alimentação' };
  }
  if (['ENEL', 'SABESP', 'ALUGUEL', 'CONDOMINIO', 'VIVO', 'CLARO', 'TIM ', 'INTERNET'].some((k) => haystack.includes(k))) {
    return { category: 'Moradia' };
  }
  if (['FARM', 'DROGA', 'HOSP', 'CLINIC', 'MEDIC', 'LABORATOR', 'ACADEMIA'].some((k) => haystack.includes(k))) {
    return { category: 'Saúde' };
  }
  if (['ESTACION', 'PEDAGIO', 'SEM PARAR', 'CONECTCAR', 'UBER TRIP', '99POP'].some((k) => haystack.includes(k))) {
    return { category: 'Mobilidade' };
  }
  if (['SERASA', 'ACORDO', 'NEGOCIACAO', 'CREDITAS', 'SAFRA', 'FATURY', 'ARC4'].some((k) => haystack.includes(k))) {
    return { category: 'Dívidas' };
  }
  return null;
}

function classifyTransaction(transaction, accountName, rawSearchText = '') {
  const haystack = norm([
    transaction.description,
    transaction.merchant,
    transaction.counterparty,
    transaction.categoryRaw,
    accountName,
    rawSearchText,
  ].filter(Boolean).join(' '));

  const personal = matchPersonalRule(transaction, haystack);
  const providerCategory = categoryFromMcp(transaction.categoryRaw);
  const familySupport = haystack.includes('MARIA DO CARMO');
  const explicitInternal =
    (haystack.includes('TRANSFER') || haystack.includes('PIX')) &&
    ['C6', 'NUBANK'].some((keyword) => haystack.includes(keyword));

  const directWorkSource = [
    ['UBER', ['UBER DO BRASIL', 'PAGAMENTO UBER', 'UBER TECNOLOGIA']],
    ['99', ['99 TECNOLOGIA', '99APP', '99 PAY', '99PAY']],
    ['MotoristaOPS', ['MOTORISTAOPS']],
  ].find(([, keys]) => transaction.direction === 'credit' && keys.some((key) => haystack.includes(key)));

  const workIncome = Boolean(personal?.workIncome || directWorkSource);
  const workSource = personal?.workSource || directWorkSource?.[0] || '';
  const assetTransfer = Boolean(personal?.assetTransfer || providerCategory?.assetTransfer);
  const cardPayment = Boolean(
    personal?.cardPayment ||
    providerCategory?.cardPayment ||
    ['PAGAMENTO DE FATURA', 'PAGAMENTO FATURA', 'CREDIT CARD PAYMENT', 'CARD PAYMENT'].some((key) => haystack.includes(key))
  );

  let category = 'Outros';
  let subcategory = '';
  let confidence = 'fallback';
  let classificationSource = 'fallback';

  if (explicitInternal) {
    category = 'Transferência interna';
    subcategory = 'Entre contas próprias';
    confidence = 'high';
    classificationSource = 'explicit-transfer';
  } else if (familySupport) {
    category = 'Apoio familiar';
    confidence = 'confirmed';
    classificationSource = 'family-rule';
  } else if (personal) {
    category = personal.category;
    subcategory = personal.subcategory || '';
    confidence = personal.confidence || 'confirmed';
    classificationSource = personal.classificationSource;
  } else if (workIncome) {
    category = 'Receita de trabalho';
    subcategory = workSource;
    confidence = 'high';
    classificationSource = 'work-source';
  } else if (providerCategory) {
    category = providerCategory.category;
    subcategory = providerCategory.subcategory || '';
    confidence = providerCategory.confidence || 'provider';
    classificationSource = providerCategory.classificationSource;
  } else {
    const fallback = merchantFallback(haystack);
    if (fallback) {
      category = fallback.category;
      subcategory = fallback.subcategory || '';
      confidence = 'medium';
      classificationSource = 'merchant-fallback';
    } else if (transaction.direction === 'credit') {
      category = 'Outras entradas';
      classificationSource = 'unclassified-credit';
    }
  }

  if (cardPayment) {
    category = 'Pagamento de cartão';
    subcategory = 'Fatura';
    confidence = providerCategory ? 'provider' : 'high';
    classificationSource = providerCategory?.classificationSource || 'card-payment-rule';
  }

  return {
    familySupport,
    internalTransfer: explicitInternal,
    assetTransfer,
    workIncome,
    workSource,
    cardPayment,
    category,
    subcategory,
    confidence,
    classificationSource,
  };
}

function normalizeConnection(raw) {
  return {
    itemId: textFrom(raw.item_id, raw.itemId, raw.id),
    connectorId: textFrom(raw.connector_id, raw.connectorId),
    connectorName: textFrom(raw.connector_name, raw.connectorName, raw.name) || 'Banco conectado',
    status: textFrom(raw.status) || 'UNKNOWN',
  };
}

function normalizeAccount(raw, connection) {
  const id = textFrom(raw.account_id, raw.id, raw.external_id, raw.externalId);
  const type = norm(textFrom(raw.type, raw.account_type, raw.accountType, raw.subtype));
  const institution = textFrom(raw.bank, raw.institution, raw.connector, raw.provider, raw.bank_name) || connection.connectorName || 'Instituição';
  const name = textFrom(raw.name, raw.display_name, raw.account_name, raw.marketingName) || (type.includes('CREDIT') ? 'Cartão' : 'Conta');
  const balance = numberFrom(raw.balance ?? raw.current_balance ?? raw.currentBalance ?? raw.available_balance);
  return {
    id,
    itemId: connection.itemId,
    institution,
    name,
    type: type.includes('CREDIT') ? 'CREDIT' : 'BANK',
    balance,
    currency: textFrom(raw.currency, raw.currencyCode) || 'BRL',
  };
}

function normalizeTransaction(raw, account) {
  const rawAmount = numberFrom(raw.amount ?? raw.value ?? raw.transaction_amount);
  const rawType = norm(textFrom(raw.type, raw.direction, raw.credit_debit_indicator, raw.creditDebitIndicator));
  let direction;
  if (rawType.includes('CREDIT') || rawType.includes('ENTRADA')) direction = 'credit';
  else if (rawType.includes('DEBIT') || rawType.includes('SAIDA')) direction = 'debit';
  else direction = rawAmount >= 0 ? 'credit' : 'debit';

  const amount = Math.abs(rawAmount);
  const description = textFrom(raw.description, raw.name, raw.memo, raw.title) || 'Movimentação';
  const merchant = textFrom(raw.merchant_name, raw.merchantName, raw.merchant);
  const counterparty = textFrom(raw.counterparty_name, raw.counterpartyName, raw.counterparty);
  const date = isoDate(raw.date ?? raw.occurred_at ?? raw.occurredAt ?? raw.timestamp ?? raw.datetime ?? raw.purchaseDate);
  const categoryRaw = flattenSearchText(raw.category ?? raw.category_name ?? raw.categoryName ?? raw.categories ?? '');
  const rawSearchText = flattenSearchText(raw);
  const transaction = {
    id: textFrom(raw.transaction_id, raw.id, raw.external_id, raw.externalId),
    date,
    description,
    merchant,
    counterparty,
    amount,
    direction,
    categoryRaw,
    accountId: account.id,
    account: `${account.institution} · ${account.name}`,
    accountType: account.type,
    institution: account.institution,
    rawSearchText,
  };
  return { ...transaction, ...classifyTransaction(transaction, account.name, rawSearchText) };
}

function isTransferLike(item) {
  const text = norm(`${item.description} ${item.merchant} ${item.counterparty} ${item.categoryRaw}`);
  return text.includes('TRANSFER') || text.includes('PIX');
}

function reconcileInternalTransfers(transactions) {
  const bank = transactions.filter((item) => item.accountType === 'BANK');
  const debits = bank.filter((item) => item.direction === 'debit' && !item.internalTransfer && !item.assetTransfer && isTransferLike(item));
  const credits = bank.filter((item) => item.direction === 'credit' && !item.internalTransfer && !item.assetTransfer && isTransferLike(item));
  const used = new Set();

  for (const credit of credits) {
    const creditTime = new Date(credit.date || 0).getTime();
    let best = null;
    let bestDelta = Number.POSITIVE_INFINITY;
    for (const debit of debits) {
      if (used.has(debit)) continue;
      if (debit.accountId === credit.accountId) continue;
      if (Math.abs(debit.amount - credit.amount) > 0.01) continue;
      const debitTime = new Date(debit.date || 0).getTime();
      const delta = Math.abs(creditTime - debitTime);
      if (delta > 36 * 60 * 60 * 1000) continue;
      if (delta < bestDelta) {
        best = debit;
        bestDelta = delta;
      }
    }
    if (!best) continue;
    used.add(best);
    for (const item of [credit, best]) {
      item.internalTransfer = true;
      item.assetTransfer = false;
      item.familySupport = false;
      item.workIncome = false;
      item.workSource = '';
      item.category = 'Transferência interna';
      item.subcategory = 'Entre contas próprias';
      item.confidence = 'high';
      item.classificationSource = 'cross-account-reconciliation';
    }
  }
  return transactions;
}

function isCurrentMonth(iso) {
  if (!iso) return false;
  const { year, month } = spDateParts(new Date(iso));
  const current = spDateParts();
  return year === current.year && month === current.month;
}

function aggregate(transactions, predicate) {
  return transactions.filter(predicate).reduce((sum, item) => sum + item.amount, 0);
}

async function fetchAccountsForConnection(connection) {
  const result = await mcp('accounts/list', { item: connection.itemId || connection.connectorId || connection.connectorName });
  const accounts = listFrom(result, ['accounts']).map((raw) => normalizeAccount(raw, connection)).filter((account) => account.id);
  if (!accounts.length) {
    await reportProblem(
      'accounts/list não retornou contas para uma conexão ativa',
      `connection=${connection.connectorName} item=${connection.itemId || connection.connectorId}`,
    );
  }
  return accounts;
}

async function hydrateBalances(accounts) {
  const ids = accounts.filter((account) => account.type === 'BANK').map((account) => account.id).filter(Boolean);
  if (!ids.length) return accounts;

  for (let start = 0; start < ids.length; start += 50) {
    const batch = ids.slice(start, start + 50);
    const result = await mcp('accounts/balance', { account_ids: batch });
    const rows = listFrom(result, ['accounts', 'balances']);
    const byId = new Map(rows.map((row) => [textFrom(row.account_id, row.id), numberFrom(row.balance ?? row.current_balance ?? row.available_balance ?? row)]));
    for (const account of accounts) {
      if (byId.has(account.id)) account.balance = byId.get(account.id);
    }
    await sleep(550);
  }
  return accounts;
}

async function fetchTransactions(account) {
  if (!account.id) return [];
  const all = [];
  for (let page = 1; page <= MAX_TRANSACTION_PAGES; page += 1) {
    const result = await mcp('transactions/list', {
      account_id: account.id,
      from: daysAgoString(90),
      to: todayString(),
      page,
      page_size: PAGE_SIZE,
      detail: 'rich',
    });
    const rows = listFrom(result, ['transactions']);
    all.push(...rows.map((raw) => normalizeTransaction(raw, account)));
    if (rows.length < PAGE_SIZE) break;
    await sleep(550);
  }
  return all;
}

async function fetchOpenBill(account) {
  if (account.type !== 'CREDIT' || !account.id) return 0;
  try {
    const result = await mcp('credit-card-bills/list', { account_id: account.id, page: 1, page_size: 100 });
    const bills = listFrom(result, ['bills']);
    if (!bills.length) return 0;
    const open = bills.filter((bill) => {
      const status = norm(textFrom(bill.payment_status, bill.paymentStatus, bill.status, bill.state));
      return !status.includes('PAID') && !status.includes('PAGO');
    });
    return (open.length ? open : bills.slice(0, 1)).reduce((sum, bill) => sum + Math.abs(numberFrom(bill.total_amount ?? bill.totalAmount ?? bill.amount ?? bill.balance)), 0);
  } catch (error) {
    console.warn(`[finance-sync] fatura ${account.name}: ${error.message}`);
    return 0;
  }
}

async function main() {
  const warnings = [];
  let providerStatus = null;
  try {
    providerStatus = await mcp('provider/status', {});
  } catch (error) {
    warnings.push(`Provider status: ${error.message}`);
  }

  const connectionResult = await mcp('connections/list', {}, { reportEmpty: true });
  const connections = listFrom(connectionResult, ['connections']).map(normalizeConnection).filter((connection) => connection.itemId || connection.connectorId || connection.connectorName);

  if (!connections.length) {
    await reportProblem('connections/list não retornou bancos conectados', 'Esperava pelo menos uma conexão Open Finance ativa para o dashboard financeiro.');
    throw new Error('Nenhuma conexão bancária encontrada no Banco MCP.');
  }

  const connectionStatuses = [];
  for (const connection of connections) {
    try {
      const status = await mcp('connections/status', { item: connection.itemId || connection.connectorId || connection.connectorName });
      connectionStatuses.push({ ...connection, detail: status });
    } catch (error) {
      warnings.push(`Status ${connection.connectorName}: ${error.message}`);
      connectionStatuses.push(connection);
    }
    await sleep(550);
  }

  const accounts = [];
  for (const connection of connections) {
    try {
      accounts.push(...await fetchAccountsForConnection(connection));
    } catch (error) {
      warnings.push(`Contas ${connection.connectorName}: ${error.message}`);
    }
    await sleep(550);
  }

  await hydrateBalances(accounts);

  const transactions = [];
  let openCardBills = 0;

  for (const account of accounts) {
    try {
      transactions.push(...await fetchTransactions(account));
    } catch (error) {
      warnings.push(`Transações ${account.institution}/${account.name}: ${error.message}`);
    }
    openCardBills += await fetchOpenBill(account);
    await sleep(550);
  }

  reconcileInternalTransfers(transactions);
  transactions.sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
  const month = transactions.filter((item) => isCurrentMonth(item.date));
  const bankMonth = month.filter((item) => item.accountType === 'BANK');

  const monthInflows = aggregate(bankMonth, (item) => item.direction === 'credit' && !item.internalTransfer && !item.assetTransfer);
  const monthOutflows = aggregate(bankMonth, (item) => item.direction === 'debit' && !item.internalTransfer && !item.assetTransfer);
  const workIncome = aggregate(bankMonth, (item) => item.direction === 'credit' && item.workIncome && !item.internalTransfer && !item.assetTransfer);
  const familySupport = aggregate(bankMonth, (item) => item.direction === 'credit' && item.familySupport && !item.internalTransfer && !item.assetTransfer);
  const internalTransfers = aggregate(bankMonth, (item) => item.direction === 'credit' && item.internalTransfer);
  const reserveContributions = aggregate(bankMonth, (item) => item.direction === 'debit' && item.assetTransfer && item.category === 'Reserva');
  const bankBalanceTotal = accounts.filter((account) => account.type === 'BANK').reduce((sum, account) => sum + account.balance, 0);

  const incomeMap = new Map([
    ['Receita de trabalho', workIncome],
    ['Apoio familiar', familySupport],
    ['Outras entradas', aggregate(bankMonth, (item) => item.direction === 'credit' && !item.internalTransfer && !item.assetTransfer && !item.workIncome && !item.familySupport)],
    ['Transferências próprias', internalTransfers],
  ]);

  // Consumo: despesas debitadas diretamente da conta + compras no cartão.
  // Transferências entre contas, aportes em patrimônio e pagamento de fatura não entram novamente no consumo.
  const spendingTransactions = month.filter((item) => {
    if (item.internalTransfer || item.assetTransfer) return false;
    if (item.direction !== 'debit') return false;
    if (item.accountType === 'CREDIT') return true;
    return !item.cardPayment;
  });

  const expenseMap = new Map();
  for (const item of spendingTransactions) {
    expenseMap.set(item.category, (expenseMap.get(item.category) || 0) + item.amount);
  }
  const spendingTotal = spendingTransactions.reduce((sum, item) => sum + item.amount, 0);
  const unclassifiedExpenses = spendingTransactions
    .filter((item) => item.category === 'Outros')
    .reduce((sum, item) => sum + item.amount, 0);

  const snapshot = {
    status: 'ok',
    generatedAt: new Date().toISOString(),
    period: { from: daysAgoString(90), to: todayString(), monthFrom: monthStartString() },
    providerStatus,
    connections: connectionStatuses.map(({ itemId, ...safe }) => safe),
    summary: {
      bankBalanceTotal,
      openCardBills,
      monthInflows,
      monthOutflows,
      monthNet: monthInflows - monthOutflows,
      workIncome,
      familySupport,
      internalTransfers,
      reserveContributions,
      spendingTotal,
      unclassifiedExpenses,
    },
    incomeBySource: [...incomeMap.entries()].map(([label, value]) => ({ label, value })),
    expensesByCategory: [...expenseMap.entries()]
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value),
    accounts: accounts.map(({ id, itemId, ...safe }) => safe),
    transactionsRecent: transactions.slice(0, 120).map((item) => ({
      date: item.date,
      description: item.description,
      merchant: item.merchant || item.counterparty || '',
      amount: item.amount,
      direction: item.direction,
      category: item.category,
      subcategory: item.subcategory,
      confidence: item.confidence,
      classificationSource: item.classificationSource,
      workSource: item.workSource,
      cardPayment: item.cardPayment,
      assetTransfer: item.assetTransfer,
      account: item.account,
      accountType: item.accountType,
      internalTransfer: item.internalTransfer,
      familySupport: item.familySupport,
      workIncome: item.workIncome,
    })),
    warnings,
  };

  await fs.writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(`[finance-sync] ${connections.length} conexões, ${accounts.length} contas, ${transactions.length} transações, snapshot atualizado.`);
}

main().catch(async (error) => {
  console.error(`[finance-sync] ${error.message}`);
  process.exitCode = 1;
});
