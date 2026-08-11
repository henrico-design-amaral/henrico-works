const STATUS = {
  QUEUED: { label: 'Aquecendo', signal: '#3ba7ff' },
  ACTIVE: { label: 'Com a bola', signal: '#ffc83d' },
  LOOPING: { label: 'Em loop', signal: '#ff9f1c' },
  VERIFYING: { label: 'Revisando', signal: '#a78bfa' },
  WAITING: { label: 'Aguardando', signal: '#ff9f1c' },
  HUMAN_GATE: { label: 'Human Gate', signal: '#ff5a6f' },
  BLOCKED: { label: 'Bloqueado', signal: '#ff5a6f' },
  DONE: { label: 'Concluído', signal: '#36de8b' },
  IDLE: { label: 'No banco', signal: '#756d62' },
  OFFLINE: { label: 'Offline', signal: '#5e5b57' }
};

const AGENT_META = {
  'atlas-vale': { name:'Atlas Vale', codename:'Atlas', role:'Planner', roleDescription:'Escopo, prioridade, risco e definição de pronto.', avatar:'AT', motif:'cartógrafo operacional', a:'#2b8cff', b:'#103d87' },
  'radar-moura': { name:'Radar Moura', codename:'Radar', role:'Scout', roleDescription:'Pesquisa, repertório, sinais, fontes e benchmark.', avatar:'RD', motif:'batedor de sinais', a:'#00d1b2', b:'#0b5d57' },
  'prisma-luz': { name:'Prisma Luz', codename:'Prisma', role:'Creative Director', roleDescription:'Tese, narrativa e direção conceitual.', avatar:'PR', motif:'curador de direção', a:'#a78bfa', b:'#4c2f8e' },
  'verbo-nunes': { name:'Verbo Nunes', codename:'Verbo', role:'Scriptwriter', roleDescription:'Texto, copy, roteiro, tom e cadência.', avatar:'VB', motif:'arquiteto de linguagem', a:'#ff9f1c', b:'#8a4c00' },
  'lumen-costa': { name:'Lumen Costa', codename:'Lumen', role:'Art Director', roleDescription:'Composição, hierarquia, paleta e direção visual.', avatar:'LM', motif:'guardião da forma', a:'#ffc83d', b:'#8b5a00' },
  'fluxo-reis': { name:'Fluxo Reis', codename:'Fluxo', role:'Storyboarder', roleDescription:'Sequência, estados, telas, fluxo e quadros.', avatar:'FX', motif:'desenhista de passagem', a:'#ff6b8a', b:'#7b2041' },
  'orion-campos': { name:'Orion Campos', codename:'Orion', role:'Producer', roleDescription:'Execução, dependências, assets e coordenação.', avatar:'OR', motif:'orquestrador de campo', a:'#7dd3fc', b:'#155e75' },
  'coda-martins': { name:'Coda Martins', codename:'Coda', role:'Editor', roleDescription:'Corte final, QA, revisão e consistência.', avatar:'CD', motif:'editor de precisão', a:'#c084fc', b:'#6b21a8' },
  'pulse-azevedo': { name:'Pulse Azevedo', codename:'Pulse', role:'Social Manager', roleDescription:'Distribuição, canais, publicação e calendário.', avatar:'PL', motif:'pulso de distribuição', a:'#fb7185', b:'#9f1239' },
  'eco-vidal': { name:'Eco Vidal', codename:'Eco', role:'Content Multiplier', roleDescription:'Desdobramentos, reaproveitamento e variações.', avatar:'EC', motif:'reverberador de conteúdo', a:'#34d399', b:'#065f46' }
};

const FALLBACK_URL = '/squadboard/state.json';
const LIVE_URL = '/api/squadboard.php';
const POLL_MS = 10000;
let state = null;
let filter = 'ALL';

const $ = (id) => document.getElementById(id);
const esc = (value) => String(value ?? '')
  .replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;').replaceAll("'", '&#039;');

function statusMeta(status) { return STATUS[String(status || 'IDLE').toUpperCase()] || STATUS.IDLE; }
function formatAge(iso) {
  const d = iso ? new Date(iso) : null;
  if (!d || Number.isNaN(d.valueOf())) return 'sem atualização';
  const s = Math.floor(Math.max(0, Date.now() - d.valueOf()) / 1000);
  if (s < 5) return 'agora'; if (s < 60) return `${s}s atrás`;
  const m = Math.floor(s / 60); if (m < 60) return `${m}min atrás`;
  return `${Math.floor(m / 60)}h atrás`;
}
function metric(label, value) { return `<article class="metric"><span class="label">${esc(label)}</span><strong>${esc(value)}</strong></article>`; }
function chip(status) { const m = statusMeta(status); return `<span class="status-pill" data-status="${esc(status)}" style="--status-color:${m.signal}"><span class="status-dot"></span>${esc(m.label)}</span>`; }

