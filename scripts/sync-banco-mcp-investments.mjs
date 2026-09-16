import fs from 'node:fs/promises';
import path from 'node:path';

const apiKey = process.env.MCP_AI_API_KEY?.trim();
const snapshotPath = path.resolve('src/data/bankSnapshot.generated.json');
const baseUrl = 'https://api.mcp.ai/api/openfinance';

if (!apiKey) {
  console.log('[finance-investments] MCP_AI_API_KEY ausente. Pulando investimentos.');
  process.exit(0);
}

const norm = (value) => String(value ?? '')
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toUpperCase();

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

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
    for (const key of ['amount', 'value', 'current', 'gross', 'net', 'balance', 'total', 'currentValue', 'current_value']) {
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

function listFrom(result, keys = []) {
  if (Array.isArray(result)) return result;
  for (const key of [...keys, 'investments', 'positions', 'items', 'data', 'results']) {
    if (Array.isArray(result?.[key])) return result[key];
  }
  return [];
}

async function post(pathname, body = {}) {
  const response = await fetch(`${baseUrl}/${pathname}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  const payload = await response.json();
  if (!response.ok || payload?.ok === false || payload?.error) {
    const message = payload?.error?.message || payload?.message || `HTTP ${response.status}`;
    throw new Error(`${pathname}: ${message}`);
  }
  return payload?.result ?? payload;
}

function normalizeInvestment(raw, connection) {
  const id = textFrom(raw.investment_id, raw.id, raw.external_id, raw.externalId);
  const name = textFrom(
    raw.name,
    raw.product_name,
    raw.productName,
    raw.asset_name,
    raw.assetName,
    raw.security_name,
    raw.securityName,
    raw.description,
  ) || 'Investimento';
  const issuer = textFrom(raw.issuer, raw.institution, raw.provider, raw.custodian);
  const type = textFrom(raw.type, raw.investment_type, raw.investmentType, raw.product_type, raw.productType) || 'OTHER';
  const value = numberFrom(
    raw.current_value ??
    raw.currentValue ??
    raw.net_value ??
    raw.netValue ??
    raw.gross_value ??
    raw.grossValue ??
    raw.balance ??
    raw.amount ??
    raw.value
  );
  const search = norm(JSON.stringify({ name, issuer, type, raw }));
  const emergencyCandidate = ['RESERVA DE EMERGENCIA', 'RESERVA EMERGENCIA', 'EMERGENCIA', 'CAIXINHA'].some((key) => search.includes(key));
  return {
    id,
    institution: connection.connectorName,
    name,
    issuer,
    type,
    value,
    emergencyCandidate,
  };
}

async function fetchInvestmentMovements(position) {
  if (!position.id) return [];
  try {
    const result = await post('investments/transactions/list', {
      investment_id: position.id,
      page: 1,
      page_size: 500,
    });
    const rows = listFrom(result, ['transactions', 'movements']);
    return rows.map((raw) => ({
      date: textFrom(raw.date, raw.occurred_at, raw.occurredAt, raw.timestamp),
      type: textFrom(raw.type, raw.transaction_type, raw.transactionType),
      amount: Math.abs(numberFrom(raw.amount ?? raw.value ?? raw.net_amount ?? raw.netAmount)),
      description: textFrom(raw.description, raw.name, raw.memo),
    }));
  } catch (error) {
    console.warn(`[finance-investments] movimentações ${position.name}: ${error.message}`);
    return [];
  }
}

async function main() {
  const snapshot = JSON.parse(await fs.readFile(snapshotPath, 'utf8'));
  if (snapshot.status !== 'ok') {
    console.log('[finance-investments] snapshot bancário ainda não está pronto.');
    return;
  }

  const positions = [];
  for (const connection of snapshot.connections || []) {
    const item = connection.connectorId || connection.connectorName;
    if (!item) continue;
    try {
      const result = await post('investments/list', { item, page: 1, page_size: 500 });
      const rows = listFrom(result, ['investments', 'positions']);
      positions.push(...rows.map((raw) => normalizeInvestment(raw, connection)));
    } catch (error) {
      console.warn(`[finance-investments] ${connection.connectorName}: ${error.message}`);
    }
    await sleep(550);
  }

  const candidates = positions.filter((item) => item.emergencyCandidate);
  let emergencyReserve = null;

  if (candidates.length) {
    const preferred = candidates.sort((a, b) => b.value - a.value)[0];
    const movements = await fetchInvestmentMovements(preferred);
    const currentMonth = new Date().toISOString().slice(0, 7);
    const monthlyDeposits = movements
      .filter((movement) => {
        const type = norm(movement.type);
        const date = String(movement.date || '');
        return date.startsWith(currentMonth) && ['BUY', 'APPLICATION', 'APLICACAO', 'DEPOSIT', 'CONTRIBUTION'].some((key) => type.includes(key));
      })
      .reduce((sum, movement) => sum + movement.amount, 0);

    emergencyReserve = {
      target: 3000,
      dailyMin: 30,
      dailyMax: 50,
      balance: preferred.value,
      monthlyDeposits,
      name: preferred.name,
      institution: preferred.institution,
      source: 'open-finance-investments',
      validated: true,
    };
  } else {
    emergencyReserve = {
      target: 3000,
      dailyMin: 30,
      dailyMax: 50,
      balance: null,
      monthlyDeposits: null,
      name: 'Reserva de emergência',
      institution: 'Nubank',
      source: 'user-plan',
      validated: false,
      note: 'Meta e cadência confirmadas pelo usuário; saldo ainda não identificado nominalmente na carteira Open Finance.',
    };
  }

  snapshot.investments = positions.map(({ id, emergencyCandidate, ...safe }) => safe);
  snapshot.emergencyReserve = emergencyReserve;
  await fs.writeFile(snapshotPath, `${JSON.stringify(snapshot, null, 2)}\n`, 'utf8');
  console.log(`[finance-investments] ${positions.length} posições; reserva ${emergencyReserve.validated ? 'identificada' : 'a validar'}.`);
}

main().catch((error) => {
  console.error(`[finance-investments] ${error.message}`);
  process.exitCode = 1;
});
