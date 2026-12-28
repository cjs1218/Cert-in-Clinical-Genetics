// Checks every risk answer against an independent simulation or direct count of genotypes, and checks the content format.
const { RISK, parseAnswer, isRight, val } = require('../js/risk.js');
const fs = require('fs'), path = require('path'), vm = require('vm'), dir = path.join(__dirname, '../content/');
const files = [...fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8').matchAll(/content\/(\w+)\.js/g)].map(m => m[1]);
const C = vm.runInNewContext(files.map(f => fs.readFileSync(dir + f + '.js', 'utf8')).join('\n') + '\n({ REFS, TOPICS, SBA, SAQ, CASES, ORAL, CIRCUITS, PICS, AREAS, CURRICULUM, BOOK, CODE_NAMES, EURO, PAPERS, PAPERLIST, GLOSSARY, LINKS, linkPieces, CONSENSUS, MAPS, SEARCH_NAMES, DATES, FIGS })');
const N = 3e6, R = Math.random; let bad = 0;
const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m); } };
// Each simulation returns [counted, hits] from first principles.
const sim = f => { let n = 0, h = 0; for (let i = 0; i < N; i++) { const r = f(); if (r !== null) { n++; h += r; } } return [h / n, n]; };
const coin = () => R() < .5 ? 1 : 0;
const S = {
  'recessive-sib': c => () => { const g = coin() + coin(); if (g === 2) return null; const p = R() < 1 / c ? 1 : 0; return g && p && coin() && coin() ? 1 : 0; },
  'hardy-weinberg': r => () => { const a = R() < 1 / r, b = R() < 1 / r; if (a && b) return null; return (a || b) && coin() ? 1 : 0; },
  'negative-screen': s => () => { const c = R() < 1 / 25; if (c && R() < s / 100) return null; return c && coin() && coin() ? 1 : 0; },
  'x-linked-sons': n => () => { const c = coin(); for (let i = 0; i < n; i++) if (c && coin()) return null; return c && coin() && coin() ? 1 : 0; },
  'isolated-boy': n => () => { const c = R() < 2 / 3; for (let i = 0; i < n; i++) if (c && coin()) return null; return c ? 1 : 0; },
  'penetrance': p => () => { const c = coin(); if (c && R() < p / 100) return null; return c && coin() && R() < p / 100 ? 1 : 0; },
  'age-onset': p => () => { const c = coin(); if (c && R() < p / 100) return null; return c && coin() ? 1 : 0; },
  'cousins': k => () => { let z = 2; if (k !== 'affected') { z = coin() + coin(); if (z === 2) return null; } const cousin = coin() && coin(); return (z === 2 || (z && coin())) && cousin && coin() ? 1 : 0; },
  'residual': ([p, n]) => () => { const c = R() < p / 100; for (let i = 0; i < n; i++) if (c && coin()) return null; return c ? 1 : 0; },
  'recessive-kids': n => () => { const g = coin() + coin(); if (g === 2) return null; const f = () => g && coin() && coin(); for (let i = 0; i < n; i++) if (f()) return null; return f() ? 1 : 0; },
  'both-siblings': n => () => { const a = coin() + coin(), b = coin() + coin(); if (a === 2 || b === 2) return null; const f = () => a && b && coin() && coin(); for (let i = 0; i < n; i++) if (f()) return null; return f() ? 1 : 0; },
  'sib-clear-test': s => () => { const g = coin() + coin(); if (g === 2 || (g && R() < s / 100)) return null; return g && R() < 1 / 25 && coin() && coin() ? 1 : 0; },
  'sma-two-copies': s => () => { const c = R() < 1 / 50; if (c && R() >= s / 100) return null; return c && coin() && coin() ? 1 : 0; },
  'xl-ck': n => () => { const c = coin(); if (c && R() < 2 / 3) return null; for (let i = 0; i < n; i++) if (c && coin()) return null; return c; },
  // Weights: a woman is a carrier at 4m, a new variant in a girl is 2m, and in a boy 1m.
  'aunt': n => () => { const w = R() * 7, gran = w < 4, mum = gran ? coin() : w < 6; if (w < 6 && !(mum && coin())) return null; for (let i = 0; i < n; i++) if (gran && coin()) return null; return gran && coin() ? 1 : 0; },
  'penetrance-kids': ([p, n]) => () => { const c = coin(); if (c && R() < p / 100) return null; for (let i = 0; i < n; i++) if (c && coin() && R() < p / 100) return null; return c; },
  'two-generations': ([p, q]) => () => { const m = coin(), s = m && coin(); if ((m && R() < p / 100) || (s && R() < q / 100)) return null; return s ? 1 : 0; },
  'marker': ([t, n]) => () => { const v = coin(), b = R() < t / 100 ? !v : v; if (!b) return null; for (let i = 0; i < n; i++) if (v && coin()) return null; return v; },
  'clear-panel': p => () => { const c = R() < p / 100; if (c && R() < .9) return null; return c ? 1 : 0; },
  'nipt': ([, r]) => () => { const a = R() < 1 / r; if (R() >= (a ? .99 : .001)) return null; return a ? 1 : 0; },
  'variant-class': ev => () => { const a = R() < .1; for (const e of ev) if (!a && R() >= 1 / { Strong: 18.7, Moderate: 4.33, Supporting: 2.08 }[e]) return null; return a ? 1 : 0; },
  'twins': n => () => { const m = R() < 1 / 3; if (!m) { for (let i = 0; i <= n; i++) if (coin()) return null; } return m ? 1 : 0; }
};
for (const g of RISK) for (const l of g.levels) {
  const a = val(g.make(l).ans), [s, n] = sim(S[g.id](l)), se = Math.sqrt(a * (1 - a) / n);
  ok(Math.abs(a - s) < 5 * se + (g.id === 'hardy-weinberg' ? a * .03 : 0), `${g.id} ${l}: ${a} vs simulated ${s}`);
}
for (const [t, v] of [['1/150', 1 / 150], ['1 in 150', 1 / 150], ['0.67%', .0067], ['.5', .5], ['1,000', null], ['abc', null], ['1/0', null], ['2 / 3', 2 / 3]]) ok(parseAnswer(t) === v || Math.abs(parseAnswer(t) - v) < 1e-9, 'parse ' + t);
ok(isRight(.0067, [1, 150]) && !isRight(.0075, [1, 150]), 'tolerance');
const ids = [...C.SBA, ...C.SAQ, ...C.CASES, ...C.ORAL].map(x => x.id), T = new Set(C.TOPICS.map(t => t.id));
ok(new Set(ids).size === ids.length, 'duplicate ids');
for (const q of C.SBA) { ok(q.o.length === 5 && q.o.every(o => o[0] && o[1]), 'options ' + q.id); ok(T.has(q.t), 'topic ' + q.id); ok(q.r.length && q.r.every(r => C.REFS[r]), 'refs ' + q.id); }
{ const used = new Set(C.SBA.map(q => q.f).filter(Boolean)); ok(Object.keys(C.FIGS).every(k => used.has(k)), 'figure not used'); ok(Object.values(C.FIGS).every(f => f.alt && f.alt.length > 40), 'figure description'); console.log(used.size + ' figures in ' + C.SBA.filter(q => q.f).length + ' questions'); }
for (const q of C.SAQ) ok(T.has(q.t) && q.p.length === 6 && q.p.every(p => p[1] === p[2].length), 'marks ' + q.id);
for (const t of C.TOPICS) ok(t.points.length >= 6 && t.trap && t.refs.length && t.refs.every(r => C.REFS[r]) && C.SBA.some(q => q.t === t.id), 'topic ' + t.id);
for (const q of C.SAQ) ok(q.r.every(r => C.REFS[r]), 'refs ' + q.id);
for (const o of C.ORAL) ok(o.title && o.brief && o.patient && o.d.length === 3 && o.d.every(d => d[1].length >= 3), 'oral ' + o.id);
ok(C.CIRCUITS.every(c => c.length === 6) && C.CIRCUITS.flat().sort().join() === C.ORAL.map(o => o.id).sort().join(), 'every oral station is in one circuit of six');
{ const goesTo = k => k.startsWith('ref-') ? C.BOOK.some(b => 'ref-' + b.id === k) : C.TOPICS.some(t => 'topic-' + t.id === k);
  for (const p of C.PICS) ok(p.on.length && p.on.every(goesTo) && p.cap.length > 60 && C.AREAS.some(a => a.id === p.area), 'picture ' + p.id + ': ' + p.on.filter(k => !goesTo(k)));
  const D = vm.runInNewContext(fs.readFileSync(dir + '../js/pics.js', 'utf8') + '\nD', { PICS: [], document: { addEventListener() {} } });
  const pics = vm.runInNewContext(fs.readFileSync(dir + 'pics.js', 'utf8') + '\nPICS.map(p => [p.id, ...p.draw()])', { D, fitText: s => [s] });
  ok(pics.every(([, h, s]) => h > 100 && s.length > 400 && !/NaN|undefined/.test(s)), 'every picture draws'); ok(new Set(pics.map(p => p[0])).size === pics.length, 'picture ids'); console.log(pics.length + ' pictures'); }