function enrichedAgents() {
  const liveById = new Map((state.agents || []).map(a => [a.id, a]));
  return Object.entries(AGENT_META).map(([id, meta]) => ({
    id, ...meta,
    ...(liveById.get(id) || {}),
    status: liveById.get(id)?.status || 'IDLE',
    task: liveById.get(id)?.task || 'Fora da rodada atual.',
    project: liveById.get(id)?.missionId || 'None',
    executor: liveById.get(id)?.executor || 'standby'
  }));
}

function avatarMarkup(agent) {
  return `<div class="avatar" data-agent="${esc(agent.id)}" data-symbol="${esc(agent.avatar || 'AI')}" style="--avatar-a:${agent.a};--avatar-b:${agent.b}"><span class="avatar-badge" style="--status-color:${statusMeta(agent.status).signal}"></span></div>`;
}

function renderRoster() {
  $('roster').innerHTML = enrichedAgents().map(agent => `
    <article class="roster-card" data-status="${esc(agent.status)}" data-agent="${esc(agent.id)}">
      ${avatarMarkup(agent)}
      <div class="roster-copy"><strong>${esc(agent.name)}</strong><span>${esc(agent.role)} · ${esc(statusMeta(agent.status).label)}</span></div>
    </article>`).join('');
}

function renderOverview() {
  const missions = state.missions || [];
  const agents = enrichedAgents();
  const active = missions.filter(m => ['ACTIVE','LOOPING','VERIFYING'].includes(m.status));
  const progress = active.length ? Math.round(active.reduce((sum,m) => sum + Number(m.progress || 0), 0) / active.length) : 0;
  const leadIds = [...new Set(active.map(m => m.leadAgent).filter(Boolean))];
  const leadNames = leadIds.map(id => AGENT_META[id]?.name || id).join(' + ') || '—';
  const human = state.humanAttention || [];
  const blocked = agents.filter(a => a.status === 'BLOCKED');
  const warnHealth = (state.health || []).find(h => h.status !== 'ok');

  $('progress-bar').style.width = `${progress}%`;
  $('run-stage').textContent = `Missions ativas: ${active.length} · progresso consolidado ${progress}%`;
  $('lead-agent').textContent = leadNames;
  $('checkpoint').textContent = human.length ? human[0].message : 'Sem checkpoint humano pendente.';
  $('bottleneck').textContent = blocked[0]?.task || warnHealth?.label || 'sem blocker';
  $('risk').textContent = blocked.length || human.length ? 'Risco: atenção necessária' : 'Risco: controlado';
}

function renderMetrics() {
  const agents = enrichedAgents();
  const missions = state.missions || [];
  const active = agents.filter(a => ['ACTIVE','LOOPING','VERIFYING'].includes(a.status)).length;
  const blocked = agents.filter(a => a.status === 'BLOCKED').length;
  const waiting = agents.filter(a => ['WAITING','QUEUED'].includes(a.status)).length;
  const handoffs = (state.flow || []).filter(item => item.status === 'DONE').length;
  const activeMissions = missions.filter(m => ['ACTIVE','LOOPING','VERIFYING'].includes(m.status));
  const progress = activeMissions.length ? Math.round(activeMissions.reduce((sum,m) => sum + Number(m.progress || 0), 0) / activeMissions.length) : 0;
  $('metrics').innerHTML = [metric('Ativos', active), metric('Bloqueados', blocked), metric('Aguardando', waiting), metric('Handoffs', handoffs), metric('Progresso', `${progress}%`) ].join('');
}

function renderMissions() {
  $('missions').innerHTML = (state.missions || []).map(m => `
    <article class="mission-card" data-status="${esc(m.status)}">
      <div class="mission-card-top"><div><span class="mission-label">${esc(m.project)} / ${esc(m.phase)}</span><h3>${esc(m.goal)}</h3></div>${chip(m.status)}</div>
      <p>${esc(m.currentTask || '')}</p>
      <div class="progress-track"><div class="progress-bar" style="width:${Math.max(0,Math.min(100,Number(m.progress||0)))}%"></div></div>
      <div class="mission-foot"><span>${Number(m.progress||0)}% por gates</span><span>${esc(m.nextAction || '')}</span></div>
    </article>`).join('');
}

