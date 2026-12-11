import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatAmount, parseAmount } from '../src/money.js';

test('reads amounts as cents', () => {
  assert.equal(parseAmount('12.50'), 1250);
  assert.equal(parseAmount('12.5'), 1250);
  assert.equal(parseAmount('12'), 1200);
  assert.equal(parseAmount('0.05'), 5);
});

test('refuses text that is not an amount', () => {
  for (const text of ['', 'ten', '-5', '1.234', '1,50']) {
    assert.throws(() => parseAmount(text), /is not an amount/);
  }
});

test('writes cents as an amount', () => {
  assert.equal(formatAmount(1250), '12.50');
  assert.equal(formatAmount(5), '0.05');
  assert.equal(formatAmount(0), '0.00');
});
