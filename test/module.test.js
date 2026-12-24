import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const M = vm.runInNewContext(readFileSync(new URL('../public/module.js', import.meta.url), 'utf8') + ';moduleMap');
const plain = (x) => JSON.parse(JSON.stringify(x));
const c = (n) => ({ n, q: '', a: '', it: [{ l: 'm', t: n + ' t', a: 'a', w: '', e: '' }] });
const map = { title: 'T', note: '', ch: [c('Ohm’s law'), c('Kirchhoff')], ln: [[0, 1, 'old']] };

test('adds new chapters and links them back to earlier ones', () => {
  const r = plain(M.join(map, { ch: [c('Thévenin'), c('RC')], ln: [[-1, 0, 'needs Ohm'], [0, 1, 'next'], [-2, 1, 'k']] }));
  assert.deepEqual(r.map.ch.map((x) => x.n), ['Ohm’s law', 'Kirchhoff', 'Thévenin', 'RC']);
  assert.deepEqual(r.map.ln, [[0, 1, 'old'], [0, 2, 'needs Ohm'], [2, 3, 'next'], [1, 3, 'k']]); assert.deepEqual(r.added, [2, 3]);
  assert.equal(map.ch.length, 2);
});
test('updates a chapter with the same name instead of doubling it', () => {
  const r = plain(M.join(map, { ch: [c('KIRCHHOFF')], ln: [[-1, 0, 'again']] }));
  assert.equal(r.map.ch.length, 2); assert.deepEqual(r.updated, [1]); assert.equal(r.map.ln.length, 1);
});
test('never goes past the most chapters a map can hold', () => {
  const r = M.join({ ...map, ch: [...Array(19)].map((_, i) => c('x' + i)), ln: [] }, { ch: [c('a'), c('b')], ln: [[0, 1, 'z']] });
  assert.equal(r.map.ch.length, 20); assert.equal(r.full, true); assert.equal(r.map.ln.length, 0);
});
test('does a few files at a time but always at least one', () => {
  const f = (n) => ({ text: 'x'.repeat(n) });
  assert.equal(M.batch([f(20000), f(20000), f(20000)], 8), 2); assert.equal(M.batch([f(99999), f(10)], 8), 1); assert.equal(M.batch([{ imgs: Array(8) }, { imgs: [1] }], 8), 1); assert.equal(M.batch([], 8), 0);
});
test('opens a saved copy and refuses anything else', () => {
  const o = plain(M.open(JSON.stringify({ chapterline: 1, map, conf: { 0: 'know', 1: 'x', 9: 'know' }, miss: ['a', 5] })));
  assert.equal(o.map.ch.length, 2); assert.deepEqual(o.conf, { 0: 'know' }); assert.deepEqual(o.miss, ['a']);
  for (const bad of ['', '{}', '[]', '{"chapterline":1}', '{"chapterline":1,"map":{"ch":[{"n":"x","it":[{"l":"z","t":"a"}]}]}}']) assert.equal(M.open(bad), null);
});
