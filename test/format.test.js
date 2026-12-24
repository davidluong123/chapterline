import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
const parts = vm.runInNewContext(readFileSync(new URL('../public/format.js', import.meta.url), 'utf8') + ';(a) => JSON.stringify(listParts(a))');
const get = (a) => JSON.parse(parts(a));
test('shows real lists as separate items and keeps brackets together', () => {
  assert.deepEqual(get('Digital I/O (GPIO), Analog I/O (PWM, ADC), Timers (RTC), Serial (UART, SPI)'), ['Digital I/O (GPIO)', 'Analog I/O (PWM, ADC)', 'Timers (RTC)', 'Serial (UART, SPI)']);
  assert.equal(get('=, +=, -=, *=, /=').length, 5);
  assert.deepEqual(get('Heat, redness, swelling, pain, and loss of function.').at(-1), 'loss of function');
});
test('leaves sentences, formulas, short lists and big numbers alone', () => {
  for (const a of ['When the price rises, demand falls, supply rises, and the market clears', 'V = I × R', 'Red, green, blue', '1,000,000,000 people', 'The heart pumps blood, which carries oxygen to the cells, removes waste, and helps control temperature', '', undefined]) assert.equal(get(a), null, a);
});
