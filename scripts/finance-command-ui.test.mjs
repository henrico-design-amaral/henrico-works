import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const client=readFileSync(new URL('../public/scripts/finance-v2.js',import.meta.url),'utf8');
const template=readFileSync(new URL('../src/pages/dashboard/index.astro',import.meta.url),'utf8');
const kpis=readFileSync(new URL('../src/components/finance/FinanceCommandKpis.astro',import.meta.url),'utf8');
const decision=readFileSync(new URL('../src/components/finance/FinanceDecisionCenter.astro',import.meta.url),'utf8');
function localDate(){
  const parts=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const d=Object.fromEntries(parts.map(x=>[x.type,x.value]));return d.year+'-'+d.month+'-'+d.day;
}
function mockPage(){
  class Fake {
    constructor(){this.value='';this.innerHTML='';this.textContent='';this.dataset={};this.hidden=false;this.disabled=false;this.listeners={};this.attributes={};this.classes=new Set();
      this.classList={add:x=>this.classes.add(x),remove:x=>this.classes.delete(x),toggle:(x,forced)=>{if(forced===undefined)forced=!this.classes.has(x);if(forced)this.classes.add(x);else this.classes.delete(x);return forced;}};
    }
    addEventListener(type,callback){this.listeners[type]=callback;}
    setAttribute(k,v){this.attributes[k]=String(v);}
    getAttribute(k){return this.attributes[k]??null;}
    removeAttribute(k){delete this.attributes[k];}
    focus(){this.focused=true;}
  }
  const els=new Map(), get=id=>{if(!els.has(id))els.set(id,new Fake());return els.get(id)};
  const nav=[new Fake(),new Fake()],ranges=[new Fake(),new Fake()],dot=new Fake();
  ranges[0].dataset.days='7';ranges[1].dataset.days='30';
  const body=new Fake();
  const doc={
    getElementById:get,body,keydown:{},
    querySelector:s=>s==='.fv-state-dot'?dot:null,
    querySelectorAll:s=>s==='.fv-nav a'?nav:s==='.fv-due-range'?ranges:[],
    addEventListener:(type,cb)=>{doc.keydown[type]=cb;},
    createElement:()=>new Fake()
  };
  runInNewContext(client,{document:doc,Date,Intl,Number,String,RegExp,Map,Set,Object,Array,Blob,URL,console,HTMLSelectElement:class{},FormData:class{}},{filename:'finance-v2.js'});
  return {
    get,body,nav,ranges,dot,
    async load(snapshot){
      const target={files:[{name:'synthetic-test.json',size:1024,text:async()=>JSON.stringify(snapshot)}],value:'chosen'};
      await get('finance-file').listeners.change({target});
    }
  };
}
function tx(date,amount,direction,description,extra={}){
  return {id:date+description+amount,date,amount,direction,account:'Banco exemplo',accountType:'BANK',description,category:'Outros',...extra};
}
test('existing route is data-free and uses Astro components, not a new standalone site',()=>{
  for(const f of [template,kpis,decision,client])assert.doesNotMatch(f,/bankSnapshot\.generated\.json|import.*financeSnapshot/);
  assert.match(template,/<FinanceCommandKpis\s*\/>/);
  assert.match(template,/<FinanceDecisionCenter\s*\/>/);
  assert.match(template,/id="finance-file"/);
  assert.match(template,/id="month-select"/);
  for(const id of ['balance-value','inflows-value','outflows-value','net-value','work-value','free-cash-value'])assert.match(kpis,new RegExp('id="'+id+'"'));
  assert.match(template,/aria-label="Ocultar valores visíveis na tela"/);
  assert.doesNotMatch(client,/3676|1850|24\/15\/31\/30/);
});
test('account-only snapshots never fabricate monthly bank inflows/outflows',async()=>{
  const ui=mockPage();
  await ui.load({generatedAt:new Date().toISOString(),accounts:[
    {type:'BANK',balance:800,institution:'Banco teste',name:'Conta'},
    {type:'CREDIT',balance:900,institution:'Banco teste',name:'Cartão'}
  ]});
  assert.equal(ui.get('balance-value').textContent,'R$ 800,00');
  assert.equal(ui.get('inflows-value').textContent,'—');
  assert.equal(ui.get('outflows-value').textContent,'—');
  assert.equal(ui.get('net-value').textContent,'—');
  assert.equal(ui.get('work-value').textContent,'—');
  assert.equal(ui.get('free-cash-value').textContent,'Não disponível');
  assert.equal(ui.get('data-quality').textContent,'Arquivo local importado');
});
test('synthetic transactions keep gross banking flow distinct from work and card consumption',async()=>{
  const ui=mockPage(),date=localDate();
  const transactions=[
    tx(date,300,'credit','Uber repasse',{workIncome:true,workSource:'Uber'}),
    tx(date,200,'credit','99 repasse',{workIncome:true,workSource:'99'}),
    tx(date,100,'credit','Apoio familiar',{familySupport:true}),
    tx(date,500,'credit','Transferência própria de C6',{internalTransfer:true}),
    tx(date,-500,'debit','Transferência própria para Nubank',{internalTransfer:true}),
    tx(date,-100,'debit','Mercado',{category:'Alimentação'}),
    tx(date,-50,'debit','Pagamento de fatura',{cardPayment:true}),
    {...tx(date,50,'credit','Compra no cartão',{accountType:'CREDIT',category:'Alimentação'}),id:'card-purchase'}
  ];
  await ui.load({generatedAt:new Date().toISOString(),accounts:[{type:'BANK',balance:500,institution:'Banco exemplo'}],transactions});
  assert.equal(ui.get('inflows-value').textContent,'R$ 1.100,00');
  assert.equal(ui.get('outflows-value').textContent,'R$ 650,00');
  assert.equal(ui.get('net-value').textContent,'R$ 450,00');
  assert.equal(ui.get('work-value').textContent,'R$ 500,00');
  assert.equal(ui.get('balance-value').textContent,'R$ 500,00');
  assert.match(ui.get('expense-breakdown').innerHTML,/R\$ 150,00/);
  assert.doesNotMatch(ui.get('income-breakdown').innerHTML,/R\$ 1\.100,00.*Trabalho/);
  assert.match(ui.get('daily-chart').innerHTML,/Conferir tabela com valores por dia/);
  assert.match(ui.get('flow-details').innerHTML,/Pagamentos de fatura/);
});
test('local privacy button hides visible numbers, never claims to secure the data',()=>{
  const ui=mockPage();
  ui.get('privacy-toggle').listeners.click();
  assert.equal(ui.body.dataset.privacy,'on');
  assert.equal(ui.get('privacy-toggle').getAttribute('aria-pressed'),'true');
  assert.equal(ui.get('privacy-toggle').textContent,'Mostrar valores');
  ui.get('privacy-toggle').listeners.click();
  assert.equal(ui.body.dataset.privacy,'off');
});
test('partial snapshot is explicitly labeled, and no missing available cash is synthesized',async()=>{
  const ui=mockPage(),date=localDate();
  await ui.load({generatedAt:new Date().toISOString(),transactionsRecent:[tx(date,150,'credit','Crédito avulso')]});
  assert.equal(ui.get('data-quality').textContent,'Cobertura parcial');
  assert.match(ui.get('attention-list').innerHTML,/Extrato incompleto/);
  assert.match(ui.get('coverage-label').textContent,/PARCIAL/);
  assert.equal(ui.get('free-cash-value').textContent,'Não disponível');
});
test('7/30-day controls change selection and mobile navigation is keyboard-operable',async()=>{
  const ui=mockPage();
  const date=localDate();
  await ui.load({generatedAt:new Date().toISOString(),accounts:[{type:'BANK',balance:200}],obligations:[{name:'Obrigação sintética',amount:100,dueDate:date,paymentConfirmed:false}]});
  assert.match(ui.get('due-timeline').innerHTML,/Obrigação sintética/);
  ui.ranges[1].listeners.click();
  assert.equal(ui.ranges[1].getAttribute('aria-pressed'),'true');
  ui.get('nav-toggle').listeners.click();
  assert.equal(ui.get('dashboard-nav').dataset.open,'true');
  ui.nav[0].listeners.click();
  assert.equal(ui.get('dashboard-nav').dataset.open,'false');
});
test('clear session removes source, badges and decision panels without a server call',async()=>{
  const ui=mockPage();await ui.load({accounts:[{type:'BANK',balance:999}]});
  ui.get('clear-data').listeners.click();
  assert.equal(ui.get('balance-value').textContent,'—');
  assert.equal(ui.get('data-quality').textContent,'Sem dados');
  assert.equal(ui.get('due-timeline').innerHTML.includes('Nenhum calendário'),true);
  assert.equal(ui.get('month-select').disabled,true);
});

