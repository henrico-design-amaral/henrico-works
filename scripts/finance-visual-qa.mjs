import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { strict as assert } from 'node:assert';
import { chromium } from 'playwright';

const port=4175;
const base='http://127.0.0.1:'+port+'/dashboard/';
const directory='qa-artifacts/finance-v2';
mkdirSync(directory,{recursive:true});
const server=spawn('npm',['run','preview','--','--host','127.0.0.1','--port',String(port)],{stdio:'inherit'});
let browser;
const sleep=(ms)=>new Promise(resolve=>setTimeout(resolve,ms));
async function waitServer(){
  for(let i=0;i<45;i++){
    if(server.exitCode!==null)throw Error('Preview server exited unexpectedly');
    try{const r=await fetch(base);if(r.ok)return;}catch{}
    await sleep(500);
  }
  throw Error('Astro preview failed to respond');
}
function dateOffset(n){
  const today=new Intl.DateTimeFormat('en-CA',{timeZone:'America/Sao_Paulo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
  const x=Object.fromEntries(today.map(a=>[a.type,a.value]));
  const d=new Date(Date.UTC(Number(x.year),Number(x.month)-1,Number(x.day)+n,12));
  return d.toISOString().slice(0,10);
}
const now=dateOffset(0),prev=dateOffset(-1),due=dateOffset(3);
const fixture={
  generatedAt:new Date().toISOString(),
  accounts:[
    {name:'Conta exemplo',type:'BANK',bank:'Banco Sintético',balance:2184.36},
    {name:'Cartão exemplo',type:'CREDIT',bank:'Banco Sintético'}
  ],
  liquidity:{status:'unverified'},
  transactions:[
    {id:'w1',date:now,accountType:'BANK',account:'Conta exemplo',description:'Repasse de trabalho fictício',direction:'credit',amount:315.50,workIncome:true,workSource:'Uber',category:'Receita de trabalho'},
    {id:'w2',date:prev,accountType:'BANK',account:'Conta exemplo',description:'Outro repasse fictício',direction:'credit',amount:191.20,workIncome:true,workSource:'99',category:'Receita de trabalho'},
    {id:'m1',date:now,accountType:'BANK',account:'Conta exemplo',description:'Mercado de teste',direction:'debit',amount:-112.40,category:'Alimentação'},
    {id:'m2',date:prev,accountType:'BANK',account:'Conta exemplo',description:'Posto de teste',direction:'debit',amount:-72.60,category:'Combustível'},
    {id:'m3',date:now,accountType:'BANK',account:'Conta exemplo',description:'Pagamento de cartão fictício',direction:'debit',amount:-130,cardPayment:true,category:'Pagamento de cartão'},
    {id:'m4',date:now,accountType:'CREDIT',account:'Cartão exemplo',description:'Compra fictícia no cartão',direction:'credit',amount:130,category:'Alimentação'},
    {id:'m5',date:prev,accountType:'BANK',account:'Conta exemplo',description:'Transferência própria exemplo',direction:'credit',amount:500,internalTransfer:true,category:'Transferência interna'},
    {id:'m6',date:prev,accountType:'BANK',account:'Conta exemplo',description:'Transferência própria exemplo',direction:'debit',amount:-500,internalTransfer:true,category:'Transferência interna'},
    {id:'m7',date:now,accountType:'BANK',account:'Conta exemplo',description:'Entrada de apoio fictício',direction:'credit',amount:80,familySupport:true,category:'Apoio familiar'}
  ],
  obligations:[{name:'Obrigação fictícia',category:'Moradia',amount:225.00,dueDate:due,status:'pending',paymentConfirmed:false}],
  budget:[
    {month:now.slice(0,7),category:'Alimentação',plannedAmount:500,name:'Alimentação'},
    {month:now.slice(0,7),category:'Combustível',plannedAmount:400,name:'Combustível'}
  ],
  bills:[{bank:'Banco Sintético',totalAmount:130,dueDate:due,status:'informado no arquivo'}]
};
const payload=Buffer.from(JSON.stringify(fixture));
const breakpoints=[360,390,768,1024,1440];
try{
  await waitServer();
  browser=await chromium.launch({headless:true,args:['--no-sandbox']});
  for(const width of breakpoints){
    const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.goto(base,{waitUntil:'networkidle'});
    await page.screenshot({path:directory+'/empty-'+width+'.png',fullPage:width===1440});
    await page.locator('#finance-file').setInputFiles({name:'financeiro-sintetico.json',mimeType:'application/json',buffer:payload});
    await page.locator('#data-quality[data-quality=imported]').waitFor();
    assert.match(await page.locator('#balance-value').innerText(),/2\.184,36/);
    assert.match(await page.locator('#inflows-value').innerText(),/1\.086,70/);
    assert.match(await page.locator('#outflows-value').innerText(),/815,00/);
    assert.match(await page.locator('#work-value').innerText(),/506,70/);
    assert.match(await page.locator('#free-cash-value').innerText(),/Não disponível/);
    await page.locator('#privacy-toggle').click();
    assert.equal(await page.locator('#privacy-toggle').getAttribute('aria-pressed'),'true');
    await page.locator('#privacy-toggle').click();
    await page.locator('.fv-due-range[data-days="30"]').click();
    assert.equal(await page.locator('.fv-due-range[data-days="30"]').getAttribute('aria-pressed'),'true');
    if(width<=960){
      await page.locator('#nav-toggle').click();
      assert.equal(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'true');
      await page.locator('#dashboard-nav a[href="#fluxo"]').click();
      assert.equal(await page.locator('#nav-toggle').getAttribute('aria-expanded'),'false');
      await page.locator('#visao-geral').scrollIntoViewIfNeeded();
    }
    const geometry=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth,body:document.body.scrollWidth}));
    assert.ok(geometry.document<=geometry.viewport+2,'Horizontal overflow on '+width+'px: '+JSON.stringify(geometry));
    assert.equal(errors.length,0,'JS browser exceptions on '+width+'px: '+errors.join('; '));
    assert.equal(await page.locator('html').evaluate(el=>getComputedStyle(el).scrollBehavior),'auto');
    await page.screenshot({path:directory+'/populated-'+width+'.png',fullPage:true});
    console.log('VISUAL_QA_PASS width='+width+' synthetic=true navigation=ok data_import=ok overflow=none a11y_reduce_motion=ok');
    await page.close();
  }
  console.log('VISUAL_QA_PASS screenshots='+breakpoints.length*2+' data=synthetic only');
}finally{
  if(browser)await browser.close();
  server.kill('SIGTERM');
}
