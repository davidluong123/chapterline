// Reads the AI's answer. Smaller models often close a list too early and carry
// on, which can break the JSON or quietly drop chapters. So this walks through
// the text, reads each named part on its own, and starts a new chapter at every
// "name". Returns null if any chapter is cut off or unreadable.
const readAnswer = (all) => {
  const text = String(all || ''), chapters = [], links = [];
  let title = '', now = null, i = 0;
  // Where the value starting at p ends, taking quotes and brackets into account.
  const endOf = (p) => {
    let depth = 0, quoted = false;
    for (let k = p; k < text.length; k++) {
      const c = text[k];
      if (quoted) { if (c === '\\') k++; else if (c === '"') { quoted = false; if (!depth) return k + 1; } continue; }
      if (c === '"') quoted = true;
      else if (c === '{' || c === '[') depth++;
      else if (c === '}' || c === ']') { depth--; if (depth <= 0) return depth < 0 ? k : k + 1; }
      else if (!depth && (c === ',' || c === '\n')) return k;
    }
    return -1;
  };
  while (i < text.length) {
    if (text[i] !== '"') { i++; continue; }
    const end = endOf(i); if (end < 0) return null;
    const colon = /^\s*:\s*/.exec(text.slice(end, end + 40));
    const key = text.slice(i + 1, end - 1);
    if (!colon) { i = end; continue; }
    const from = end + colon[0].length;
    if (!['title', 'name', 'memorise', 'understand', 'read', 'check', 'links'].includes(key)) { i = from; continue; }
    const to = endOf(from); if (to < 0) return null;
    let value; try { value = JSON.parse(text.slice(from, to)); } catch { return null; }
    i = to;
    if (key === 'title') title = title || value;
    else if (key === 'links') { if (Array.isArray(value)) links.push(...value); }
    else if (key === 'name') chapters.push(now = { name: value });
    else { if (!now || key in now) return null; now[key] = value; }
  }
  const full = chapters.filter((c) => Array.isArray(c.memorise));
  return full.length ? { title, chapters: full, links } : null;
};