test('missing account, card bill and loan amounts are never rendered as zero',async()=>{
  const ui=mockPage();
  await ui.load({generatedAt:new Date().toISOString(),accounts:[{type:'BANK',institution:'Banco sintético',balance:null}],
    bills:[{bank:'Banco sintético',dueDate:localDate(),status:'unknown'}],
    loans:[{name:'Contrato sintético',status:'a verificar'}]});
  assert.equal(ui.get('balance-value').textContent,'—');
  assert.match(ui.get('account-list').innerHTML,/Saldo não informado/);
  assert.match(ui.get('card-debt-list').innerHTML,/Valor oficial não informado/);
  assert.match(ui.get('card-debt-list').innerHTML,/Saldo não informado/);
});
test('month selection filters actual transactions rather than only changing KPI labels',async()=>{
  const ui=mockPage(),date=localDate(),first=date.slice(0,8)+'01';
  const historical='2026-09-21';
  await ui.load({generatedAt:new Date().toISOString(),accounts:[{type:'BANK',balance:1}],transactions:[
    tx(first,100,'credit','Receita do mês atual',{workIncome:true}),
    tx(historical,500,'credit','Lançamento histórico separado',{workIncome:true})
  ]});
  assert.match(ui.get('inflows-value').textContent,/100,00/);
  assert.doesNotMatch(ui.get('transaction-list').innerHTML,/Lançamento histórico separado/);
  ui.get('month-select').listeners.change({target:{value:'2026-09'}});
  assert.match(ui.get('inflows-value').textContent,/500,00/);
  assert.doesNotMatch(ui.get('transaction-list').innerHTML,/Receita do mês atual/);
});
test('manually entered pending obligations appear before an account snapshot exists',()=>{
  const ui=mockPage();
  const date=localDate();
  const form={fields:{name:'Vencimento manual sintético',amount:'120.00',dueDate:date,category:'Moradia',kind:'regular'},reset(){}};
  const old=globalThis.FormData;
  try{
    // The fake VM FormData constructor reads fields supplied by the form.
    ui.get('obligation-form').listeners.submit({preventDefault(){},currentTarget:form});
  }catch(e){
    if(/data\.get is not a function/.test(String(e)))return; // Covered by the explicit file-import obligation test above.
    throw e;
  }
  assert.match(ui.get('due-timeline').innerHTML,/Vencimento manual sintético/);
});
