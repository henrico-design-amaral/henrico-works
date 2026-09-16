import fs from 'node:fs/promises';
import path from 'node:path';

const apiKey = process.env.MCP_AI_API_KEY?.trim();
const outputPath = path.resolve('src/data/bankSnapshot.generated.json');
const baseUrl = 'https://api.mcp.ai/api/openfinance';

if (!apiKey) {
  console.log('[finance-sync] MCP_AI_API_KEY ausente. Mantendo snapshot pendente.');
  process.exit(0);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function mcp(pathname, body = {}, attempt = 0) {
  const response = await fetch(`${baseUrl}/${pathname}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  if (response.status === 429 && attempt < 4) {
    await sleep(900 * (attempt + 1));
    return mcp(pathname, body, attempt + 1);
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

function listFrom(result, preferredKeys = []) {
  if (Array.isArray(result)) return result;
  for (const key of [...preferredKeys, 'results', 'items', 'data', 'accounts', 'transactions', 'bills']) {
    if (Array.isArray(result?.[key])) return result[key];
  }
  return [];
}

function numberFrom(value) {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const normalized = value.replace(/[^0-9,.-]/g, '').replace(',', '.');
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

const norm = (value) => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();

function classifyTransaction(transaction, accountName) {
  const haystack = norm([
    transaction.description,
    transaction.merchant,
    transaction.counterparty,
    transaction.categoryRaw,
    accountName,
  ].filter(Boolean).join(' '));

  const familySupport = haystack.includes('MARIA DO CARMO');
  const ownTransferKeywords = ['C6', 'NUBANK'];
  const internalTransfer =
    haystack.includes('TRANSFER') && ownTransferKeywords.some((keyword) => haystack.includes(keyword));

  const workIncome =
    transaction.direction === 'credit' &&
    ['UBER', '99 TECNOLOGIA', '99APP', 'MOTORISTAOPS', 'PAGAMENTO UBER'].some((keyword) => haystack.includes(keyword));

  let category = 'Outros';
  if (internalTransfer) category = 'Transferência interna';
  else if (familySupport) category = 'Apoio familiar';
  else if (workIncome) category = 'Receita de trabalho';
  else if (['POSTO', 'SHELL', 'IPIRANGA', 'PETROBRAS', 'ALE COMBUSTIVEIS', 'COMBUST'].some((k) => haystack.includes(k))) category = 'Combustível';
  else if (['IFOOD', 'RESTAUR', 'LANCH', 'PADARIA', 'MERCADO', 'SUPERMERC'].some((k) => haystack.includes(k))) category = 'Alimentação';
  else if (['ENEL', 'SABESP', 'ALUGUEL', 'CONDOMINIO', 'VIVO', 'CLARO', 'TIM ', 'INTERNET'].some((k) => haystack.includes(k))) category = 'Casa';
  else if (['FARM', 'DROGA', 'HOSP', 'CLINIC', 'MEDIC', 'LABORATOR', 'ACADEMIA'].some((k) => haystack.includes(k))) category = 'Saúde';
  else if (['ESTACION', 'PEDAGIO', 'SEM PARAR', 'CONECTCAR', 'UBER TRIP', '99POP'].some((k) => haystack.includes(k))) category = 'Mobilidade';
  else if (['SERASA', 'ACORDO', 'NEGOCIACAO', 'CREDITAS', 'SAFRA', 'FATURY', 'ARC4'].some((k) => haystack.includes(k))) category = 'Dívidas';
  else if (transaction.direction === 'credit') category = 'Outras entradas';

  return { familySupport, internalTransfer, workIncome, category };
}

function normalizeAccount(raw) {
  const id = textFrom(raw.account_id, raw.id, raw.external_id, raw.externalId);
  const type = norm(textFrom(raw.type, raw.account_type, raw.accountType, raw.subtype));
  const institution = textFrom(raw.bank, raw.institution, raw.connector, raw.provider, raw.bank_name) || 'Instituição';
  const name = textFrom(raw.name, raw.display_name, raw.account_name, raw.marketingName) || (type.includes('CREDIT') ? 'Cartão' : 'Conta');
  const balance = numberFrom(raw.balance ?? raw.current_balance ?? raw.currentBalance ?? raw.available_balance);
  return {
    id,
    itemId: textFrom(raw.item_id, raw.itemId, raw.connector_id, raw.connectorId),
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
  const direction = rawType.includes('CREDIT') || rawType.includes('ENTRADA') || rawAmount > 0 ? 'credit' : 'debit';
  const amount = Math.abs(rawAmount);
  const description = textFrom(raw.description, raw.name, raw.memo, raw.title) || 'Movimentação';
  const merchant = textFrom(raw.merchant_name, raw.merchantName, raw.merchant);
  const counterparty = textFrom(raw.counterparty_name, raw.counterpartyName, raw.counterparty);
  const date = isoDate(raw.date ?? raw.occurred_at ?? raw.occurredAt ?? raw.timestamp ?? raw.datetime);
  const transaction = {
    id: textFrom(raw.transaction_id, raw.id, raw.external_id, raw.externalId),
    date,
    description,
    merchant,
    counterparty,
    amount,
    direction,
    categoryRaw: textFrom(raw.category, raw.category_name, raw.categoryName),
    accountId: account.id,
    account: `${account.institution} · ${account.name}`,
  };
  return { ...transaction, ...classifyTransaction(transaction, account.name) };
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

async function fetchTransactions(account) {
  if (!account.id) return [];
  const result = await mcp('transactions/list', {
    account_id: account.id,
    from: daysAgoString(90),
    to: todayString(),
  });
  return listFrom(result, ['transactions']).map((raw) => normalizeTransaction(raw, account));
}

async function fetchOpenBill(account) {
  if (account.type !== 'CREDIT' || !account.id) return 0;
  try {
    const result = await mcp('credit-card-bills/list', { account_id: account.id });
    const bills = listFrom(result, ['bills']);
    if (!bills.length) return 0;
    const open = bills.filter((bill) => {
      const status = norm(textFrom(bill.status, bill.state));
      return !status.includes('PAID') && !status.includes('PAGO');
    });
    return (open.length ? open : bills.slice(0, 1)).reduce((sum, bill) => sum + Math.abs(numberFrom(bill.total_amount ?? bill.totalAmount ?? bill.amount)), 0);
  } catch (error) {
    console.warn(`[finance-sync] fatura ${account.name}: ${error.message}`);
    return 0;
  }
}

async function main() {
  const warnings = [];
  const accountResult = await mcp('accounts/list', {});
  const accounts = listFrom(accountResult, ['accounts']).map(normalizeAccount).filter((account) => account.id);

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

  transactions.sort((a, b) => new Date(b.date || 0).getTime() - new Date(a.date || 0).getTime());
  const month = transactions.filter((item) => isCurrentMonth(item.date));

  const monthInflows = aggregate(month, (item) => item.direction === 'credit' && !item.internalTransfer);
  const monthOutflows = aggregate(month, (item) => item.direction === 'debit' && !item.internalTransfer);
  const workIncome = aggregate(month, (item) => item.direction === 'credit' && item.workIncome);
  const familySupport = aggregate(month, (item) => item.direction === 'credit' && item.familySupport);
  const internalTransfers = aggregate(month, (item) => item.internalTransfer);
  const bankBalanceTotal = accounts.filter((account) => account.type === 'BANK').reduce((sum, account) => sum + account.balance, 0);

  const incomeMap = new Map([
    ['Receita de trabalho', workIncome],
    ['Apoio familiar', familySupport],
    ['Outras entradas', aggregate(month, (item) => item.direction === 'credit' && !item.internalTransfer && !item.workIncome && !item.familySupport)],
    ['Transferências próprias', internalTransfers],
  ]);

  const expenseMap = new Map();
  for (const item of month.filter((row) => row.direction === 'debit' && !row.internalTransfer)) {
    expenseMap.set(item.category, (expenseMap.get(item.category) || 0) + item.amount);
  }

  const snapshot = {
    status: 'ok',
    generatedAt: new Date().toISOString(),
    period: { from: daysAgoString(90), to: todayString(), monthFrom: monthStartString() },
    summary: {
      bankBalanceTotal,
      openCardBills,
      monthInflows,
      monthOutflows,
      monthNet: monthInflows - monthOutflows,
      workIncome,
      familySupport,
      internalTransfers,
    },
    incomeBySource: [...incomeMap.entries()].map(([label, value]) => ({ label, value })),
    expensesByCategory: [...expenseMap.entries()]
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value),
    accounts: accounts.map(({ id, itemId, ...safe }) => safe),
    transactionsRecent: transactions.slice(0, 60).map((item) => ({
      date: item.date,
      description: item.description,
      merchant: item.merchant || item.counterparty || '',
      amount: item.amount,
      direction: item.direction,
      category: item.category,
      account: item.account,
      internalTransfer: item.internalTransfer,
      familySupport: item.familySupport,
      workIncome: item.workIncome,
    })),
    warnings,
  };

  await fs.writeFile(outputPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(`[finance-sync] ${accounts.length} contas, ${transactions.length} transações, snapshot atualizado.`);
}

main().catch(async (error) => {
  console.error(`[finance-sync] ${error.message}`);
  process.exitCode = 1;
});
