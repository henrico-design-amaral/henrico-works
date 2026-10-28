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
  const tagged=new Map(ledger.observedBankPayments.map(x=>[x.amountBRL,x]));
  assert.equal(tagged.get(504.62)?.paymentType,'regular_monthly_fee');
  assert.equal(tagged.get(359.35)?.paymentType,'agreement_installment');
  assert.equal(tagged.get(359.35)?.agreementInOctober,'continues');
  assert.equal(tagged.get(442.43)?.paymentType,'agreement_installment');
  assert.equal(tagged.get(442.43)?.agreementInOctober,'not_in_current_schedule');
  assert.ok(ledger.observedBankPayments.every(x=>x.competence===null));
  assert.deepEqual(october.lastKnownAmountsFromSeptember, {
    regularMonthlyBRL:504.62,
    continuingAgreementBRL:359.35,
    noLongerScheduledAgreementBRL:442.43,
    illustrativeTotalIfUnchangedBRL:863.97,
    confirmedOctoberValues:false
  });
  assert.equal(october.paidStatus,'unverified');
});
test('Sept 28 condominium postings have user-confirmed individual purposes',()=>{
  const beneficiary='Pagamento efetuado|CONDOM CONJ RES VALE PINHEIROS';
  assert.equal(personalRule(beneficiary,504.62,'2026-09-28')?.subcategory,'Condomínio Vale dos Pinheiros · mensalidade normal');
  assert.equal(personalRule(beneficiary,359.35,'2026-09-28')?.subcategory,'Condomínio Vale dos Pinheiros · parcela de acordo vigente');
  assert.equal(personalRule(beneficiary,442.43,'2026-09-28')?.subcategory,'Condomínio Vale dos Pinheiros · segunda parcela de acordo');
  assert.equal(personalRule(beneficiary,504.62,'2026-10-28')?.subcategory,'Condomínio Vale dos Pinheiros · tipo a conciliar');
  assert.equal(personalRule(beneficiary,504.63,'2026-09-28')?.subcategory,'Condomínio Vale dos Pinheiros · tipo a conciliar');
});
test('dashboard respects bank subtype evidence without bundling the three personal payment amounts',()=>{
  const client=readFileSync(new URL('../public/scripts/finance-v2.js',import.meta.url),'utf8');
  assert.match(client,/subcategory:plain\(t\.subcategory\)/);
  assert.match(client,/return 'Moradia · Condomínio mensal'/);
  assert.match(client,/return 'Moradia · Acordo de condomínio'/);
  assert.match(client,/paymentType/);
  assert.match(client,/confirmedOctoberValues===false/);
  assert.doesNotMatch(client,/504\.62|359\.35|442\.43|863\.97/);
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
