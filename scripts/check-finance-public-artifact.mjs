import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

const route=resolve('dist/dashboard/index.html');
const script=resolve('dist/scripts/finance-v2.js');
const html=readFileSync(route,'utf8');
const js=readFileSync(script,'utf8');
const forbidden=[
  {name:'build-time private data import',test:/bankSnapshot\.generated\.json|from\s+['"][^'"]*financeSnapshot/i},
  {name:'inline bank transaction payload',test:/(?:\{\s*["']transactions["']\s*:)|(?:["']transactionsRecent["']\s*:\s*\[)/i},
  {name:'literal BRL values in static route',test:/R\$\s*\d+(?:[.,]\d{2})\b/},
  {name:'identity number in markup',test:/\b\d{3}\.\d{3}\.\d{3}-\d{2}\b/}
];
for(const item of forbidden){
  if(item.test.test(html))throw Error('Static dashboard publication gate FAILED: '+item.name);
}
if(/MARIA DO CARMO|VALE DOS PINHEIROS|CONJ RES VALE/i.test(js))
  throw Error('Static dashboard publication gate FAILED: known personal beneficiary pattern leaked to the browser bundle');
if(!html.includes('id="finance-file"')||!html.includes('id="month-select"'))
  throw Error('Static dashboard publication gate FAILED: local-only import controls missing');
if(html.includes('data-astro-transition')&&html.includes('bankSnapshot'))
  throw Error('Static dashboard publication gate FAILED: suspicious bank snapshot in rendered route');
if(statSync(route).size>150000)
  throw Error('Static dashboard publication gate FAILED: unexpected HTML payload size > 150 KB');
console.log('STATIC_FINANCE_GATE_PASS route=data-free, client=no personal-payee patterns, private imports=none, source=local import only');
console.log('RELEASE_BLOCKED: authentication and visual/security review remain external requirements; this check is not proof of authorization.');
