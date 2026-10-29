(function () {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const money = (v) => new Intl.NumberFormat('pt-BR', {style:'currency',currency:'BRL'}).format(Number(v) || 0);
  const plain = (v) => String(v ?? '');
  const escapeHTML = (s) => plain(s).replace(/[&<>"']/g, (c) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const normal = (value) => plain(value).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase();
  const number = (value) => { const n = typeof value === 'number' ? value : Number(plain(value).replace(',','.')); return Number.isFinite(n) ? n : 0; };
  const safeWidth = (value) => Math.max(0, Math.min(100, Number(value) || 0));
  const defaultText = '<div class="fv-empty">Informação indisponível na fonte importada.</div>';
  const categories = ['Moradia','Moradia · Condomínio mensal','Moradia · Acordo de condomínio','Alimentação','Saúde','Combustível','Veículo / operação','Veículo extraordinário','Telefonia','Educação','Assinaturas','Mobilidade','Seguros','Dívidas','Tarifas financeiras','Compras','Lazer','Cuidados pessoais','Pagamento de cartão','Transferência interna','Apoio familiar','Receita de trabalho','Crédito / financiamento','Outras entradas','Outros'];
  const state = { snapshot:null, transactions:[], obligations:[], housingHistory:[], page:40, month:'', dueDays:7, fileName:'', overrides:{} };
  const today = () => { const f = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()); const d=Object.fromEntries(f.map(p=>[p.type,p.value])); return d.year+'-'+d.month+'-'+d.day; };
  const currentMonth = () => today().slice(0,7);
  const labelDate = (v) => { if (!v) return 'Data não informada'; const s=plain(v).slice(0,10);return /^\d{4}-\d\d-\d\d$/.test(s) ? s.slice(8,10)+'/'+s.slice(5,7)+'/'+s.slice(0,4) : escapeHTML(s); };
  const sum = (items, predicate) => items.reduce((n,tx) => n + (predicate(tx) ? tx.amount : 0), 0);
  const cardPayment = (x) => x.cardPayment || x.category === 'Pagamento de cartão' || /PAGAMENTO DE FATURA|PAGAMENTO FATURA|DEBITO DE CARTAO|CREDIT CARD PAYMENT/.test(normal(x.description));
  const isBorrowing = (x) => /LIMITE CONVERTIDO|PIX NO CREDITO|VALOR ADICIONADO.*CARTAO/.test(normal(x.description));
  const isOwn = (x) => !isBorrowing(x) && (x.internalTransfer || x.category === 'Transferência interna' || x.category === 'Same person transfer');
  const isAsset = (x) => x.assetTransfer === true || x.category === 'Reserva';
  const isWork = (x) => x.workIncome || (x.accountType === 'BANK' && x.direction === 'credit' && /UBER DO BRASIL|99 TECNOLOGIA|99APP|99 PAY|MOTORISTAOPS/.test(normal(x.description+' '+x.merchant)));
  const isFamily = (x) => x.familySupport === true || (x.accountType === 'BANK' && x.direction === 'credit' && /MARIA DO CARMO/.test(normal(x.description+' '+x.merchant)));
  function updateCategory(x) {
    if (state.overrides[x.key]) return state.overrides[x.key];
    const s = normal(x.description+' '+x.merchant);
    if (isBorrowing(x)) return 'Crédito / financiamento';
    if (['Moradia · Condomínio mensal','Moradia · Acordo de condomínio'].includes(x.category)) return x.category;
    const subcategory=normal(x.subcategory);
    if(subcategory.includes('CONDOMINIO VALE DOS PINHEIROS')&&subcategory.includes('MENSALIDADE NORMAL'))return 'Moradia · Condomínio mensal';
    if(subcategory.includes('CONDOMINIO VALE DOS PINHEIROS')&&subcategory.includes('ACORDO'))return 'Moradia · Acordo de condomínio';
    if (/DROGASIL|DROGARIA|FARMACIA|DROGA RAIA|WELLHUB|GYMPASS|DR\. CONSULTA|FM SERVICOS DE SAUDE/.test(s)) return 'Saúde';
    if (/ATACADAO|CESTTO|SACOLAO|SUPERMERC|PADARIA|MERCADO|MERC PQ|NE VILLE|OXXO|99FOOD|IFOOD|RESTAUR|LANCHONETE|ACAI 46|PASTEIS|SORVET|DOCES|CHURROS/.test(s)) return 'Alimentação';
    if (/AMAZON\.COM\.BR DIGITAL|AMAZON PRIME|AMAZONPRIMEBR|SPOTIFY|YOUTUBE PREMIUM|UBER \*ONE MEMBERSHIP|METRICOOL|OPENAI|CHATGPT|ELEVENLABS|BANCO MCP|GITHUB|MAGNIFIC/.test(s)) return 'Assinaturas';
    if (/CONDOM CONJ RES VALE|CONDOMINIO|COMGAS|ENEL|SABESP/.test(s)) return 'Moradia';
    if (/AUTO POSTO|ABASTEC|ESTRELA DE DAVI|IPIRANGA|SHELL|GAS STATION|COMBUST/.test(s)) return 'Combustível';
    if (/LAVA RAPIDO|CENTRO AUTOMOTIVO|REPARACAO MECANICA/.test(s)) return 'Veículo / operação';
    if (/SEM PARAR|ESTACIONAM|SENAPARK|GARAGE STOP|ZUL 2|PEDAGIO/.test(s)) return 'Mobilidade';
    if (/CLARO S A|REDE TABOAO TELECOM|TELEFON|CELULAR/.test(s)) return 'Telefonia';
    if (/SUHAI|CONFIX|SEGURADORA/.test(s)) return 'Seguros';
    if (/AMC - SERVICOS EDUCACIONAIS|UNIVERSIDADE|FACULDADE/.test(s)) return 'Educação';
    if (/OLD DUTCH|BARBEARIA/.test(s)) return 'Cuidados pessoais';
    if (cardPayment(x)) return 'Pagamento de cartão';
    if (isOwn(x)) return 'Transferência interna';
    return x.category || (x.direction === 'credit' ? 'Outras entradas' : 'Outros');
  }
  function normalizeRecord(t, i) {
    const signed = number(t.amount ?? t.value);
    const dir = t.direction === 'credit' || t.direction === 'debit' ? t.direction : (t.type === 'DEBIT' || signed < 0 ? 'debit':'credit');
    const description = plain(t.description || t.name || 'Movimentação sem descrição');
    const accountType = plain(t.accountType || t.type || 'BANK').toUpperCase().includes('CREDIT') ? 'CREDIT':'BANK';
    const key = plain(t.id || t.external_transaction_id || t.transaction_id || (plain(t.date)+'|'+description+'|'+signed+'|'+plain(t.account || t.account_id)+'|'+i));
    const x = {key,original:t, date:plain(t.date || t.occurred_at).slice(0,10),description, merchant:plain(t.merchant || t.merchantInfo?.businessName || t.paymentData?.receiver || ''),account:plain(t.account || t.bank || t.account_id || 'Conta não identificada'),accountType,amount:Math.abs(signed),direction:dir,category:plain(t.category),subcategory:plain(t.subcategory),internalTransfer:!!t.internalTransfer,assetTransfer:!!t.assetTransfer,cardPayment:!!t.cardPayment,familySupport:!!t.familySupport,workIncome:!!t.workIncome,workSource:plain(t.workSource),confidence:plain(t.confidence || 'provider')};
    x.category = updateCategory(x);
    return x;
  }
  function setBanner(title, note, status) {
    const banner = $('data-banner');
    banner.dataset.status = status || '';
    banner.innerHTML = '<strong>'+escapeHTML(title)+'</strong><span>'+escapeHTML(note)+'</span>';
  }
  function filteredMonth() { return state.transactions.filter(x => x.date.slice(0,7) === state.month && x.date <= today()); }
  function drawBars(target, entries) {
    const holder=$(target);
    const list=entries.filter(item=>item[1] > .005).sort((a,b)=>b[1]-a[1]);
    if(!list.length){holder.innerHTML=defaultText;return;}
    const max=list[0][1]||1;
    const total=list.reduce((n,item)=>n+item[1],0);
    holder.innerHTML=list.slice(0,12).map(([name,value])=>{
      const share=total>0?(100*value/total).toLocaleString('pt-BR',{maximumFractionDigits:1}):'—';
      return '<div class="fv-bar"><div class="fv-bar-label"><span>'+escapeHTML(name)+'</span><b>'+money(value)+'<small>'+share+'% do total exibido</small></b></div><div class="fv-bar-track" aria-hidden="true"><span style="width:'+safeWidth(100*value/max).toFixed(1)+'%"></span></div></div>';
    }).join('');
  }
  function accountLabel(x) { return x.account.replace(/\s+/g,' ').trim(); }
  function reclassify(x) { return state.overrides[x.key] || x.category; }
  function drawDailyFlow(bank) {
    const grouped=new Map();
    for(const tx of bank){
      if(!/^\d{4}-\d{2}-\d{2}$/.test(tx.date))continue;
      const g=grouped.get(tx.date)||{in:0,out:0};
      if(tx.direction==='credit')g.in+=tx.amount;
      else g.out+=tx.amount;
      grouped.set(tx.date,g);
    }
    const rows=[...grouped.entries()].sort(([a],[b])=>a.localeCompare(b));
    const holder=$('daily-chart');
    if(!rows.length){holder.innerHTML=defaultText;return;}
    const max=Math.max(...rows.map(([,v])=>Math.max(v.in,v.out)),1);
    const chart=rows.length<2?'<p class="fv-empty">Há apenas um dia de movimentações nesta fonte; uma série temporal requer pelo menos dois dias.</p>':
      '<div class="fv-daily-columns">'+rows.map(([date,v])=>{
        const label=labelDate(date),hIn=v.in>0?Math.max(2,Math.round(100*v.in/max)):0,hOut=v.out>0?Math.max(2,Math.round(100*v.out/max)):0;
        return '<div class="fv-daily-item" role="img" aria-label="'+escapeHTML(label+': entradas '+money(v.in)+', saídas '+money(v.out))+'"><div class="fv-daily-bars"><span class="fv-daily-in" style="height:'+hIn+'%" title="'+escapeHTML('Entradas '+money(v.in))+'"></span><span class="fv-daily-out" style="height:'+hOut+'%" title="'+escapeHTML('Saídas '+money(v.out))+'"></span></div><span>'+escapeHTML(date.slice(-2))+'</span></div>';
      }).join('')+'</div><div class="fv-daily-key"><span><i class="fv-key-in"></i> Entradas</span><span><i class="fv-key-out"></i> Saídas</span></div>';
    const alt='<details class="fv-chart-table"><summary>Conferir tabela com valores por dia</summary><table><thead><tr><th scope="col">Dia</th><th scope="col">Entradas</th><th scope="col">Saídas</th><th scope="col">Líquido</th></tr></thead><tbody>'+
      rows.map(([date,v])=>'<tr><td>'+labelDate(date)+'</td><td>'+money(v.in)+'</td><td>'+money(v.out)+'</td><td>'+money(v.in-v.out)+'</td></tr>').join('')+'</tbody></table></details>';
    holder.innerHTML=chart+alt;
  }
  function drawBudget(spend) {
    const holder=$('budget-list');
    const s=state.snapshot||{};
    const source=Array.isArray(s.budget)?s.budget:Array.isArray(s.budget?.items)?s.budget.items:Array.isArray(s.budgetItems)?s.budgetItems:[];
    const items=source.filter(x=>!x.month||plain(x.month)===state.month);
    if(!items.length){holder.innerHTML='<div class="fv-empty">Nenhuma linha de orçamento para esta competência no arquivo importado.</div>';return;}
    const totals=new Map();
    for(const x of spend){const cat=reclassify(x);totals.set(cat,(totals.get(cat)||0)+x.amount);}
    holder.innerHTML=items.map(item=>{
      const category=plain(item.category||item.name),limit=number(item.plannedAmount??item.planned??item.amount);
      const used=totals.get(category)||0;
      const percent=limit>0?Math.round(100*used/limit):0;
      const over=limit>0&&used>limit;
      return '<div class="fv-budget-item"><div class="fv-bar-label"><span>'+escapeHTML(item.name||category)+'</span><b>'+money(used)+' <small>/ '+money(limit)+'</small></b></div><div class="fv-bar-track" aria-hidden="true"><span class="'+(over?'fv-budget-over':'')+'" style="width:'+safeWidth(percent)+'%"></span></div><small>'+(limit===0?'Sem teto definido':(over?'Acima do previsto':'Dentro do limite da categoria'))+'</small></div>';
    }).join('');
  }
  function renderCommitmentSummary(){
    const unsettled=state.obligations.filter(x=>x.paymentConfirmed!==true);
    const withAmount=unsettled.filter(x=>x.amount!==null&&x.amount!==undefined&&Number.isFinite(Number(x.amount)));
    $('commitments-value').textContent=withAmount.length?money(withAmount.reduce((n,x)=>n+number(x.amount),0)):'—';
    $('commitments-meta').textContent=unsettled.length?(withAmount.length<unsettled.length?
      'Somente valores informados; há compromissos sem montante.':'Obrigações registradas, sem quitação comprovada; não é despesa realizada.'):'Nenhuma obrigação futura carregada nesta fonte.';
    const upcoming=unsettled.filter(x=>/^\d{4}-\d{2}-\d{2}$/.test(plain(x.dueDate))&&plain(x.dueDate)>=today()).sort((a,b)=>a.dueDate.localeCompare(b.dueDate));
    const next=upcoming[0];
    $('next-due-value').textContent=next?labelDate(next.dueDate):'—';
    $('next-due-meta').textContent=next?plain(next.name||next.description||'Compromisso')+' · '+(next.amount===undefined||next.amount===null?'valor não informado':money(next.amount)):'Sem vencimento futuro informado neste calendário.';
  }
  function renderOverview() {
    const emptyValues=['balance-value','inflows-value','outflows-value','net-value','work-value','uber-value','ninety-nine-value','vehicle-value'];
    renderCommitmentSummary();
    if(!state.snapshot){
      emptyValues.forEach(id=>$(id).textContent='—');
      $('free-cash-value').textContent='Não disponível';
      if(!state.obligations.length){
        $('next-due-meta').textContent='Sem calendário importado.';
        $('commitments-meta').textContent='Nenhuma obrigação importada ou registrada.';
      }
      $('free-cash-meta').textContent='Somente valores de liquidez explicitamente confirmados.';
      ['income-breakdown','expense-breakdown','daily-chart','budget-list'].forEach(id=>$(id).innerHTML=defaultText);
      $('flow-details').innerHTML='<div><span>Fluxo bancário</span><strong>Não disponível nesta fonte</strong></div>';
      return;
    }
    const month=filteredMonth();
    const bank=month.filter(x=>x.accountType==='BANK');
    const hasBankFlow=bank.length>0;
    const inflows=sum(bank,x=>x.direction==='credit');
    const outflows=sum(bank,x=>x.direction==='debit');
    const cashNet=inflows-outflows;
    const earned=sum(bank,x=>x.direction==='credit'&&isWork(x)&&!isOwn(x));
    const family=sum(bank,x=>x.direction==='credit'&&isFamily(x)&&!isOwn(x));
    const internal=sum(bank,x=>isOwn(x));
    const cardPay=sum(bank,x=>x.direction==='debit'&&cardPayment(x));
    const spend=month.filter(x=>!isOwn(x)&&!isAsset(x)&&!cardPayment(x)&&
      ((x.accountType==='BANK'&&x.direction==='debit')||
       (x.accountType==='CREDIT'&&x.direction==='credit')));
    const totalSpent=spend.reduce((n,x)=>n+x.amount,0);
    const summary=state.snapshot?.summary||{};
    const accounts=Array.isArray(state.snapshot?.accounts)?state.snapshot.accounts:[];
    const bankAccounts=accounts.filter(a=>plain(a.type).toUpperCase()==='BANK');
    const withBalance=bankAccounts.filter(a=>a.balance!==null&&a.balance!==undefined&&Number.isFinite(Number(a.balance)));
    const bankBalance=withBalance.reduce((n,a)=>n+number(a.balance),0);
    const safeBalance=withBalance.length?(withBalance.length===bankAccounts.length?bankBalance:null):
      (typeof summary.bankBalanceTotal==='number'&&Number.isFinite(summary.bankBalanceTotal)?summary.bankBalanceTotal:null);
    $('balance-value').textContent=safeBalance===null?'—':money(safeBalance);
    $('balance-meta').textContent=bankAccounts.length&&withBalance.length<bankAccounts.length?
      'Fonte incompleta: alguns saldos bancários não foram informados.':'Saldo declarado na fonte importada; não é caixa operacional livre.';
    $('inflows-value').textContent=hasBankFlow?money(inflows):'—';
    $('outflows-value').textContent=hasBankFlow?money(outflows):'—';
    $('net-value').textContent=hasBankFlow?money(cashNet):'—';
    $('work-value').textContent=hasBankFlow?money(earned):'—';
    $('inflows-meta').textContent='Total bruto do extrato, incluindo transferências próprias e apoio; não é renda.';
    $('outflows-meta').textContent='Total bruto do extrato, incluindo pagamento de fatura e PIX próprios.';
    $('net-meta').textContent='Variação bancária no recorte importado, não lucro pessoal.';
    const categoriesOut=new Map();
    for(const x of spend){const k=reclassify(x);categoriesOut.set(k,(categoriesOut.get(k)||0)+x.amount);}
    drawBars('expense-breakdown',[...categoriesOut]);
    drawDailyFlow(bank);
    if(month.length)drawBudget(spend);
    else $('budget-list').innerHTML='<div class="fv-empty">Sem lançamentos deste mês para confrontar com o orçamento. Não é possível declarar gasto zero.</div>';
    if(hasBankFlow){
      const financing=sum(bank,x=>x.direction==='credit'&&isBorrowing(x));
      const otherCredits=sum(bank,x=>x.direction==='credit'&&!isOwn(x)&&!isWork(x)&&!isFamily(x)&&!isAsset(x)&&!isBorrowing(x));
      drawBars('income-breakdown',[
        ['Trabalho / repasses',earned],
        ['Apoio familiar identificado',family],
        ['Outras origens externas (revisar)',otherCredits],
        ['Crédito tomado (não é renda)',financing],
        ['Transferências próprias (não é renda)',sum(bank,x=>x.direction==='credit'&&isOwn(x))]
      ]);
    }else $('income-breakdown').innerHTML=defaultText;
    const review=spend.filter(x=>['Outros','Compras','Transfers','Transfer - PIX'].includes(reclassify(x))).length;
    $('flow-details').innerHTML=hasBankFlow?
      '<div><span>Transferências próprias identificadas</span><strong>'+money(internal)+'</strong></div>'+
      '<div><span>Pagamentos de fatura no banco</span><strong>'+money(cardPay)+'</strong></div>'+
      '<div><span>Lançamentos de consumo a revisar</span><strong>'+review+'</strong></div>':
      '<div><span>Movimentação bancária</span><strong>Não disponível no mês selecionado</strong></div>';
    const uber=sum(bank,x=>x.direction==='credit'&&!isOwn(x)&&(x.workSource==='Uber'||/UBER DO BRASIL|UBER TECNOLOGIA/.test(normal(x.description))));
    const ninetynine=sum(bank,x=>x.direction==='credit'&&!isOwn(x)&&(x.workSource==='99'||/99 TECNOLOGIA|99PAY/.test(normal(x.description))));
    const vehicle=[...categoriesOut].filter(([name])=>['Combustível','Veículo / operação','Veículo extraordinário','Mobilidade','Seguros'].includes(name)).reduce((n,[,value])=>n+value,0);
    $('uber-value').textContent=hasBankFlow?money(uber):'—';
    $('ninety-nine-value').textContent=hasBankFlow?money(ninetynine):'—';
    $('vehicle-value').textContent=month.length?money(vehicle):'—';
    const liquidity=state.snapshot?.liquidity;
    if(liquidity?.status==='confirmed'&&typeof liquidity.availableBRL==='number'&&Number.isFinite(liquidity.availableBRL)){
      $('free-cash-value').textContent=money(liquidity.availableBRL);
      $('free-cash-meta').textContent='Liquidez declarada como confirmada no arquivo importado; verifique a fonte.';
    }else{
      $('free-cash-value').textContent='Não disponível';
      $('free-cash-meta').textContent='Saldo bancário menos provisões não constitui automaticamente caixa livre.';
    }
  }
  function daysFromToday(iso){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(plain(iso)))return null;
    const current=today();
    return Math.round((Date.parse(iso+'T12:00:00Z')-Date.parse(current+'T12:00:00Z'))/86400000);
  }
  function renderDecisionArea(){
    const alerts=[];
    const imported=!!state.snapshot||state.obligations.length>0;
    const partial=!!state.snapshot?.transactionsRecent&&!Array.isArray(state.snapshot?.transactions);
    const month=filteredMonth();
    const review=month.filter(x=>['Outros','Compras','Transfers','Transfer - PIX'].includes(reclassify(x))).length;
    const unconfirmed=state.obligations.filter(x=>x.paymentConfirmed!==true);
    const expired=unconfirmed.filter(x=>{const d=daysFromToday(x.dueDate);return d!==null&&d<0;});
    const near=unconfirmed.filter(x=>{const d=daysFromToday(x.dueDate);return d!==null&&d>=0&&d<=7;});
    if(partial)alerts.push({level:'critical',title:'Extrato incompleto',note:'A fonte contém apenas transações recentes. Entradas e saídas não representam necessariamente o mês inteiro.'});
    if(expired.length)alerts.push({level:'critical',title:'Vencimento anterior sem conciliação',note:expired.length+' compromisso(s) com data passada e sem pagamento individualmente confirmado. Isso não prova inadimplência.'});
    if(near.length)alerts.push({level:'warning',title:'Compromissos até 7 dias',note:near.length+' vencimento(s) próximos sem quitação comprovada. Confira boleto, saldo reservado e comprovante.'});
    if(review)alerts.push({level:'warning',title:'Classificações pendentes',note:review+' lançamento(s) com categoria genérica no período selecionado. Revise antes de interpretar o orçamento.'});
    const timestamp=Date.parse(state.snapshot?.generatedAt||state.snapshot?.updatedAt||'');
    if(imported&&Number.isFinite(timestamp)&&Date.now()-timestamp>72*3600000){
      alerts.push({level:'warning',title:'Arquivo desatualizado',note:'A origem tem mais de 72 horas. Não utilizar esse saldo como disponibilidade atual sem verificar o banco.'});
    }
    if(imported&&!state.transactions.length&&!state.obligations.length)
      alerts.push({level:'warning',title:'Cobertura financeira limitada',note:'Não há transações nem obrigações importadas. O saldo isolado não permite avaliar fluxo, dívidas ou gastos.'});
    const chosen=alerts.slice(0,3);
    const root=$('attention-list');
    $('attention-count').textContent=!imported?'Aguardando fonte':chosen.length?chosen.length+' sinais para revisar':'Nenhum alerta detectado';
    root.innerHTML=!imported?'<p class="fv-empty">Importe dados privados para avaliar pendências reais e qualidade da informação.</p>':
      chosen.length?chosen.map(x=>
        '<div class="fv-alert-item" data-level="'+x.level+'"><i class="fv-alert-marker" aria-hidden="true"></i><div><strong>'+escapeHTML(x.title)+'</strong><p>'+escapeHTML(x.note)+'</p></div></div>'
      ).join(''):'<p class="fv-empty">Nenhum alerta automático nesta fonte. Isso não garante ausência de obrigações externas.</p>';
    const due=state.obligations.filter(x=>{const d=daysFromToday(x.dueDate);return d!==null&&d>=0&&d<=state.dueDays;})
      .sort((a,b)=>plain(a.dueDate).localeCompare(plain(b.dueDate)));
    $('due-timeline').innerHTML=!imported?'<p class="fv-empty">Nenhum calendário carregado.</p>':
      !state.obligations.length?'<p class="fv-empty">Nenhum compromisso cadastrado na fonte importada.</p>':
      !due.length?'<p class="fv-empty">Nenhum vencimento identificado nos próximos '+state.dueDays+' dias nesta fonte.</p>':
      due.slice(0,7).map(x=>{
        const amt=x.amount===undefined||x.amount===null?'Valor não informado':money(x.amount);
        const status=x.paymentConfirmed===true?'Quitação confirmada':x.status==='paid'?'Marcado como pago, sem comprovação':'Previsto / não conciliado';
        return '<div class="fv-due-item"><time class="fv-due-date" datetime="'+escapeHTML(x.dueDate)+'">'+escapeHTML(x.dueDate.slice(8,10)+'/'+x.dueDate.slice(5,7))+'</time><div><strong>'+escapeHTML(x.name||x.description||'Compromisso')+'</strong><small>'+escapeHTML(status)+'</small></div><b class="fv-due-amount">'+escapeHTML(amt)+'</b></div>';
      }).join('');
    document.querySelectorAll('.fv-due-range').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.days)===state.dueDays)));
  }
  function renderHousing() {
    const panel=$('housing-breakdown');
    const history=state.housingHistory.filter(x=>/^\d{4}-\d{2}$/.test(plain(x.referenceMonth||x.month))).slice().sort((a,b)=>plain(a.referenceMonth||a.month).localeCompare(plain(b.referenceMonth||b.month)));
    panel.hidden=!history.length;
    if(!history.length){$('housing-comparison').innerHTML='';return;}
    // The public app never contains amounts; every value below comes from a locally imported private file.
    const source=Array.isArray(state.snapshot?.observedBankPayments)?state.snapshot.observedBankPayments:null;
    const evidence=source?source.map(x=>({
      date:plain(x.postingDate||x.date).slice(0,10),
      amount:number(x.amountBRL??x.amount),
      kind:plain(x.paymentType||''),
      agreementInOctober:plain(x.agreementInOctober||'')
    })):
      state.transactions.filter(x=>x.accountType==='BANK'&&x.direction==='debit'&&/CONDOM.*(VALE.*PINHEIROS|CONJ RES)/.test(normal(x.description+' '+x.merchant)))
        .map(x=>({date:x.date,amount:x.amount,kind:plain(x.original?.paymentType||x.original?.subcategory||''),agreementInOctober:''}));
    function kindLabel(x) {
      const kind=normal(x.kind);
      if(kind==='REGULAR_MONTHLY_FEE'||kind.includes('MENSALIDADE NORMAL'))return 'Mensalidade normal';
      if(kind==='AGREEMENT_INSTALLMENT'||kind.includes('ACORDO')){
        if(x.agreementInOctober==='continues'||kind.includes('ACORDO VIGENTE'))return 'Acordo mantido em outubro';
        if(x.agreementInOctober==='not_in_current_schedule'||kind.includes('SEGUNDA PARCELA'))return 'Segundo acordo · fora do calendário de outubro';
        return 'Parcela de acordo';
      }
      return 'Tipo da cobrança a conciliar';
    }
    $('housing-comparison').innerHTML=history.map(record=>{
      const month=plain(record.referenceMonth||record.month);
      const regular=Math.max(0,Math.trunc(number(record.regularMonthlyObligations??record.regularCount)));
      const agreements=Math.max(0,Math.trunc(number(record.agreementInstallments??record.agreementCount)));
      const found=evidence.filter(x=>x.date.slice(0,7)===month);
      const total=found.reduce((sum,x)=>sum+x.amount,0);
      const label=month.slice(5,7)+'/'+month.slice(0,4);
      const bankNote=found.length?
        found.length+' débitos registrados neste mês, somando '+money(total)+'. Competência de cada boleto não confirmada.':
        'Nenhum débito nominal localizado para este mês nesta fonte; ausência de registro não prova atraso.';
      const detail=found.length?
        '<div class="fv-housing-postings">'+found.map(x=>'<div><span>'+escapeHTML(kindLabel(x))+'</span><b>'+money(x.amount)+'</b></div>').join('')+'</div>':'';
      const last=record.lastKnownAmountsFromSeptember;
      const reference=last && last.confirmedOctoberValues===false?
        '<p class="fv-housing-reference">Últimos valores observados, somente para referência: mensalidade '+money(last.regularMonthlyBRL)+' e acordo '+money(last.continuingAgreementBRL)+'. Total condicional '+money(last.illustrativeTotalIfUnchangedBRL)+', se os valores não tiverem mudado. Não representa boleto ou quitação de outubro.</p>':'';
      return '<article class="fv-housing-card"><span class="fv-housing-month">'+escapeHTML(label)+'</span>'+
        '<div class="fv-housing-counts"><div><span>Mensalidade normal</span><strong>'+regular+'</strong></div><div><span>Parcelas de acordo</span><strong>'+agreements+'</strong></div></div>'+
        '<p>'+escapeHTML(bankNote)+'</p>'+detail+reference+'</article>';
    }).join('');
  }
  function renderObligations() {
    const items=state.obligations.slice().sort((a,b)=>plain(a.dueDate).localeCompare(plain(b.dueDate)));
    $('obligation-count').textContent=items.length+' compromissos';
    if (!items.length){$('obligation-list').innerHTML='<div class="fv-empty">Sem obrigações verificadas na fonte. Cadastre para montar o calendário.</div>';return;}
    $('obligation-list').innerHTML=items.map(x=>{
      const amount=x.amount === null || x.amount === undefined ? null : number(x.amount);
      const status=x.paymentConfirmed===true?'paid':(x.status==='paid'||x.status==='review')?'review':'pending';
      const statusLabel=status==='paid'?'Quitação confirmada':status==='review'?'A conciliar':'Previsto / sem quitação comprovada';
      const kind=x.kind==='regular'||x.kind==='monthly'?'Mensalidade normal':x.kind==='agreement'?'Parcela de acordo':'Obrigação geral';
      const competence=x.competence||x.referenceMonth;
      const due=x.dueDate?'Vencimento '+labelDate(x.dueDate):'Vencimento não informado';
      return '<div class="fv-obligation"><div><strong>'+escapeHTML(x.name||x.description||'Compromisso')+'</strong><small>'+escapeHTML(x.category||'Categoria pendente')+' · '+kind+' · '+due+(competence?' · Competência '+escapeHTML(competence):'')+'</small></div><b>'+(amount===null?'Valor não informado':money(amount))+'</b><span class="fv-status '+status+'">'+statusLabel+'</span></div>';
    }).join('');
  }
  function renderAccounts() {
    const accounts=Array.isArray(state.snapshot?.accounts)?state.snapshot.accounts:[];
    const declaredMoney=(v)=>v!==null&&v!==undefined&&plain(v).trim()!==''&&Number.isFinite(Number(v))?money(v):null;
    $('account-list').innerHTML=accounts.length?accounts.map(x=>{
      const bank=plain(x.type).toUpperCase()==='BANK';
      const amount=bank?declaredMoney(x.balance):null;
      return '<div class="fv-row"><div><strong>'+escapeHTML(x.institution||x.bank||x.name||'Instituição não informada')+'</strong><small>'+escapeHTML(x.name||'')+' · '+(bank?'Conta bancária':'Cartão de crédito')+'</small></div><b>'+(bank?(amount||'Saldo não informado'):'Fatura na seção ao lado')+'</b></div>';
    }).join(''):defaultText;
    const bills=Array.isArray(state.snapshot?.bills)?state.snapshot.bills:[];
    const loans=Array.isArray(state.snapshot?.loans)?state.snapshot.loans:[];
    const bs=bills.map(x=>
      '<div class="fv-row"><div><strong>'+escapeHTML(x.bank||x.name||'Fatura')+'</strong><small>Vencimento '+labelDate(x.dueDate)+' · '+escapeHTML(x.status||x.payment_status||'A verificar')+'</small></div><b>'+escapeHTML(declaredMoney(x.totalAmount??x.amount)||'Valor oficial não informado')+'</b></div>'
    );
    const ls=loans.map(x=>
      '<div class="fv-row"><div><strong>'+escapeHTML(x.name||x.productName||'Empréstimo')+'</strong><small>'+escapeHTML(x.status||'Contrato')+' · Saldo contratual informado na fonte, se disponível</small></div><b>'+escapeHTML(declaredMoney(x.outstandingBalance??x.contractOutstandingBalance)||'Saldo não informado')+'</b></div>'
    );
    $('card-debt-list').innerHTML=bs.concat(ls).join('')||'<div class="fv-empty">O valor oficial da fatura e o calendário contratual não constam deste arquivo. Compras futuras não são uma fatura fechada.</div>';
  }
  function updateFilters() {
    const acc=new Set(state.transactions.map(accountLabel).filter(Boolean));
    const cat=new Set(state.transactions.map(x=>reclassify(x)).filter(Boolean));
    function replace(id,items,label){const elem=$(id),prev=elem.value;elem.innerHTML='<option value="">'+label+'</option>'+[...items].sort((a,b)=>a.localeCompare(b,'pt-BR')).map(v=>'<option value="'+escapeHTML(v)+'">'+escapeHTML(v)+'</option>').join('');if([...items].includes(prev))elem.value=prev;}
    replace('filter-account',acc,'Todas as contas');
    replace('filter-category',cat,'Todas as categorias');
  }
  function listTransactions() {
    const term=normal($('search-tx').value),account=$('filter-account').value,cat=$('filter-category').value,nature=$('filter-nature').value;
    const rows=state.transactions.filter(x=>{
      if(state.month&&x.date.slice(0,7)!==state.month)return false;
      if(account&&accountLabel(x)!==account)return false;
      if(cat&&reclassify(x)!==cat)return false;
      if(nature==='review'&&!['Outros','Compras','Transfers','Transfer - PIX'].includes(reclassify(x)))return false;
      if(nature==='credit'||nature==='debit'){if(x.direction!==nature)return false;}
      return !term||normal(x.description+' '+x.merchant+' '+x.account+' '+reclassify(x)).includes(term);
    }).sort((a,b)=>b.date.localeCompare(a.date));
    const display=rows.slice(0,state.page);
    $('transaction-count').textContent=rows.length+' lançamentos encontrados · '+state.transactions.length+' importados';
    $('transaction-list').innerHTML=display.length?display.map(x=>{
      const selected=reclassify(x);
      const options=categories.map(c=>'<option value="'+escapeHTML(c)+'" '+(selected===c?'selected':'')+'>'+escapeHTML(c)+'</option>').join('');
      const isBankDebit=x.accountType==='BANK'&&x.direction==='debit';
      const isCardDebit=x.accountType==='CREDIT'&&x.direction==='debit';
      const valueClass=isBankDebit?'out':(x.accountType==='BANK'&&!isBankDebit?'in':'');
      const sign=isBankDebit?'−':(x.accountType==='BANK'&&!isBankDebit?'+':'');
      const review=['Outros','Compras','Transfers','Transfer - PIX'].includes(selected);
      return '<article class="fv-tx"><span class="fv-tx-date">'+labelDate(x.date)+'</span>'+
        '<div class="fv-tx-title">'+escapeHTML(x.description)+'<small>'+escapeHTML(x.account)+' · '+(x.accountType==='CREDIT'?(isCardDebit?'Crédito / pagamento':'Compra no cartão'):(x.direction==='debit'?'Saída bancária':'Entrada bancária'))+'</small></div>'+
        '<label class="fv-tx-cat"><span class="fv-sr-only">Categoria para '+escapeHTML(x.description)+'</span><select aria-label="Categoria de '+escapeHTML(x.description)+'" data-key="'+escapeHTML(x.key)+'">'+options+'</select>'+(review?'<span class="fv-tx-review">Classificação requer revisão</span>':'')+'</label>'+
        '<span class="fv-tx-amount '+valueClass+'">'+sign+money(x.amount)+'</span></article>';
    }).join(''):'<div class="fv-empty">Nenhum lançamento corresponde aos filtros.</div>';
    $('page-info').textContent='Exibindo '+display.length+' de '+rows.length;
    $('load-more').hidden=rows.length<=state.page;
  }
  function render() {
    const months=[...new Set([...state.transactions.map(x=>x.date.slice(0,7)),...state.housingHistory.map(x=>plain(x.referenceMonth||x.month))].filter(x=>/^\d{4}-\d{2}$/.test(x)))].sort().reverse();
    const monthSel=$('month-select');
    if(!months.includes(state.month))state.month=months[0]||'';
    monthSel.disabled=!months.length;
    monthSel.innerHTML=months.length?months.map(m=>'<option value="'+m+'" '+(m===state.month?'selected':'')+'>'+m.slice(5,7)+'/'+m.slice(0,4)+'</option>').join(''):'<option value="">Sem período importado</option>';
    $('period-label').textContent='Competência: '+(state.month?state.month.slice(5,7)+'/'+state.month.slice(0,4):'sem período');
    const meta=state.snapshot?.generatedAt||state.snapshot?.updatedAt;
    const timestamp=Date.parse(meta||'');
    $('updated-label').textContent='Atualização da fonte: '+(Number.isFinite(timestamp)?new Date(timestamp).toLocaleString('pt-BR',{timeZone:'America/Sao_Paulo'}):'não informada');
    const partial=!!state.snapshot?.transactionsRecent&&!Array.isArray(state.snapshot?.transactions);
    const age=Number.isFinite(timestamp)?Date.now()-timestamp:null;
    const stale=age!==null&&age>72*3600000;
    const quality=partial?'partial':stale?'stale':state.transactions.length||state.snapshot?.accounts?.length?'imported':'partial';
    const qualityLabel={partial:'Cobertura parcial',stale:'Fonte desatualizada',imported:'Arquivo local importado'}[quality];
    $('data-quality').dataset.quality=quality;
    $('data-quality').textContent=qualityLabel;
    $('coverage-label').textContent=!state.transactions.length?'Cobertura: sem extrato bancário completo':partial?
      'Cobertura PARCIAL: '+state.transactions.length+' registros recentes':'Cobertura: '+state.transactions.length+' lançamentos importados';
    renderOverview();
    renderObligations();
    renderHousing();
    renderAccounts();
    renderDecisionArea();
    updateFilters();
    listTransactions();
    $('export-review').disabled=false;
    $('connection-state').textContent='Arquivo local · sem conexão bancária nesta página';
    const dot=document.querySelector('.fv-state-dot');
    dot.classList.toggle('is-loaded',quality==='imported');
    setBanner(qualityLabel,partial?
      'A fonte inclui apenas um subconjunto recente. Os fluxos não equivalem necessariamente ao mês inteiro.':
      stale?'Os valores dependem de uma atualização bancária antes de qualquer decisão de liquidez.':
      'Dados locais importados. Verifique origem, cobertura e conciliação; nenhum arquivo foi enviado ao servidor.',
      quality==='imported'?'loaded':'');
  }
  $('privacy-toggle').addEventListener('click',()=>{
    const hidden=document.body.dataset.privacy!=='on';
    document.body.dataset.privacy=hidden?'on':'off';
    const button=$('privacy-toggle');
    button.setAttribute('aria-pressed',String(hidden));
    button.setAttribute('aria-label',hidden?'Mostrar valores visíveis na tela':'Ocultar valores visíveis na tela');
    button.textContent=hidden?'Mostrar valores':'Ocultar valores';
  });
  $('nav-toggle').addEventListener('click',()=>{
    const show=$('nav-toggle').getAttribute('aria-expanded')!=='true';
    $('nav-toggle').setAttribute('aria-expanded',String(show));
    $('dashboard-nav').dataset.open=String(show);
  });
  document.addEventListener('keydown',ev=>{
    if(ev.key==='Escape'&&$('nav-toggle').getAttribute('aria-expanded')==='true'){
      $('nav-toggle').setAttribute('aria-expanded','false');
      $('dashboard-nav').dataset.open='false';
      $('nav-toggle').focus();
    }
  });
  document.querySelectorAll('.fv-due-range').forEach(button=>button.addEventListener('click',()=>{
    state.dueDays=Number(button.dataset.days)===30?30:7;
    renderDecisionArea();
  }));
  $('import-data').addEventListener('click',()=> $('finance-file').click());
  $('finance-file').addEventListener('change',async function(ev){
    const file=ev.target.files?.[0];if(!file)return;
    if(file.size > 15*1024*1024){setBanner('Arquivo grande demais','Limite de 15 MB nesta importação.','error');return;}
    try {
      const snapshot=JSON.parse(await file.text());
      const rows=Array.isArray(snapshot.transactions)?snapshot.transactions:Array.isArray(snapshot.transactionsRecent)?snapshot.transactionsRecent:null;
      const housing=Array.isArray(snapshot.housingSchedule)?snapshot.housingSchedule:(snapshot.type==='housing_obligation_reconciliation'&&Array.isArray(snapshot.history)?snapshot.history:[]);
      if(!rows && !Array.isArray(snapshot.accounts) && !housing.length)throw Error('O arquivo não possui contas, transações ou histórico de obrigações reconhecíveis.');
      state.snapshot=snapshot;state.fileName=file.name;
      state.transactions=(rows||[]).map(normalizeRecord);
      state.obligations=Array.isArray(snapshot.obligations)?snapshot.obligations.map(x=>({...x})):[];
      state.housingHistory=housing.map(x=>({...x}));
      state.overrides=snapshot.classificationOverrides && typeof snapshot.classificationOverrides==='object'?{...snapshot.classificationOverrides}:{};
      for (const tx of state.transactions)tx.category=updateCategory(tx);
      const months=[...new Set([...state.transactions.map(x=>x.date.slice(0,7)),...housing.map(x=>plain(x.referenceMonth||x.month))])].sort();
      state.month=months.includes(currentMonth())?currentMonth():(months[months.length-1]||currentMonth());
      state.page=40;render();
    }catch(e){setBanner('Não foi possível importar',plain(e.message||e),'error');}
    ev.target.value='';
  });
  $('clear-data').addEventListener('click',()=>{
    state.snapshot=null;state.transactions=[];state.obligations=[];state.housingHistory=[];state.overrides={};state.month='';state.dueDays=7;state.fileName='';state.page=40;
    ['balance-value','inflows-value','outflows-value','net-value','work-value','commitments-value','next-due-value','uber-value','ninety-nine-value','vehicle-value'].forEach(id=>$(id).textContent='—');
    $('free-cash-value').textContent='Não disponível';$('next-due-meta').textContent='Sem calendário importado.';$('commitments-meta').textContent='Valores declarados na fonte.';
    ['income-breakdown','expense-breakdown','daily-chart','budget-list','obligation-list','account-list','card-debt-list','transaction-list'].forEach(id=>$(id).innerHTML=defaultText);
    $('connection-state').textContent='Modo privado · sem dados carregados';document.querySelector('.fv-state-dot').classList.remove('is-loaded');
    $('period-label').textContent='Período: não selecionado';$('updated-label').textContent='Última sincronização: não disponível';$('coverage-label').textContent='Cobertura: aguardando dados';
    $('transaction-count').textContent='Sem lançamentos';$('export-review').disabled=true;$('month-select').disabled=true;$('month-select').innerHTML='<option value="">Sem dados</option>';$('flow-details').innerHTML='';$('housing-comparison').innerHTML='';$('housing-breakdown').hidden=true;
    $('attention-list').innerHTML='<p class="fv-empty">Importe dados privados para avaliar pendências reais.</p>';
    $('attention-count').textContent='Aguardando fonte';$('due-timeline').innerHTML='<p class="fv-empty">Nenhum calendário de obrigações carregado.</p>';
    document.querySelectorAll('.fv-due-range').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.days)===7)));
    $('data-quality').dataset.quality='empty';$('data-quality').textContent='Sem dados';
    setBanner('Sessão limpa','Informações importadas foram descartadas da memória desta página.','');
  });
  ['search-tx','filter-account','filter-category','filter-nature'].forEach(id=>$(id).addEventListener(id==='search-tx'?'input':'change',()=>{state.page=40;listTransactions();}));
  $('month-select').addEventListener('change',ev=>{state.month=ev.target.value;renderOverview();renderDecisionArea();listTransactions();$('period-label').textContent='Competência: '+state.month.slice(5,7)+'/'+state.month.slice(0,4);});
  $('load-more').addEventListener('click',()=>{state.page+=40;listTransactions();});
  $('transaction-list').addEventListener('change',ev=>{
    const target=ev.target;if(!(target instanceof HTMLSelectElement)||!target.dataset.key)return;
    state.overrides[target.dataset.key]=target.value;
    const tx=state.transactions.find(x=>x.key===target.dataset.key);
    if(tx)tx.category=target.value;
    renderOverview();renderDecisionArea();updateFilters();listTransactions();
  });
  $('obligation-form').addEventListener('submit',ev=>{
    ev.preventDefault();const data=new FormData(ev.currentTarget);
    const name=plain(data.get('name')).trim(),amount=number(data.get('amount')),dueDate=plain(data.get('dueDate'));
    if(!name||!(amount>0)||!(/^\d{4}-\d\d-\d\d$/.test(dueDate)))return;
    state.obligations.push({name,amount,dueDate,category:plain(data.get('category')),kind:plain(data.get('kind')||'other'),status:'pending',paymentConfirmed:false,source:'manual-session'});
    renderObligations();renderOverview();renderDecisionArea();ev.currentTarget.reset();
  });
  $('export-review').addEventListener('click',()=>{
    const payload={schemaVersion:'2.0',exportedAt:new Date().toISOString(),sourceFileName:state.fileName,classificationOverrides:state.overrides,obligations:state.obligations,housingSchedule:state.housingHistory,notes:'Correções locais pendentes de ingestão, sem alteração direta no Banco MCP'};
    const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');a.href=url;a.download='financeiro-revisao-'+today()+'.json';document.body.appendChild(a);a.click();a.remove();URL.revokeObjectURL(url);
  });
  document.querySelectorAll('.fv-nav a').forEach(link=>link.addEventListener('click',()=>{
    $('nav-toggle').setAttribute('aria-expanded','false');$('dashboard-nav').dataset.open='false';
    document.querySelectorAll('.fv-nav a').forEach(a=>a.removeAttribute('aria-current'));
    link.setAttribute('aria-current','location');
  }));
})();
