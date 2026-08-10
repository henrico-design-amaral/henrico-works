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

const SAFE_FALLBACK = {
  schema: 'henricoops.public-squad.v0.1',
  updatedAt: new Date().toISOString(),
  sync: { mode: 'bootstrap', status: 'PARTIAL' },
  missions: [
    {
      id: 'condologpro-sellable-mvp',
      project: 'CondoLogPro',
      goal: 'Recuperar a aplicação operacional e levá-la até um candidato de piloto comercial.',
      phase: 'Architecture Reconciliation',
      status: 'ACTIVE',
      currentTask: 'Reconciliar baseline, autoridade de arquitetura e plano de recovery.',
      nextAction: 'Preparar a baseline operacional limpa.',
      progress: 22,
      leadAgent: 'orion-campos'
    },
    {
      id: 'henrico-visual-system-v1',
      project: 'Henrico Visual System',
      goal: 'Transformar a identidade do ecossistema em um sistema visual executável e testável.',
      phase: 'Visual Forensics',
      status: 'ACTIVE',
      currentTask: 'Inventariar tipografia, spacing, containers, cores e padrões existentes.',
      nextAction: 'Consolidar Visual Constitution e Foundation Tokens.',
      progress: 12,
      leadAgent: 'lumen-costa'
    }
  ],
  agents: [
    { id: 'orion-campos', name: 'Orion Campos', role: 'Producer', executor: 'Codex / Product Engineering', status: 'ACTIVE', missionId: 'condologpro-sellable-mvp', task: 'Architecture Reconciliation', avatar: 'OR' },
    { id: 'coda-martins', name: 'Coda Martins', role: 'Editor / QA', executor: 'Codex / QA', status: 'WAITING', missionId: 'condologpro-sellable-mvp', task: 'Aguardando baseline limpa para QA', avatar: 'CD' },
    { id: 'lumen-costa', name: 'Lumen Costa', role: 'Art Director', executor: 'Codex / Design Systems', status: 'ACTIVE', missionId: 'henrico-visual-system-v1', task: 'Visual Forensics', avatar: 'LM' },
    { id: 'fluxo-reis', name: 'Fluxo Reis', role: 'Storyboarder', executor: 'Codex / Design Systems', status: 'WAITING', missionId: 'henrico-visual-system-v1', task: 'Aguardando Foundation Tokens', avatar: 'FX' }
  ],
  flow: [
    { label: 'CondoLogPro / Recovery Baseline', status: 'DONE' },
    { label: 'CondoLogPro / Architecture Reconciliation', status: 'ACTIVE' },
    { label: 'HVS / Visual Forensics', status: 'ACTIVE' },
    { label: 'HVS / Foundation Tokens', status: 'QUEUED' },
    { label: 'CondoLogPro / Clean App Recovery', status: 'QUEUED' }
  ],
  health: [
    { label: 'GitHub', status: 'ok', value: 'connected' },
    { label: 'Browser QA', status: 'ok', value: 'available' },
    { label: 'Supabase / CondoLogPro', status: 'warn', value: 'inactive' },
    { label: 'Hostinger admin', status: 'warn', value: 'validation pending' }
  ],
  humanAttention: [],
  events: [
    { at: new Date().toISOString(), type: 'MISSION', message: 'Squad Board online inicializado como projeção operacional sanitizada.' },
    { at: new Date(Date.now() - 60000).toISOString(), type: 'MISSION', message: 'CondoLogPro: Recovery Baseline concluída; Architecture Reconciliation ativa.' },
    { at: new Date(Date.now() - 120000).toISOString(), type: 'MISSION', message: 'Henrico Visual System v1 iniciado em Visual Forensics.' }
  ]
};

let state = SAFE_FALLBACK;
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

function renderStatusChip(status) {
  const meta = statusMeta(status);
  return `<span class="chip" style="border-color:${meta.signal}55;color:${meta.signal}">${esc(meta.label)}</span>`;
}

function renderMissions() {
  $('missions').innerHTML = (state.missions || []).map((m) => `
    <article class="mission-card ${m.status === 'ACTIVE' ? 'active' : ''}">
      <div class="mission-card-top">
        <div>
          <span class="mission-label">${esc(m.project)} / ${esc(m.phase)}</span>
          <h3>${esc(m.goal)}</h3>
        </div>
        ${renderStatusChip(m.status)}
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
          <div>
            <h3>${esc(a.name)}</h3>
            <p class="agent-role"><span class="status-dot-small"></span>${esc(a.role)} · ${esc(meta.label)}</p>
          </div>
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
    <div class="health-item">
      <span class="health-signal ${esc(item.status)}"></span>
      <strong>${esc(item.label)}</strong>
      <span class="health-label">${esc(item.value)}</span>
    </div>`).join('');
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
    <li class="event">
      <time>${esc(new Date(e.at).toLocaleTimeString('pt-BR', {hour:'2-digit', minute:'2-digit'}))}</time>
      <span class="event-type">${esc(e.type)}</span>
      <p>${esc(e.message)}</p>
    </li>`).join('');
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
  renderSync();
  renderKpis();
  renderAttention();
  renderMissions();
  renderAgents();
  renderFlow();
  renderHealth();
  renderEvents();
}

async function loadState() {
  try {
    const response = await fetch(`/squadboard/state.json?ts=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const remote = await response.json();
    if (remote && remote.schema === 'henricoops.public-squad.v0.1') state = remote;
  } catch (error) {
    console.warn('Squad Board using safe fallback state.', error);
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
setInterval(loadState, 30000);
