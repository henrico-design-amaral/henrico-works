import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { isConsumption, sumConsumption } from './finance-ledger.mjs';
import { matchPersonalRule, normalizeRuleText } from './finance-rules.mjs';

function personalRule(text, amount, date='2026-10-27') {
  return matchPersonalRule({direction:'debit',amount,date},normalizeRuleText(text));
}

test('known rent is user-confirmed and not a generic transfer',()=>{
  const r=personalRule('Transferência enviada pelo Pix|MARIA LESSANDRA TORRES',1250);
  assert.equal(r?.category,'Moradia');
  assert.equal(r?.subcategory,'Aluguel');
});
test('PPF downpayment is extraordinary and date/amount-specific',()=>{
  const r=personalRule('Transferência enviada|AP SOUND CENTRO AUTOMOTIVO LTDA',2000,'2026-10-14');
  assert.equal(r?.category,'Veículo extraordinário');
  assert.match(r?.subcategory??'',/PPF/);
  assert.equal(personalRule('Transferência enviada|AP SOUND CENTRO AUTOMOTIVO LTDA',2100,'2026-10-14'),null);
});
test('condominium, gas, phone and supermarket have specific destinations',()=>{
  assert.equal(personalRule('Pagamento efetuado|CONDOM CONJ RES VALE PINHEIROS',359.35)?.subcategory,'Condomínio Vale dos Pinheiros · tipo a conciliar');
  assert.equal(personalRule('Pagamento efetuado|COMPANHIA DE GAS DE SP COMGAS',28.16)?.subcategory,'Gás / Comgás');
  assert.equal(personalRule('Transferência enviada pelo Pix|CLARO S A',204.15)?.category,'Telefonia');
  assert.equal(personalRule('Compra no débito|CESTTO TABOAO DA SERRA',60.94)?.category,'Alimentação');
});
test('Wellhub and drugstore are health rather than clothes/shopping',()=>{
  assert.equal(personalRule('Compra no débito|Wellhub Melissa Amaral',119.90)?.category,'Saúde');
  assert.equal(personalRule('Compra no débito|DROGASIL1058',37.49)?.subcategory,'Farmácia');
});
test('credit card payments never double-count as consumption',()=>{
  const transactions=[
    {accountType:'BANK',direction:'debit',amount:100,cardPayment:true},
    {accountType:'CREDIT',direction:'debit',amount:100,cardPayment:true},
    {accountType:'CREDIT',direction:'credit',amount:80,cardPayment:false},
    {accountType:'BANK',direction:'debit',amount:20},
    {accountType:'BANK',direction:'debit',amount:500,internalTransfer:true},
    {accountType:'BANK',direction:'debit',amount:50,assetTransfer:true}
  ];
  assert.deepEqual(transactions.map(isConsumption),[false,false,true,true,false,false]);
  assert.equal(sumConsumption(transactions),100);
});
test('public dashboard template does not embed tracked private snapshots',()=>{
  const template=readFileSync(new URL('../src/pages/dashboard/index.astro',import.meta.url),'utf8');
  assert.ok(!template.includes('bankSnapshot.generated.json'));
  assert.ok(!template.includes('financeSnapshot'));
  assert.ok(template.includes('id="month-select"'));
  assert.ok(template.includes('id="finance-file"'));
  assert.match(template,/noindex,nofollow,noarchive/);
});

test('Vale dos Pinheiros private ledger separates monthly charges from agreements without allocating any boleto',()=>{
  const ledger=JSON.parse(readFileSync(new URL('../ops/finance/vale-dos-pinheiros-reconciliation-2026.json',import.meta.url),'utf8'));
  const september=ledger.history.find(item=>item.referenceMonth==='2026-09');
  const october=ledger.history.find(item=>item.referenceMonth==='2026-10');
  assert.equal(september.regularMonthlyObligations,1);
  assert.equal(september.agreementInstallments,2);
  assert.equal(october.regularMonthlyObligations,1);
  assert.equal(october.agreementInstallments,1);
  assert.equal(september.agreementInstallments-october.agreementInstallments,1);
  assert.equal(ledger.observedBankPayments.length,3);
  assert.equal(Math.round(ledger.observedBankPayments.reduce((s,x)=>s+x.amountBRL,0)*100)/100,1306.40);
  assert.ok(ledger.observedBankPayments.every(x=>x.paymentType==='unassigned'&&x.competence===null));
  assert.equal(october.paidStatus,'unverified');
});
test('visual dashboard supports private housingSchedule with no hard-coded financial values',()=>{
  const template=readFileSync(new URL('../src/pages/dashboard/index.astro',import.meta.url),'utf8');
  const client=readFileSync(new URL('../public/scripts/finance-v2.js',import.meta.url),'utf8');
  assert.match(template,/id="housing-comparison"/);
  assert.match(client,/function renderHousing\(\)/);
  assert.match(client,/snapshot\.housingSchedule/);
  assert.match(client,/paymentConfirmed===true/);
  assert.doesNotMatch(template,/Condomínio Vale dos Pinheiros|1\.306,40|359,35|442,43|504,62/);
});
