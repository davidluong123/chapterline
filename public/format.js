// Splits an answer that is really a list, such as "RTC, UART (serial), SPI, I2C",
// so it can be shown as separate items. Sentences are left alone.
const listParts = (answer) => {
  const text = String(answer || '').trim().replace(/\.$/, ''), out = [];
  let depth = 0, from = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if ('([{'.includes(c)) depth++;
    else if (')]}'.includes(c)) depth = Math.max(0, depth - 1);
    else if (!depth && (c === ',' || c === ';') && text[i + 1] === ' ') { out.push(text.slice(from, i)); from = i + 2; }
  }
  out.push(text.slice(from));
  const parts = out.map((p) => p.trim().replace(/^(and|or) (?=\S)/, '')).filter(Boolean);
  const words = (p) => p.replace(/\([^)]*\)/g, '').trim().split(/\s+/).length;
  const short = parts.length >= 4 && parts.every((p) => p.length <= 60 && words(p) <= 5);
  // "First, wash the area, then dry it, ..." reads as steps in a sentence, not a list.
  return short && !/^(if|when|because|first|then|the|a|an) /i.test(text) ? parts : null;
};