function renderAgents() {
  $('agents').innerHTML = enrichedAgents().map(agent => {
    const meta = statusMeta(agent.status);
    const projectName = (state.missions || []).find(m => m.id === agent.missionId)?.project || (agent.project === 'None' ? 'None' : agent.project);
    return `<article class="agent-card" data-status="${esc(agent.status)}" data-agent="${esc(agent.id)}" style="--status-color:${meta.signal}">
      <div class="agent-top">${avatarMarkup(agent)}<div class="agent-head"><h3 class="agent-name">${esc(agent.name)}</h3><div class="agent-codename">${esc(agent.codename)}</div><p class="role-line">${esc(agent.role)} · ${esc(agent.roleDescription)}</p>${chip(agent.status)}</div></div>
      <p class="task-line">${esc(agent.task)}</p>
      <div class="meta-row"><span>${esc(projectName || 'None')}</span><span>${esc(agent.executor)}</span></div>
      <div class="load-track"><div class="load-bar" style="width:${['ACTIVE','LOOPING'].includes(agent.status)?82:agent.status==='VERIFYING'?64:agent.status==='WAITING'?35:agent.status==='DONE'?22:0}%"></div></div>
      <div class="motif">${esc(agent.motif)}</div>
    </article>`;
  }).join('');
}

function renderFlow() {
  $('flow').innerHTML = (state.flow || []).map((item,i) => {
    const meta = statusMeta(item.status);
    return `<li class="flow-item" data-status="${esc(item.status)}" style="--status-color:${meta.signal}"><span class="flow-index">${i+1}</span><strong>${esc(item.label)}</strong>${chip(item.status)}</li>`;
  }).join('');
}

function renderHealth() {
  $('health').innerHTML = (state.health || []).map(item => `<div class="health-item"><span class="health-signal ${esc(item.status)}"></span><strong>${esc(item.label)}</strong><span class="health-label">${esc(item.value)}</span></div>`).join('');
}

function renderAttention() {
  const items = state.humanAttention || [];
  $('attention-panel').classList.toggle('has-attention', items.length > 0);
  $('attention-state').textContent = items.length ? 'sua atenção' : 'livre';
  $('attention-state').className = `chip ${items.length ? 'warn' : 'success'}`;
  $('attention-content').innerHTML = items.length ? items.map(item => `<article class="attention-item"><strong>${esc(item.project || 'Mission')}</strong><p>${esc(item.message)}</p></article>`).join('') : '<div class="attention-clear"><b>0 required</b> Nenhuma intervenção humana necessária.</div>';
}

function renderEvents() {
  const events = (state.events || []).filter(e => filter === 'ALL' || String(e.type).toUpperCase() === filter).slice(0,20);
  $('events').innerHTML = events.map(e => `<li><time>${esc(new Date(e.at).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'}))}</time><strong>${esc(e.type)}</strong> — ${esc(e.message)}</li>`).join('');
}

function renderSync() {
  const sync = state.sync || {};
  $('sync-mode').textContent = sync.mode || 'public projection';
  $('last-update').textContent = `Atualizado ${formatAge(state.updatedAt)}`;
  $('freshness').textContent = sync.status || 'PARTIAL';
  $('freshness').className = `chip ${sync.status === 'LIVE' ? 'success' : 'warn'}`;
  $('system-label').textContent = sync.status === 'LIVE' ? 'telemetria online' : 'projeção online';
  $('system-dot').className = `pulse-dot ${sync.status === 'LIVE' ? 'live' : 'warn'}`;
}

function render() {
  if (!state) return;
  renderSync(); renderRoster(); renderOverview(); renderMetrics(); renderAttention(); renderMissions(); renderAgents(); renderFlow(); renderHealth(); renderEvents();
}

async function fetchState(url) {
  const response = await fetch(`${url}?ts=${Date.now()}`, {cache:'no-store'});
  if (!response.ok) throw new Error(`${url}: HTTP ${response.status}`);
  const payload = await response.json();
  if (!payload || payload.schema !== 'henricoops.public-squad.v0.1') throw new Error(`${url}: invalid schema`);
  return payload;
}

async function loadState() {
  try { state = await fetchState(LIVE_URL); }
  catch (liveError) {
    try { state = await fetchState(FALLBACK_URL); state.sync = {...(state.sync||{}),status:'PARTIAL',mode:'static fallback'}; }
    catch (fallbackError) { console.error('Squad Board state unavailable.',liveError,fallbackError); $('system-label').textContent='telemetria indisponível'; $('system-dot').className='pulse-dot warn'; return; }
  }
  render();
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click',() => {
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  button.classList.add('active'); filter = button.dataset.filter || 'ALL'; renderEvents();
}));

loadState();
setInterval(loadState,POLL_MS);
