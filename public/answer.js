// Reads the AI's answer. Smaller models sometimes slip a stray bracket between
// chapters, so if the answer isn't valid as a whole, this collects each complete
// chapter and link from it. Returns null if anything is missing.
const readAnswer = (all) => {
  const text = String(all || '');
  try { return JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)); } catch { /* collect the parts below */ }
  const chapters = [], links = [], open = [];
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) { if (c === '\\') i++; else if (c === '"') quoted = false; continue; }
    if (c === '"') quoted = true;
    else if (c === '{') open.push(i);
    else if (c === '}' && open.length) {
      const start = open.pop();
      let o; try { o = JSON.parse(text.slice(start, i + 1)); } catch { continue; }
      if (o.name && Array.isArray(o.memorise)) chapters.push(o);
      else if (o.from && o.to && 'why' in o) links.push(o);
    }
  }
  if (!chapters.length || chapters.length < (text.match(/"memorise"\s*:/g) || []).length) return null;
  let title = ''; try { title = JSON.parse(text.match(/"title"\s*:\s*("(?:[^"\\]|\\.)*")/)[1]); } catch { /* no title */ }
  return { title, chapters, links };
};
