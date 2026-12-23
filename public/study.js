// Flashcards and quizzes made from a finished map. No AI is used here, so
// studying never touches the daily map allowance.
const study = (() => {
  const norm = (s) => String(s || '').toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}=+×÷<>/²³-]+/gu, ' ').trim();
  const shuffle = (list, rnd = Math.random) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  // Every point to memorise that has an answer. "chapters" limits which count.
  const points = (map, chapters = () => true) => map.ch.flatMap((c, i) => c.it.filter((x) => x.l === 'm' && x.a && chapters(i)).map((x) => ({ i, chapter: c.n, t: x.t, a: x.a, w: x.w || '', e: x.e || '' })));
  // Missed points first, then points seen in an exam or tutorial, then the rest.
  const order = (list, missed = [], rnd) => {
    const rank = (p) => (missed.includes(p.t) ? 0 : p.e ? 1 : 2);
    return shuffle(list, rnd).sort((a, b) => rank(a) - rank(b));
  };
  const same = (a, b) => { const x = norm(a), y = norm(b); return x === y || (x.length > 3 && y.length > 3 && (x.includes(y) || y.includes(x))); };
  // Wrong options are other real answers from the map, from the same chapter first.
  const quiz = (map, { chapters, missed, max = 10, rnd } = {}) => {
    const all = points(map);
    const qs = order(points(map, chapters), missed, rnd).slice(0, max).map((p) => {
      const wrong = [];
      for (const o of shuffle(all, rnd).sort((a, b) => (b.i === p.i) - (a.i === p.i))) {
        if (wrong.length < 3 && !same(o.a, p.a) && !same(o.t, p.t) && !wrong.some((w) => same(w, o.a))) wrong.push(o.a);
      }
      return { ...p, options: shuffle([p.a, ...wrong], rnd) };
    }).filter((q) => q.options.length > 1);
    return shuffle(qs, rnd);
  };
  // Where to go back to: the earliest shaky chapter that a missed one builds on.
  const advise = (map, missedChapters, conf = {}) => {
    if (!missedChapters.length) return null;
    const count = {}; missedChapters.forEach((i) => { count[i] = (count[i] || 0) + 1; });
    const worst = +Object.keys(count).sort((a, b) => count[b] - count[a] || a - b)[0];
    const before = new Set(), walk = (i) => map.ln.forEach((l) => { if (l[1] === i && !before.has(l[0])) { before.add(l[0]); walk(l[0]); } });
    walk(worst);
    const first = [...before].sort((a, b) => a - b).find((i) => count[i] || conf[i] === 'shaky' || conf[i] === 'lost');
    const link = first === undefined ? null : map.ln.find((l) => l[0] === first && l[1] === worst);
    return { worst, first: first === undefined ? worst : first, why: link ? link[2] : '' };
  };
  return { points, order, quiz, advise };
})();
