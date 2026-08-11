const STATUS = {
  QUEUED: { label: 'na fila', signal: '#2ea8ff' },
  ACTIVE: { label: 'com a bola', signal: '#ffc83d' },
  LOOPING: { label: 'em loop', signal: '#ff9f1c' },
  VERIFYING: { label: 'revisando', signal: '#a78bfa' },
  WAITING: { label: 'aguardando', signal: '#ff9f1c' },
  HUMAN_GATE: { label: 'human gate', signal: '#ff4d5a' },
  BLOCKED: { label: 'bloqueado', signal: '#ff4d5a' },
  DONE: { label: 'concluído', signal: '#37e38c' },
  IDLE: { label: 'no banco', signal: '#817a6e' },
  OFFLINE: { label: 'offline', signal: '#5f5d51' }
};

const FALLBACK_URL = '/squadboard/state.json';
const LIVE_URL = '/api/squadboard.php';
const POLL_MS = 10000;

let state = null;
let filter = 'ALL';

const $ = (id) => document.getElementById(id);
const esc = (value) => String(value ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

function statusMeta(status) {
  return STATUS[String(status || 'IDLE').toUpperCase()] || STATUS.IDLE;
}

function formatAge(iso) {
  const d = iso ? new Date(iso) : null;
  if (!d || Number.isNaN(d.valueOf())) return 'sem atualização';
  const ms = Math.max(0, Date.now() - d.valueOf());
  const s = Math.floor(ms / 1000);
  if (s < 5) return 'agora';
  if (s < 60) return `${s}s atrás`;
  const m = Math.floor(s / 60);
  if (m < 60) return `${m}min atrás`;
  return `${Math.floor(m / 60)}h atrás`;
}

function chip(status) {
  const meta = statusMeta(status);
  return `<span class="chip" style="border-color:${meta.signal}55;color:${meta.signal}">${esc(meta.label)}</span>`;
}

function renderMissions() {
  $('missions').innerHTML = (state.missions || []).map((m) => `
    <article class="mission-card ${m.status === 'ACTIVE' ? 'active' : ''}">
      <div class="mission-card-top">
        <div><span class="mission-label">${esc(m.project)} / ${esc(m.phase)}</span><h3>${esc(m.goal)}</h3></div>
        ${chip(m.status)}
      </div>
      <p>${esc(m.currentTask || '')}</p>
      <div class="progress-track"><div class="progress-bar" style="width:${Math.max(0, Math.min(100, Number(m.progress || 0)))}%"></div></div>
      <div class="mission-foot"><span>${Number(m.progress || 0)}% por gates</span><span>${esc(m.nextAction || '')}</span></div>
      <div class="mission-now"><span>agora</span><strong>${esc(m.currentTask || 'sem tarefa ativa')}</strong></div>
    </article>`).join('');
}

function renderAgents() {
  $('agents').innerHTML = (state.agents || []).map((a) => {
    const meta = statusMeta(a.status);
    return `
      <article class="agent-card" style="--agent-signal:${meta.signal}">
        <div class="agent-top">
          <div class="agent-avatar">${esc(a.avatar || 'AI')}</div>
          <div><h3>${esc(a.name)}</h3><p class="agent-role"><span class="status-dot-small"></span>${esc(a.role)} · ${esc(meta.label)}</p></div>
        </div>
        <p class="agent-task">${esc(a.task || 'Disponível')}</p>
        <div class="agent-meta"><span>${esc(a.executor || 'standby')}</span><span>${esc(a.missionId || 'idle')}</span></div>
      </article>`;
  }).join('');
}

function renderFlow() {
  $('flow').innerHTML = (state.flow || []).map((item, i) => {
    const meta = statusMeta(item.status);
    return `<div class="flow-item"><span class="flow-index">${String(i + 1).padStart(2, '0')}</span><strong>${esc(item.label)}</strong><span class="flow-state" style="color:${meta.signal}">${esc(meta.label)}</span></div>`;
  }).join('');
}

function renderHealth() {
  $('health').innerHTML = (state.health || []).map((item) => `
    <div class="health-item"><span class="health-signal ${esc(item.status)}"></span><strong>${esc(item.label)}</strong><span class="health-label">${esc(item.value)}</span></div>`).join('');
}

function renderAttention() {
  const items = state.humanAttention || [];
  $('kpi-human').textContent = items.length;
  $('attention-state').textContent = items.length ? 'sua atenção' : 'livre';
  $('attention-state').className = `chip ${items.length ? 'warn' : 'success'}`;
  $('attention-content').innerHTML = items.length
    ? items.map((item) => `<article class="attention-item"><strong>${esc(item.project || 'Mission')}</strong><p>${esc(item.message)}</p></article>`).join('')
    : '<div class="attention-clear"><b>0 required</b><span>Nenhuma intervenção humana necessária. As Missions podem continuar autonomamente.</span></div>';
}

function renderEvents() {
  const events = (state.events || []).filter((e) => filter === 'ALL' || String(e.type).toUpperCase() === filter).slice(0, 40);
  $('events').innerHTML = events.map((e) => `
    <li class="event"><time>${esc(new Date(e.at).toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'}))}</time><span class="event-type">${esc(e.type)}</span><p>${esc(e.message)}</p></li>`).join('');
}

function renderKpis() {
  const missions = state.missions || [];
  const agents = state.agents || [];
  $('kpi-missions').textContent = missions.filter((m) => ['ACTIVE','LOOPING','VERIFYING'].includes(m.status)).length;
  $('kpi-agents').textContent = agents.filter((a) => ['ACTIVE','LOOPING'].includes(a.status)).length;
  $('kpi-verifying').textContent = agents.filter((a) => a.status === 'VERIFYING').length;
  $('kpi-waiting').textContent = agents.filter((a) => a.status === 'WAITING').length;
  $('kpi-blocked').textContent = agents.filter((a) => a.status === 'BLOCKED').length;
}

function renderSync() {
  const sync = state.sync || {};
  $('sync-mode').textContent = sync.mode || 'public projection';
  $('last-update').textContent = `atualizado ${formatAge(state.updatedAt)}`;
  $('freshness').textContent = sync.status || 'PARTIAL';
  $('freshness').className = `chip ${sync.status === 'LIVE' ? 'success' : 'warn'}`;
  $('system-label').textContent = sync.status === 'LIVE' ? 'telemetria online' : 'projeção online';
  $('system-dot').className = `pulse-dot ${sync.status === 'LIVE' ? 'live' : 'warn'}`;
}

function render() {
  if (!state) return;
  renderSync();
  renderKpis();
  renderAttention();
  renderMissions();
  renderAgents();
  renderFlow();
  renderHealth();
  renderEvents();
}

async function fetchState(url) {
  const response = await fetch(`${url}?ts=${Date.now()}`, { cache: 'no-store' });
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const payload = await response.json();
  if (!payload || payload.schema !== 'henricoops.public-squad.v0.1') throw new Error(`${url}: invalid schema`);
  return payload;
}

async function loadState() {
  try {
    state = await fetchState(LIVE_URL);
  } catch (liveError) {
    try {
      state = await fetchState(FALLBACK_URL);
      state.sync = { ...(state.sync || {}), status: 'PARTIAL', mode: 'static fallback' };
    } catch (fallbackError) {
      console.error('Squad Board state unavailable.', liveError, fallbackError);
      $('system-label').textContent = 'telemetria indisponível';
      $('system-dot').className = 'pulse-dot warn';
      return;
    }
  }
  render();
}

document.querySelectorAll('.filter').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    filter = button.dataset.filter || 'ALL';
    renderEvents();
  });
});

loadState();
setInterval(loadState, POLL_MS);
