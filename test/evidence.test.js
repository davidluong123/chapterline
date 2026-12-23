import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const evidence = vm.runInNewContext(readFileSync(new URL('../public/evidence.js', import.meta.url), 'utf8') + ';evidence');
const notes = '\n\n=== Pasted notes ===\nNAND is a universal gate. De Morgan: NOT(A AND B) = NOT A OR NOT B. Exam last year asked to draw a half adder and simplify with De Morgan.';
const line = 'Exam last year asked to draw a half adder and simplify with De Morgan';
const run = (o, n = notes, x = '') => ({ ...evidence({ t: '', a: '', w: '', from: '', ...o }, n, x) });

test('removes an exam claim with nothing behind it', () => {
  assert.deepEqual(run({ t: 'NAND gate', a: 'Universal gate', w: 'Key exam concept' }), { w: '', e: '' });
});
test('removes an exam claim that borrows a line about something else', () => {
  assert.deepEqual(run({ t: 'NAND gate', a: 'A universal gate; any circuit can be built from it', w: 'Key exam concept', from: line }), { w: '', e: '' });
});
test('removes an exam claim with made-up words', () => {
  assert.equal(run({ t: 'NAND gate', a: 'x', w: 'In the exam', from: 'NAND was in the 2025 exam paper' }).e, '');
});
test('keeps a real exam claim and shows the words', () => {
  assert.deepEqual(run({ t: 'De Morgan law 1', a: 'NOT(A AND B) = NOT A OR NOT B', w: 'Asked in last year’s exam', from: line }), { w: 'Asked in last year’s exam', e: line });
});
test('accepts words from the exam box and from a tutorial file', () => {
  assert.ok(run({ t: 'Ohm’s law', a: 'V = I × R', w: 'Tutorial question 3', from: 'Q3. Find the current in the 4 Ω resistor' }, notes, 'Q3. Find the current in the 4 Ω resistor.').e);
  assert.ok(run({ t: 'Half adder', a: 'Sum = A XOR B', w: 'Tutorial', from: 'Draw a half adder with labels' }, '=== Tutorial 2.pdf ===\nDraw a half adder with labels').e);
  assert.equal(run({ t: 'Half adder', a: 'Sum = A XOR B', w: 'Tutorial', from: 'Draw a half adder with labels' }, '=== Tutorial 2.pdf ===\nOther\n\n=== Week 2.pdf ===\nDraw a half adder with labels').e, '');
});
test('leaves ordinary reasons alone', () => {
  assert.equal(run({ t: 'XOR', a: 'x', w: 'Used for the half adder sum' }).w, 'Used for the half adder sum');
});
