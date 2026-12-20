'use strict';
// Amounts cross the API boundary in rupees and are returned in integer paise.
const OpenRentKit = (() => {
  function integer(value, max, label) {
    if (!/^\d+$/.test(String(value)) || Number(value) > max)
      throw new RangeError(label + ' must be a whole number from 0 to ' + max);
    return Number(value);
  }
  function paise(value) {
    const s = String(value);
    if (!/^\d{1,9}(\.\d{1,2})?$/.test(s))
      throw new RangeError('Enter a non-negative amount with up to 9 digits and 2 decimal places.');
    const [whole, part = ''] = s.split('.');
    return Number(whole) * 100 + Number(part.padEnd(2, '0'));
  }
  function rent(monthly, days, period) {
    const n = integer(period, 31, 'Month length');
    if (n < 28) throw new RangeError('Month length must be 28–31 days.');
    return Math.round(paise(monthly) * integer(days, n, 'Occupied days') / n);
  }
  function electricity(start, end, rate, fixed = 0) {
    const units = integer(end, 9999999, 'End reading') - integer(start, 9999999, 'Start reading');
    if (units < 0) throw new RangeError('End reading cannot be lower than start.');
    const total = units * paise(rate) + paise(fixed);
    if (!Number.isSafeInteger(total)) throw new RangeError('Total exceeds supported precision.');
    return total;
  }
  function deposit(held, deductions) {
    return paise(held) - paise(deductions);
  }
  function split(amount, count) {
    const n = integer(count, 100, 'People');
    if (!n) throw new RangeError('Enter at least one person.');
    const total = paise(amount);
    return Array.from({length:n}, (_, i) => Math.floor(total/n) + Number(i < total%n));
  }
  return Object.freeze({paise, rent, electricity, deposit, split});
})();
if (typeof module !== 'undefined') module.exports = OpenRentKit;
