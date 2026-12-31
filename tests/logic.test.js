import test from 'node:test';
import assert from 'node:assert/strict';
import { computeClaim, inr } from '../src/logic.js';

const base = { state:'karnataka', mclr:8.95, promised:'2024-12-31', actual:'2026-12-31',
  tranches:[{amount:4000000, date:'2023-06-01'}], rent:25000, preEmi:18000 };

test('Karnataka rate is MCLR plus 2 and two-year stay interest is sane', () => {
  const r = computeClaim(base);
  assert.equal(r.rate, 10.95);
  assert.equal(r.delayDays, 730);
  assert.ok(Math.abs(r.stayInterest - 876000) < 2000, r.stayInterest);
  assert.equal(r.fee, 1000);
});
test('UP spread is plus 1 and Maharashtra fee is 5000', () => {
  assert.equal(computeClaim({...base, state:'uttarpradesh'}).rate, 9.95);
  assert.equal(computeClaim({...base, state:'maharashtra'}).fee, 5000);
});
test('tranche paid after promised date counts only from payment', () => {
  const late = computeClaim({...base, tranches:[{amount:4000000, date:'2025-12-31'}]});
  const early = computeClaim(base);
  assert.ok(late.stayInterest < early.stayInterest / 1.9);
});
test('withdraw interest exceeds stay interest, refund adds principal', () => {
  const r = computeClaim(base);
  assert.ok(r.withdrawInterest > r.stayInterest);
  assert.equal(Math.round(r.withdrawTotal), Math.round(4000000 + r.withdrawInterest));
});
test('no delay or no payment means no claim', () => {
  assert.equal(computeClaim({...base, actual:'2024-12-31'}).hasDelay, false);
  assert.equal(computeClaim({...base, tranches:[]}).stayInterest, 0);
});
test('carrying cost and monthly interest', () => {
  const r = computeClaim(base);
  assert.ok(Math.abs(r.monthlyInterest - 36500) < 1);
  assert.ok(r.carrying > 1000000 && r.netStay < 0);
});
test('inr formats Indian grouping', () => {
  assert.equal(inr(1234567), '₹12,34,567');
});

import { readFileSync } from 'node:fs';
test('external pre-paint theme and aria-pressed present, no inline script or style', () => {
  const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
  assert.ok(html.includes('<script src="theme.js"></script>'));
  assert.ok(html.includes('aria-pressed'));
  assert.ok(!/<style[\s>]/.test(html));
});
