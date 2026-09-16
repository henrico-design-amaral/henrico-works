import fs from 'node:fs/promises';
import path from 'node:path';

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
  const internalTransfer =
    haystack.includes('TRANSFER') && ['C6', 'NUBANK'].some((keyword) => haystack.includes(keyword));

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
    },
    incomeBySource: [...incomeMap.entries()].map(([label, value]) => ({ label, value })),
    expensesByCategory: [...expenseMap.entries()]
      .map(([label, value]) => ({ label, value }))
      .sort((a, b) => b.value - a.value),
    accounts: accounts.map(({ id, itemId, ...safe }) => safe),
    transactionsRecent: transactions.slice(0, 80).map((item) => ({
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
  console.log(`[finance-sync] ${connections.length} conexões, ${accounts.length} contas, ${transactions.length} transações, snapshot atualizado.`);
}

main().catch(async (error) => {
  console.error(`[finance-sync] ${error.message}`);
  process.exitCode = 1;
});
