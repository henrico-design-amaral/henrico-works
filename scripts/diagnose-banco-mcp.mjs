const apiKey = process.env.MCP_AI_API_KEY?.trim();
const base = 'https://api.mcp.ai/api/openfinance';

if (!apiKey) {
  console.log('[mcp-diagnose] MCP_AI_API_KEY ausente');
  process.exit(0);
}

async function post(path, body = {}) {
  const res = await fetch(`${base}/${path}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });
  let json = null;
  try { json = await res.json(); } catch {}
  return { status: res.status, ok: res.ok && json?.ok !== false, json };
}

function summarizeResult(result) {
  if (Array.isArray(result)) return { type: 'array', count: result.length, firstKeys: result[0] ? Object.keys(result[0]) : [] };
  if (!result || typeof result !== 'object') return { type: typeof result, value: result };
  const summary = { type: 'object', keys: Object.keys(result) };
  for (const key of ['connections', 'accounts', 'transactions', 'items', 'data', 'results']) {
    if (Array.isArray(result[key])) {
      summary[key] = { count: result[key].length, firstKeys: result[key][0] ? Object.keys(result[key][0]) : [] };
    }
  }
  return summary;
}

function logAttempt(label, response) {
  const error = response.json?.error?.message || response.json?.message || response.json?.error || null;
  console.log(`[mcp-diagnose] ${label}: HTTP ${response.status} ok=${response.ok}${error ? ` error=${String(error).slice(0, 300)}` : ''}`);
  if (response.ok) console.log(`[mcp-diagnose] ${label} result=${JSON.stringify(summarizeResult(response.json?.result ?? response.json))}`);
}

const connectionsResponse = await post('connections/list', {});
logAttempt('connections/list', connectionsResponse);
const connections = connectionsResponse.json?.result?.connections || [];
const first = connections[0] || null;
if (!first) process.exit(0);

console.log(`[mcp-diagnose] connection fields=${Object.keys(first).join(',')}`);
console.log(`[mcp-diagnose] connection status=${first.status || 'n/a'} connector=${first.connector_name || first.connectorName || 'n/a'}`);

const statusResponse = await post('connections/status', {});
logAttempt('connections/status {}', statusResponse);

const attempts = [
  ['accounts/list {}', {}],
  ['accounts/list item_id', first.item_id ? { item: first.item_id } : null],
  ['accounts/list connector_id', first.connector_id ? { item: first.connector_id } : null],
  ['accounts/list connector_name', first.connector_name ? { item: first.connector_name } : null],
].filter(([, body]) => body !== null);

for (const [label, body] of attempts) {
  const response = await post('accounts/list', body);
  logAttempt(label, response);
}

const now = new Date();
const to = now.toISOString().slice(0, 10);
const fromDate = new Date(now);
fromDate.setUTCDate(fromDate.getUTCDate() - 30);
const from = fromDate.toISOString().slice(0, 10);
const byItem = await post('transactions/by-item', { from, to, granularity: 'monthly', top_n: 5 });
logAttempt('transactions/by-item all', byItem);
