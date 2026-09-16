const apiKey = process.env.MCP_AI_API_KEY?.trim();
const baseUrl = 'https://api.mcp.ai/api/openfinance';

if (!apiKey) {
  console.log('[finance-prepare] MCP_AI_API_KEY ausente.');
  process.exit(0);
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function post(pathname, body = {}) {
  const response = await fetch(`${baseUrl}/${pathname}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    throw new Error(`${pathname}: HTTP ${response.status} sem JSON`);
  }

  if (!response.ok || payload?.ok === false || payload?.error) {
    const message = payload?.error?.message || payload?.message || `HTTP ${response.status}`;
    throw new Error(`${pathname}: ${message}`);
  }

  return payload?.result ?? payload;
}

function listFrom(result, key) {
  if (Array.isArray(result)) return result;
  if (Array.isArray(result?.[key])) return result[key];
  if (Array.isArray(result?.data)) return result.data;
  return [];
}

function selector(connection) {
  return connection.item_id || connection.itemId || connection.connector_id || connection.connectorId || connection.connector_name || connection.connectorName || connection.name;
}

async function probeAccounts(connection, singleConnection) {
  const candidates = [
    { label: 'item_id', body: connection.item_id || connection.itemId ? { item: connection.item_id || connection.itemId } : null },
    { label: 'connector_id', body: connection.connector_id || connection.connectorId ? { item: connection.connector_id || connection.connectorId } : null },
    { label: 'connector_name', body: connection.connector_name || connection.connectorName || connection.name ? { item: connection.connector_name || connection.connectorName || connection.name } : null },
    { label: 'implicit_single_connection', body: singleConnection ? {} : null },
  ].filter((entry) => entry.body !== null);

  for (const candidate of candidates) {
    try {
      const result = await post('accounts/list', candidate.body);
      const accounts = listFrom(result, 'accounts');
      console.log(`[finance-prepare] accounts/list via ${candidate.label}: ${accounts.length} conta(s).`);
      if (accounts.length) return true;
    } catch (error) {
      console.warn(`[finance-prepare] accounts/list via ${candidate.label} falhou: ${error.message}`);
    }
  }

  return false;
}

async function main() {
  const result = await post('connections/list', {});
  const connections = listFrom(result, 'connections');
  console.log(`[finance-prepare] ${connections.length} conexão(ões) encontrada(s).`);

  if (!connections.length) {
    throw new Error('Nenhuma conexão Open Finance encontrada.');
  }

  const items = connections.map(selector).filter(Boolean);
  const statusesBefore = connections.map((c) => `${c.connector_name || c.name || 'Banco'}:${c.status || 'UNKNOWN'}`);
  console.log(`[finance-prepare] status inicial: ${statusesBefore.join(', ')}`);

  if (items.length) {
    try {
      await post('connections/sync', { items });
      console.log('[finance-prepare] sincronização forçada solicitada.');
    } catch (error) {
      console.warn(`[finance-prepare] connections/sync falhou: ${error.message}`);
    }
  }

  for (let attempt = 1; attempt <= 8; attempt += 1) {
    let allReady = true;
    const current = [];
    for (const connection of connections) {
      try {
        const status = await post('connections/status', { item: selector(connection) });
        const value = status?.status || status?.item?.status || status?.connection?.status || connection.status || 'UNKNOWN';
        current.push(`${connection.connector_name || connection.name || 'Banco'}:${value}`);
        if (!['UPDATED', 'SUCCESS', 'COMPLETED'].includes(String(value).toUpperCase())) allReady = false;
      } catch (error) {
        current.push(`${connection.connector_name || connection.name || 'Banco'}:ERROR`);
        allReady = false;
        console.warn(`[finance-prepare] status falhou: ${error.message}`);
      }
    }
    console.log(`[finance-prepare] status tentativa ${attempt}: ${current.join(', ')}`);
    if (allReady) break;
    await sleep(3000);
  }

  let anyAccounts = false;
  for (const connection of connections) {
    anyAccounts = (await probeAccounts(connection, connections.length === 1)) || anyAccounts;
  }

  if (!anyAccounts) {
    console.warn('[finance-prepare] conexão existe, mas nenhuma conta foi retornada. O sync principal continuará e registrará o estado no dashboard.');
  }
}

main().catch((error) => {
  console.error(`[finance-prepare] ${error.message}`);
  process.exitCode = 0;
});
