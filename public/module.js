// Growing a module over time: what to send with the next chapters, how to join
// them to the map, and how to check a saved copy before opening it.
const moduleMap = (() => {
  const MAX_CHAPTERS = 20, BATCH = 45000;
  const norm = (s) => String(s || '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  // A short outline of the chapters so far, so the AI can link to them.
  const outline = (map) => map.ch.map((c) => ({ n: c.n, p: c.it.filter((x) => x.l === 'm').slice(0, 10).map((x) => x.t) }));
  // Which files to do now. The rest wait, so every chapter gets proper attention.
  const batch = (files, maxImages) => {
    let chars = 0, images = 0, n = 0;
    for (const f of files) {
      const t = (f.text || '').length, i = (f.imgs || []).length;
      if (n && (chars + t > BATCH || images + i > maxImages)) break;
      chars += t; images += i; n++;
    }
    return n;
  };
  // Adds new chapters to the end. A chapter with the same name is updated in place.
  const join = (map, add) => {
    const at = [], updated = [], added = [], ch = map.ch.map((c) => c), ln = map.ln.map((l) => [...l]);
    let full = false;
    for (const c of add.ch) {
      const same = map.ch.findIndex((o) => norm(o.n) && norm(o.n) === norm(c.n));
      if (same >= 0) { ch[same] = c; at.push(same); updated.push(same); }
      else if (ch.length < MAX_CHAPTERS) { ch.push(c); at.push(ch.length - 1); added.push(ch.length - 1); }
      else { full = true; at.push(-1); }
    }
    const seen = new Set(ln.map((l) => l[0] + '-' + l[1]));
    for (const [a, b, why] of add.ln) {
      const from = a < 0 ? -a - 1 : at[a], to = at[b], k = from + '-' + to;
      if (from >= 0 && to >= 0 && from < to && from < ch.length && !seen.has(k)) { seen.add(k); ln.push([from, to, why]); }
    }
    return { map: { ...map, ch, ln }, added, updated, full };
  };
  const text = (x, n) => (typeof x === 'string' ? x.slice(0, n) : '');
  // A saved copy could come from anyone, so rebuild it from known parts only.
  const open = (raw) => {
    let d; try { d = JSON.parse(raw); } catch { return null; }
    if (!d || d.chapterline !== 1 || !Array.isArray(d.map?.ch)) return null;
    const ch = d.map.ch.slice(0, MAX_CHAPTERS).map((c) => ({ n: text(c?.n, 80), q: text(c?.q, 500), a: text(c?.a, 1000),
      it: (Array.isArray(c?.it) ? c.it : []).slice(0, 60).filter((x) => ['m', 'u', 'r'].includes(x?.l) && text(x.t, 1)).map((x) => ({ l: x.l, t: text(x.t, 500), ...(x.l === 'm' ? { a: text(x.a, 800), w: text(x.w, 300), e: text(x.e, 300) } : {}) })) }));
    if (!ch.length || ch.some((c) => !c.n || !c.it.length)) return null;
    const ln = (Array.isArray(d.map.ln) ? d.map.ln : []).filter((l) => Array.isArray(l) && Number.isInteger(l[0]) && Number.isInteger(l[1]) && l[0] >= 0 && l[0] < l[1] && l[1] < ch.length).slice(0, 80).map((l) => [l[0], l[1], text(l[2], 400)]);
    const conf = {}; for (const [k, v] of Object.entries(d.conf || {})) if (+k >= 0 && +k < ch.length && ['know', 'shaky', 'lost'].includes(v)) conf[+k] = v;
    return { map: { title: text(d.map.title, 80) || 'My module', note: text(d.map.note, 400), ch, ln }, conf, miss: (Array.isArray(d.miss) ? d.miss : []).filter((x) => typeof x === 'string').slice(0, 400) };
  };
  return { outline, batch, join, open, MAX_CHAPTERS };
})();