for (const p of C.PAPERS) ok(p.length === 18 && new Set(p).size === 18 && p.every(id => C.SAQ.some(s => s.id === id)), 'paper has 18 different questions');
for (const c of C.CASES) ok(T.has(c.t) && c.steps.every(s => s.o.length === 3), 'case ' + c.id);
let items = 0; const noQ = [];
for (const s of C.CURRICULUM) for (const g of s.groups) for (const [name, id, word] of g.items) {
  items++; const t = C.TOPICS.find(x => x.id === id); if (!t) { ok(false, 'curriculum topic ' + id); continue; }
  const qs = [...C.SBA.filter(q => q.t === id), ...C.SAQ.filter(q => q.t === id), ...C.CASES.filter(q => q.t === id)];
  const text = JSON.stringify([t.name, t.genes, t.points, t.trap]).toLowerCase();
  ok(word && text.includes(word), `curriculum: ${name} is not in the summary of ${id}`);
  if (word && !JSON.stringify(qs).toLowerCase().includes(word)) noQ.push(name);
}
console.log(`${items} curriculum items mapped; ${noQ.length} without the word in a question: ${noQ.join(', ')}`);
for (const a of C.AREAS) ok(a.id === 'risk' || C.TOPICS.some(t => (t.area || 'cancer') === a.id), 'area ' + a.id);
// House style: medical terms for a medical reader. What patients say (in quotation marks) and the glossary may use plain words.
for (const f of files.filter(f => !['glossary', 'links', 'search', 'names', 'oral2', 'codes', 'dates', 'reference'].includes(f))) {
  const plain = fs.readFileSync(dir + f + '.js', 'utf8').replace(/“[^”]*”|\bpatient: '[^\n]*|[a-z0-9]+(?:-[a-z0-9]+)+|Birth Defects Research|https?:[^\s'")]+/g, '').match(/\b(windpipe|gullet|voice box|tummy|belly|droopy|floppy|squints?|armpits?|breastbone|kneecaps?|bowel cancer|heart attacks?|heart muscle|low tone|learning disability|joined fingers|extra fingers|birth defects?|faulty|blood clots?)\b/gi);
  ok(!plain, 'plain words in ' + f + ': ' + [...new Set(plain || [])]);
}
const long = C.SBA.filter(q => q.o.slice(1).every(o => o[0].length < q.o[0][0].length));
console.log(`${C.TOPICS.length} topics, ${C.SBA.length} SBA, ${C.SAQ.length} SAQ, ${C.CASES.length} cases, ${C.ORAL.length} oral; right answer longest in ${long.length}: ${long.map(q => q.id)}`);
const bid = new Set(), UNLISTED = [];
for (const b of C.BOOK) {
  ok(!bid.has(b.id), 'duplicate reference ' + b.id); bid.add(b.id); ok(C.TOPICS.some(t => t.id === b.topic), 'reference topic ' + b.id);
  ok(b.codes.every(k => C.CODE_NAMES[k]), 'reference code ' + b.id); ok((b.kind === 'c' ? [b.genes, b.inh, b.key, b.dx, b.mx, b.fam] : [b.ask, b.look, b.think, b.test, b.warn]).every(Boolean), 'reference text ' + b.id);
}
console.log(C.BOOK.length + ' reference entries');
const full = C.BOOK.filter(b => b.full);
for (const b of full) { const k = b.full.map(p => p[0]), need = b.kind === 'c' ? 'BHEIDNMGPS' : 'BHEDIGW'; ok(new Set(k).size === k.length && [...need].every(x => k.includes(x)), 'chapter sections ' + b.id); const cs = JSON.stringify(b.full).match(/\bR\d{2,3}\b/g) || []; ok(cs.every(c => C.CODE_NAMES[c] || +c.slice(1) <= 12 || UNLISTED.includes(c)), 'chapter codes ' + b.id + ' ' + cs.filter(c => !C.CODE_NAMES[c])); }
ok(C.BOOK.every(b => b.full), 'every entry has a full chapter');
{ const f = C.GLOSSARY.flatMap(g => g.forms), all = JSON.stringify([C.BOOK, C.TOPICS, C.PAPERLIST]).toLowerCase(), dup = f.filter((x, i) => f.indexOf(x) !== i);
  ok(!dup.length, 'glossary duplicates ' + dup); ok(new Set(C.GLOSSARY.map(g => g.id)).size === C.GLOSSARY.length, 'glossary ids'); ok(C.GLOSSARY.every(g => g.text.length > 30 && /[.]$/.test(g.text)), 'glossary text');
  console.log(C.GLOSSARY.length + ' glossary words; not used in chapters: ' + C.GLOSSARY.filter(g => !g.forms.some(x => all.includes(x.toLowerCase()))).map(g => g.term)); }
for (const x of C.PAPERLIST) ok(x.links.every(l => l.startsWith('ref-') ? C.BOOK.some(b => 'ref-' + b.id === l) : C.TOPICS.some(t => 'topic-' + t.id === l)) && /^10\.\d{4}/.test(x.doi) && [x.design, x.found, x.limits, x.use].every(Boolean) && C.AREAS.some(a => a.id === x.area), 'paper ' + x.title);
console.log(C.PAPERLIST.length + ' key papers');
const deep = C.BOOK.filter(b => b.deep), words = b => b.full.map(p => p[1]).join(' ').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
for (const b of deep) {
  ok([...'KTVXQR'].every(k => b.full.some(p => p[0] === k)), 'in-depth sections ' + b.id);
  ok(words(b) >= 980, 'in-depth length ' + b.id + ' ' + words(b));
  for (const [k, h] of b.full) for (const t of h.match(/<table.*?<\/table>/g) || []) { const n = (t.match(/<tr>.*?<\/tr>/g)).map(r => (r.match(/<t[hd][ >]/g)).length); ok(new Set(n).size === 1, 'table columns ' + b.id + ' ' + k + ' ' + n); }
}
console.log(deep.map(b => b.id + ' ' + words(b)).join(', '));
ok(C.BOOK.filter(b => b.notes).every(b => /^[a-z0-9-]+$/.test(b.notes)), 'GeNotes page names');
console.log(full.length + ' full chapters');
{ const ids = [...new Set([...C.LINKS.values()])]; ok(ids.every(i => i === '-' || (i.startsWith('topic-') ? T.has(i.slice(6)) : bid.has(i))), 'condition links go to a page');
  const got = (t, self) => C.linkPieces(t, self, new Set()).filter(x => x[1]).map(x => x[1]).join();
  ok(got('Marfan, VHL and FH disease', 'x') === 'marfan-syndrome,von-hippel-lindau-syndrome,hlrcc-fh-tumour-syndrome', 'condition links by short name');
  ok(got('oculopharyngeal muscular dystrophy, X (cataract), Marfan syndrome', 'marfan-syndrome') === '', 'condition links avoid false matches');
  console.log(C.BOOK.reduce((a, b) => a + (got((b.full.find(p => p[0] === 'D') || ['', ''])[1].replace(/<[^>]+>/g, ' '), b.id).split(',').filter(Boolean).length), 0) + ' condition links in differentials'); }
// Every R code in the text needs a name, because the site links only named codes to the Explorer. R1 to R12 are limb girdle muscular dystrophy types (LGMD R9); the directory has no such codes.
for (const f of files.filter(f => f !== 'codes')) for (const m of fs.readFileSync(dir + f + '.js', 'utf8').matchAll(/\bR\d{1,3}\b/g)) if (+m[0].slice(1) > 12) ok(C.CODE_NAMES[m[0]], 'R code ' + m[0] + ' in ' + f);
for (const x of C.CONSENSUS) ok(x.links.every(l => l.startsWith('ref-') ? C.BOOK.some(b => 'ref-' + b.id === l) : C.TOPICS.some(t => 'topic-' + t.id === l)) && /^https:\/\/(doi\.org\/10\.|www\.bsgm\.org\.uk\/)/.test(x.url) && (!x.rows || x.rows.every(r => r.length === 2)) && x.agreed.length && x.use && ['paper', 'abstract', 'geneRoute', 'title'].includes(x.basis), 'consensus ' + x.title);
console.log(C.CONSENSUS.length + ' consensus statements');
ok(C.EURO.length === 24, 'European syllabus has 24 groups');
for (const g of C.EURO) for (const [label, to] of g.items) { const [k, ...x] = to.split('-'), id = x.join('-'); ok(k === 'ref' ? bid.has(id) : k === 'topic' && T.has(id), `European syllabus: ${label} > ${to}`); }
console.log(C.EURO.reduce((a, g) => a + g.items.length, 0) + ' European syllabus items linked');
// Mind maps, search names and chapter dates.
const goes = i => i.startsWith('topic-') ? T.has(i.slice(6)) : bid.has(i);
for (const m of C.MAPS) { ok(/^[a-z-]+$/.test(m.id) && C.AREAS.some(a => a.id === m.area) && m.name && m.sub && m.tip && m.rows.length >= 4 && m.rows.length <= 6 && m.rows.every(r => r[0] && r[1] && r[2].length), 'mind map ' + m.id); for (const l of JSON.stringify(m.rows).matchAll(/\[([^\]|"\[]+)\|([^\]]+)\]/g)) ok(goes(l[2]), 'mind map link ' + m.id + ' ' + l[2]); ok(!/\|/.test(JSON.stringify(m.rows).replace(/\[[^\]|"\[]+\|[^\]]+\]/g, '')), 'mind map brackets ' + m.id); }
for (const [i, l] of C.SEARCH_NAMES) ok(goes(i) && l.length, 'search name ' + i);
{ const { print } = require('../tools/dates.js'); ok(C.BOOK.every(b => C.DATES[b.id] && C.DATES[b.id][0] === print(b)), 'chapter dates are out of date: run node tools/dates.js'); }
// In a chapter marked as checked, every figure must carry a source number or an open "source?" mark.
{ const stat = /\d ?%|\b1 in [\d,]+|\d-fold|\d times|\b(HR|RR|OR) \d/, sum = /^[^%]*(1 in 2|1 in 4)\b(?!\d)|×|first cousins|(close to|near) 50%/; let n = 0, open = 0;
  for (const b of C.BOOK.filter(b => b.checked)) { ok(/^\d{4}-\d\d-\d\d$/.test(b.checked), 'checked date ' + b.id);
    for (const [k, h] of b.full) if (!'RQSKWG'.includes(k)) for (const x of h.split(/<\/(?:li|p|table|h3)>/)) { const plain = x.replace(/<sup.*?<\/sup>/g, '').replace(/<[^>]+>/g, ' '); if (!stat.test(plain) || sum.test(plain)) continue; n++; ok(x.includes('class="src"'), `no source beside a figure in ${b.id} ${k}: ${plain.slice(0, 90)}`); }
    open += b.full.map(p => p[1]).join('').split('source?</sup>').length - 1; }
  console.log(C.BOOK.filter(b => b.checked).length + ' chapters with traced figures: ' + n + ' passages, ' + open + ' marks still open'); }
{ const c = C.BOOK.flatMap(b => [...b.full.find(p => p[0] === 'Q')[1].matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/g)].map(m => b.id + m[1])); ok(new Set(c).size === c.length, 'flashcards repeated: ' + c.filter((x, i) => c.indexOf(x) !== i)); console.log(c.length + ' flashcards, ' + C.MAPS.length + ' mind maps'); }
console.log(bad ? bad + ' problems' : 'All checks passed');
process.exit(bad ? 1 : 0);
