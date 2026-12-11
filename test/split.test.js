import assert from 'node:assert/strict';
import { test } from 'node:test';
import { splitEvenly } from '../src/split.js';

test('splits a bill that divides evenly', () => {
  assert.deepEqual(splitEvenly(3000, 3), [1000, 1000, 1000]);
  assert.deepEqual(splitEvenly(4550, 2), [2275, 2275]);
});

test('gives one person the whole bill', () => {
  assert.deepEqual(splitEvenly(1999, 1), [1999]);
});

test('refuses a number of people that makes no sense', () => {
  for (const people of [0, -1, 2.5, NaN]) {
    assert.throws(() => splitEvenly(3000, people), /whole number/);
  }
});
