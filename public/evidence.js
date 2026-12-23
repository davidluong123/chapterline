// Keeps a claim such as "this was in the exam" only when the student's own
// material backs it up. The AI must copy the exact words it relied on, and this
// looks for them in the notes. No match means the claim is removed.
const evidence = (() => {
  const CLAIM = /\b(exams?|examin\w*|tested|quiz\w*|tutorials?|past papers?|past years?|assessments?|assignments?|lecturers?|teachers?|(?:common|class|mid\w*|semester|the) tests?)\b/i;
  const SKIP = new Set('the and for are all any not with from this that was were has have used use can its into year last asked ask question'.split(' '));
  const norm = (s) => ' ' + String(s || '').toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim() + ' ';
  const words = (s) => new Set(norm(s).split(' ').filter((w) => w.length > 2 && !SKIP.has(w) && !CLAIM.test(w)).map((w) => w.slice(0, 5)));
  return (item, notes, exam) => {
    const quote = String(item.from || '').trim().slice(0, 200), q = norm(quote);
    let proven = false;
    if (q.length > 12) {
      // Words copied from the exam box are proof in themselves.
      if (norm(exam).includes(q)) proven = true;
      else {
        // In the notes, the words or the name of the file must mention an exam,
        // and the words must be about this same point.
        const about = words(item.t + ' ' + item.a), shared = [...words(quote)].some((w) => about.has(w));
        const part = String(notes || '').split(/(?====[^\n]*===\n)/).find((p) => norm(p).includes(q));
        proven = Boolean(part) && shared && (CLAIM.test(quote) || CLAIM.test((part.match(/^===([^\n]*)===/) || [])[1] || ''));
      }
    }
    return { w: CLAIM.test(item.w) && !proven ? '' : item.w, e: proven ? quote : '' };
  };
})();
