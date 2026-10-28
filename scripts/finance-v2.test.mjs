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
  assert.equal(personalRule('Pagamento efetuado|CONDOM CONJ RES VALE PINHEIROS',359.35)?.subcategory,'Condomínio Vale dos Pinheiros');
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
