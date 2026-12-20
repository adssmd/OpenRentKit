const test = require('node:test');
const assert = require('node:assert/strict');
const k = require('./rent.js');
test('prorate and round half up', () => {
  assert.equal(k.rent('10000', 10, 31),322581);
  assert.equal(k.rent('0.01', 14, 28),1);
  assert.equal(k.rent(12000,29,29),1200000);
});
test('whole units and fixed charge', () => {
  assert.equal(k.electricity(100,115,'8.50',50),17750);
  assert.equal(k.electricity(0,0,10),0);
});
test('negative balance means shortfall', () => assert.equal(k.deposit('100','100.20'),-20));
test('split conserves every paise', () => {
  assert.deepEqual(k.split(100,3),[3334,3333,3333]);
  for(let n=1;n<=100;n++) for(const a of ['0','0.01','10.05','999999999.99']){
    const parts=k.split(a,n);
    assert.equal(parts.reduce((x,y)=>x+y,0),k.paise(a));
    assert.ok(Math.max(...parts)-Math.min(...parts)<=1);
  }
});
test('reject invalid amounts, readings, dates and counts', () => {
  for(const fn of [()=>k.electricity(3,1,8),()=>k.electricity(0,9999999,999999999),
    ()=>k.rent(100,31,30),()=>k.rent(1,1,27),()=>k.split(1,0),()=>k.split(1,1.5),
    ...['','-1','1.234','1e2','NaN'].map(v=>()=>k.paise(v))]) assert.throws(fn,RangeError);
});
