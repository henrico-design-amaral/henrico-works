/** Financial classifications used by the Open Finance snapshot. Never equate a bank debit with an economic expense by itself. */
export function isConsumption(item) {
  if (!item || item.internalTransfer === true || item.assetTransfer === true || item.cardPayment === true) return false;
  if (item.accountType === 'BANK') return item.direction === 'debit';
  if (item.accountType === 'CREDIT') return item.direction === 'credit';
  return false;
}
export function isBankCash(item) {
  return item && item.accountType === 'BANK' && (item.direction === 'credit' || item.direction === 'debit');
}
export function sumConsumption(items) {
  return items.filter(isConsumption).reduce((total, item) => total + (Number(item.amount) || 0), 0);
}
