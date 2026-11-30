'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { wordCount } = require('./wordcount.js');

test('counts simple words', () => {
  assert.strictEqual(wordCount('a b c'), 3);
});
test('ignores trailing and leading whitespace', () => {
  assert.strictEqual(wordCount('a b c '), 3);
  assert.strictEqual(wordCount('  a b'), 2);
});
test('repeated whitespace, tabs and newlines', () => {
  assert.strictEqual(wordCount('a   b\tc\nd'), 4);
});
test('empty and blank strings return 0', () => {
  assert.strictEqual(wordCount(''), 0);
  assert.strictEqual(wordCount(' \t\n '), 0);
});
test('null, undefined and non-strings return 0', () => {
  assert.strictEqual(wordCount(null), 0);
  assert.strictEqual(wordCount(undefined), 0);
  assert.strictEqual(wordCount(42), 0);
  assert.strictEqual(wordCount({}), 0);
});
