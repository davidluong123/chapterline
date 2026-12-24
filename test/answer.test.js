import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const read = vm.runInNewContext(readFileSync(new URL('../public/answer.js', import.meta.url), 'utf8') + ';(t) => JSON.stringify(readAnswer(t))');
const ch = (name) => `{"name":"${name}","memorise":[{"t":"t","a":"a } \\" {","w":"","from":""}],"understand":["u"],"read":[],"check":{"q":"q","a":"a"}}`;
const link = '{"from":1,"to":2,"why":"w"}';
const get = (t) => JSON.parse(read(t));

test('reads a normal answer, with or without text around it', () => {
  const good = `{"title":"T","chapters":[${ch('A')},${ch('B')}],"links":[${link}]}`;
  for (const t of [good, '\n\n```json\n' + good + '\n```']) { const d = get(t); assert.equal(d.chapters.length, 2); assert.equal(d.links.length, 1); }
});
test('recovers the real slip Qwen made: list closed after chapter 1', () => {
  const d = get(`\n\n{"title":"Digital Electronics","chapters":[${ch('A')}],"name2":"B","chapters_continued":null},${ch('B')},${ch('C')}],"links":[${link}]}`);
  assert.deepEqual(d.chapters.map((c) => c.name), ['A', 'B', 'C']); assert.equal(d.title, 'Digital Electronics'); assert.equal(d.links.length, 1);
});
test('recovers from an extra closing bracket', () => {
  assert.equal(get(`{"title":"T","chapters":[${ch('A')}},${ch('B')}],"links":[]}`).chapters.length, 2);
});
test('reads the one-object-per-line format', () => {
  const d = get(`{"title":"T"}\n${ch('A')}\n${ch('B')}\n{"links":[${link}]}\n`);
  assert.deepEqual([d.title, d.chapters.map((c) => c.name).join(), d.links.length], ['T', 'A,B', 1]);
});
test('never loses a chapter that lands in the wrong place, even when the JSON is valid', () => {
  const flat = (n) => ch(n).slice(1, -1);
  for (const t of [`{"title":"T","chapters":[${ch('A')}],${flat('B')},${flat('C')},"links":[${link}]}`, `{"title":"T","chapters":[${ch('A')}],${flat('B')}}],${flat('C')}}],"links":[${link}]}`]) {
    const d = get(t); assert.deepEqual(d.chapters.map((c) => c.name), ['A', 'B', 'C']); assert.equal(d.chapters[1].check.q, 'q'); assert.equal(d.links.length, 1);
  }
});
test('says incomplete instead of quietly losing a chapter', () => {
  assert.equal(get(`{"title":"T","chapters":[${ch('A')},{"name":"B","memorise":[{"t":"x"`), null);
  assert.equal(get('sorry'), null);
});
