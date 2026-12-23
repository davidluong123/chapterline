import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const study = vm.runInNewContext(readFileSync(new URL('../public/study.js', import.meta.url), 'utf8') + ';study');
const p = (t, a, e) => ({ l: 'm', t, a, e });
const map = { ch: [
  { n: 'Gates', it: [p('AND', '1 only if all inputs are 1'), p('OR', '1 if any input is 1'), p('XOR', '1 when inputs differ'), { l: 'u', t: 'idea' }] },
  { n: 'Boolean', it: [p('De Morgan 1', 'NOT(A AND B) = NOT A OR NOT B', 'Exam last year'), p('De Morgan 2', 'NOT(A OR B) = NOT A AND NOT B')] },
  { n: 'Adder', it: [p('Sum', 'A XOR B'), p('Carry', 'A AND B'), p('Sum again', 'A XOR B')] },
], ln: [[0, 1, 'gates first'], [1, 2, 'simplify it']] };

test('every quiz question has its answer once and no repeated options', () => {
  for (let k = 0; k < 200; k++) for (const q of study.quiz(map)) {
    assert.equal(q.options.filter((o) => o === q.a).length, 1);
    assert.equal(new Set(q.options).size, q.options.length);
    assert.ok(q.options.length >= 2 && q.options.length <= 4);
  }
});
test('two points with the same answer never appear as right and wrong', () => {
  for (let k = 0; k < 200; k++) { const q = study.quiz(map).find((x) => x.t === 'Sum'); assert.equal(q.options.filter((o) => o === 'A XOR B').length, 1); }
});
test('missed and tested points come first', () => {
  const o = study.order(study.points(map), ['OR']); assert.equal(o[0].t, 'OR'); assert.equal(o[1].t, 'De Morgan 1');
  for (let k = 0; k < 50; k++) assert.ok(study.quiz(map, { missed: ['OR'], max: 2 }).some((q) => q.t === 'OR'));
});
test('respects the chapter filter and tiny maps', () => {
  assert.ok(study.quiz(map, { chapters: (i) => i === 1 }).every((q) => q.i === 1));
  assert.equal(study.quiz({ ch: [{ n: 'x', it: [p('a', 'b')] }], ln: [] }).length, 0);
});
test('sends the student to the shaky chapter that comes first', () => {
  const a = (...x) => ({ ...study.advise(map, ...x) });
  assert.deepEqual(a([2, 2, 1]), { worst: 2, first: 1, why: 'simplify it' });
  assert.deepEqual(a([2], { 0: 'lost' }), { worst: 2, first: 0, why: '' });
  assert.deepEqual(a([2]), { worst: 2, first: 2, why: '' });
  assert.equal(study.advise(map, []), null);
});
