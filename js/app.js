{
const $ = s => document.querySelector(s), main = $('#main');
const REPO = 'https://github.com/cjs1218/Cert-in-Clinical-Genetics', GR = 'https://generoute.co.uk/test-directory-explorer/#';
TOPICS.forEach(t => { t.area = t.area || 'cancer'; });
const pic = (a, w) => `<img class="pic" src="img/${a}.${a === 'general' ? 'svg' : 'png'}" width="${w}" height="${w}" alt="">`;
const areaOf = id => AREAS.find(a => a.id === id), topicsIn = a => TOPICS.filter(t => t.area === a);
const topic = id => TOPICS.find(t => t.id === id), inTopic = id => SBA.filter(q => q.t === id);
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

// Progress lives only in this browser.
const KEY = 'cgr.v1'; const EMPTY = () => ({ q: {}, risk: {}, saq: {}, cards: {}, days: [], daily: '' }); let db = EMPTY(), saved = true;
try { db = Object.assign(db, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { saved = false; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { saved = false; } };
const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const later = n => { const d = new Date(); d.setDate(d.getDate() + n); return day(d); };
const active = () => { const t = day(); if (!db.days.includes(t)) db.days.push(t); };
function streak() { let n = 0, i = db.days.includes(day()) ? 0 : -1; while (db.days.includes(later(i))) { n++; i--; } return n; }
// Spaced repetition: a wrong answer returns tomorrow; right answers wait longer each time.
const GAP = [1, 3, 7, 21, 60];
function record(id, ok) { const r = db.q[id] || { n: 0, ok: 0, box: 0 }; r.n++; r.ok += ok ? 1 : 0; r.last = ok ? 1 : 0; r.missed = r.missed || !ok; r.box = ok ? Math.min(r.box + 1, 4) : 0; r.due = later(GAP[r.box]); db.q[id] = r; active(); save(); }
const due = () => SBA.filter(q => db.q[q.id] && db.q[q.id].missed && db.q[q.id].due <= day());
const mastery = qs => qs.length ? qs.filter(q => db.q[q.id] && db.q[q.id].last).length / qs.length : 0;
const riskMastery = () => RISK.filter(g => db.risk[g.id] && db.risk[g.id].ok).length / RISK.length;
const inArea = a => SBA.filter(q => topic(q.t).area === a);
const areaMastery = a => a.id === 'risk' ? riskMastery() : mastery(inArea(a.id));

let stopClock = () => {}, showClock = () => {};
function clock(secs, done) {
  stopClock(); const end = Date.now() + secs * 1000; let t;
  const tick = () => { const el = $('#clock'); if (!el) return stopClock(); const s = Math.max(0, Math.round((end - Date.now()) / 1000)); el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) { stopClock(); done(); } };
  stopClock = () => clearInterval(t); t = setInterval(tick, 500); showClock = tick; tick();
}
const page = (h, wide) => { main.innerHTML = wide ? h : `<div class="in">${h}</div>`; };
const src = keys => keys.map(k => `<a href="${REFS[k][1]}" target="_blank" rel="noopener">${REFS[k][0]}</a>`).join('; ');
const report = id => `<button class="rep" data-rep="${id.replace(/"/g, '&quot;')}">Report a problem</button>`;

/* ---------- Home: the curriculum drawn as a pedigree ---------- */
const POS = { general: [1.6, 0], lab: [2.6, 0], cancer: [1, 1], cardiac: [2.1, 1], neuro: [3.2, 1], risk: [0, 1], prenatal: [0, 2], dysmorph: [1.1, 2], mito: [2.34, 2], metabolic: [3.3, 2], ethics: [2.8, 3], counsel: [1.7, 3] };
function drawMap() {
  const svg = $('#map'), W = 440, X = x => 58 + x * 98, Y = y => 38 + y * 104, r = 24;
  const P = id => [X(POS[id][0]), Y(POS[id][1])], L = [];
  const line = (a, b, c, d) => L.push(`M${a} ${b}L${c} ${d}`);
  const union = (a, b, kids) => { const [ax, ay] = P(a), [bx] = P(b), m = (ax + bx) / 2, bar = ay + 60, k = kids.map(P); line(ax, ay, bx, ay); line(m, ay, m, bar); line(Math.min(m, ...k.map(p => p[0])), bar, Math.max(m, ...k.map(p => p[0])), bar); k.forEach(p => line(p[0], bar, p[0], p[1])); };
  union('general', 'lab', ['cancer', 'cardiac', 'neuro']); union('risk', 'cancer', ['prenatal', 'dysmorph', 'mito']); union('mito', 'metabolic', ['ethics', 'counsel']);
  svg.setAttribute('viewBox', `0 0 ${W} 410`);
  svg.innerHTML = `<path d="${L.join('')}"/>` + AREAS.map((a, i) => {
    const [x, y] = P(a.id), m = areaMastery(a), shape = c => a.sex === 'm' ? `<rect ${c} x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>` : `<circle ${c} cx="${x}" cy="${y}" r="${r}"/>`;
    const w = a.name.length * 7.7;
    return `<a href="#${a.id === 'risk' ? 'risk' : 'area-' + a.id}" class="${a.live ? 'live' : ''}" aria-label="${a.name}: ${a.live ? Math.round(m * 100) + '% correct' : 'coming next'}">${shape('class="sh"')}${m ? `<clipPath id="c${i}"><rect x="${x - r}" y="${y + r - 2 * r * m}" width="${2 * r}" height="${2 * r * m}"/></clipPath><g clip-path="url(#c${i})">${shape('class="fill"')}</g>` : ''}<rect class="lab" x="${x - w / 2}" y="${y + r + 4}" width="${w}" height="18"/><text x="${x}" y="${y + r + 19}">${a.name}</text></a>`;
  }).join('');
}
function home() {
  const d = due().length, s = streak(), done = db.daily === day();
  page(`<section class="hero"><div class="in"><div><h1>Clinical genetics revision</h1><p>Practise for the RCPath certificate and the ECMGG, one branch of the curriculum at a time.</p>
    <div class="row"><a class="btn pri" href="#daily">${done ? 'Do five more' : 'Today’s five questions'}</a>${d ? `<a class="btn" href="#mistakes">Review ${plural(d, 'mistake')}</a>` : ''}</div>
    ${s ? `<p class="key">${plural(s, 'day')} in a row.</p>` : ''}</div>
    <img src="img/hero.jpg" width="1267" height="950" alt="Five trainee doctors reading, talking and climbing on a DNA double helix"></div></section>
    <div class="in"><h2>Choose an area</h2><ul class="tiles">${AREAS.map(a => `<li><a href="#${a.id === 'risk' ? 'risk' : 'area-' + a.id}">${pic(a.id, 120)}<b>${a.name}</b><span>${Math.round(areaMastery(a) * 100)}%</span></a></li>`).join('')}</ul><div class="two"><section><h2>Learn</h2><ul class="list">
      <li><a href="#topics"><b>All topics</b><span>${TOPICS.length} topics, ${SBA.length} questions, ${CASES.length} cases</span><i>${Math.round(mastery(SBA) * 100)}%</i></a></li>
      <li><a href="#reference"><b>Reference</b><span>${BOOK.length} conditions and clinic problems, each with a full chapter</span></a></li>
      <li><a href="#maps"><b>Mind maps</b><span>${MAPS.length} overview maps, and one for every condition</span></a></li>
      <li><a href="#pics"><b>Pictures</b><span>${PICS.length} teaching diagrams, with labels you can hide</span></a></li>
      <li><a href="#papers"><b>Key papers</b><span>${PAPERLIST.length} recent studies, with findings, limits and exam use</span></a></li>
      <li><a href="#consensus"><b>UK consensus statements</b><span>What UK cancer geneticists agreed, and what they did not</span></a></li>
      <li><a href="#glossary"><b>Glossary</b><span>${GLOSSARY.length} technical words explained</span></a></li>
      <li><a href="#risk"><b>Pedigree risk sums</b><span>${RISK.length} types, with new numbers each time</span><i>${Math.round(riskMastery() * 100)}%</i></a></li>
      <li><a href="#curriculum"><b>Curriculum checklist</b><span>Find where each condition is covered</span></a></li>
      <li><a href="#europe"><b>European syllabus</b><span>All 24 groups of conditions for the ECMGG</span></a></li></ul></section>
    <section><h2>Practise for the exam</h2><ul class="list">
      <li><a href="#cards"><b>Flashcards</b><span>About ${Math.floor(allCards().length / 100) * 100} short viva questions${dueCards(allCards()).length ? `, ${dueCards(allCards()).length} due today` : ''}</span></a></li>
      <li><a href="#mock"><b>ECMGG written paper</b><span>Timed single best answers</span></a></li>
      <li><a href="#saq"><b>RCPath short answers</b><span>Write, then mark against a model</span></a></li>
      <li><a href="#oral"><b>ECMGG oral stations</b><span>For two or three people</span></a></li></ul></section></div></div>`, 1);
}

/* ---------- Areas and topics ---------- */
function area(id) {
  const a = areaOf(id); if (!a) return topicsPage(); if (id === 'risk') return riskList();
  const ts = topicsIn(id), ids = ts.map(t => t.id), cs = CASES.filter(c => ids.includes(c.t)), ss = SAQ.filter(c => ids.includes(c.t));
  page(`<p class="crumb"><a href="#topics">All topics</a></p><div class="head">${pic(id, 96)}<h1>${a.name}</h1></div><div class="row"><a class="btn pri" href="#practice-in-${id}">Practise ${plural(inArea(id).length, 'question')}</a>${BOOK.some(b => b.area === id) ? `<a class="btn" href="#cards-in-${id}">Flashcards</a>` : ''}</div>${MAPS.some(m => m.area === id) ? `<h2>Mind maps</h2><ul class="chips">${MAPS.filter(m => m.area === id).map(m => `<li><a href="#maps-${m.id}">${m.name}</a></li>`).join('')}</ul><h2>Topics</h2>` : ''}<ul class="list">${ts.map(topicRow).join('')}</ul>
    ${cs.length ? `<h2>Cases</h2><ul class="list">${cs.map(c => `<li><a href="#${c.id}"><b>${c.title}</b><span>${topic(c.t).name}, ${c.steps.length} decisions</span></a></li>`).join('')}</ul>` : ''}
    ${ss.length ? `<h2>Short answers</h2><ul class="list">${ss.map(c => `<li><a href="#${c.id}"><b>${c.title}</b><span>${topic(c.t).name}</span></a></li>`).join('')}</ul>` : ''}`);
}
const topicRow = t => `<li><a href="#topic-${t.id}"><b>${t.name}</b><span>${t.genes}</span><i>${Math.round(mastery(inTopic(t.id)) * 100)}%</i></a></li>`;
function topicsPage() {
  page(`<h1>All topics</h1><label for="find"><b>Find a topic, gene or condition</b></label><input type="text" id="find" autocomplete="off"><div class="row"><a class="btn" href="#curriculum">Curriculum checklist</a><a class="btn" href="#europe">European syllabus</a><a class="btn" href="#practice-all">Practise everything</a></div><div id="found"></div>`);
  const draw = () => {
    const q = norm($('#find').value), hit = t => !q || norm([t.name, t.genes, t.codes.join(' '), t.trap, ...t.points.flat()].join(' ')).includes(q);
    const h = AREAS.filter(a => a.id !== 'risk').map(a => { const ts = topicsIn(a.id).filter(hit); return ts.length ? `<div class="head sm">${pic(a.id, 56)}<h2><a href="#area-${a.id}">${a.name}</a></h2></div><ul class="list">${ts.map(topicRow).join('')}</ul>` : ''; }).join('');
    $('#found').innerHTML = h || '<p>No topic matches. Try a gene name or a shorter word.</p>';
  };
  $('#find').oninput = draw; draw();
}
const noteList = (id, full) => { const l = BOOK.filter(b => b.topic === id && !!b.full === full); return l.length ? `<h2>${full ? 'Full notes' : 'Short notes'}</h2><ul class="${full ? 'list' : 'chips'}">${l.map(b => `<li><a href="#ref-${b.id}">${full ? `<b>${b.name}</b><span>${b.genes || b.think}</span>` : b.name}</a></li>`).join('')}</ul>` : ''; };
function topicPage(id) {
  const t = topic(id); if (!t) return topicsPage();
  const extra = [...CASES.filter(c => c.t === id).map(c => [c.id, 'Case: ' + c.title]), ...SAQ.filter(c => c.t === id).map(c => [c.id, 'Short answer: ' + c.title])];
  const dt = new Date(t.checked + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  page(`<p class="crumb"><a href="#area-${t.area}">${areaOf(t.area).name}</a></p><h1>${t.name}</h1><p>${t.genes}</p>
    <p class="draft">${t.reviewed ? `Reviewed by ${t.reviewed.by}, ${t.reviewed.on}` : 'Draft, waiting for clinician review'}. ${t.reviewed ? 'Updated' : 'Written'} ${dt}.</p>
    <dl>${t.points.map(p => `<dt>${p[0]}</dt><dd>${p[1]}</dd>`).join('')}</dl>
    <div class="trap"><p><b>Exam trap:</b> ${t.trap}</p></div>
    ${picsFor('topic-' + id)}
    ${noteList(id, true)}
    ${consSec('topic-' + id)}${paperSec('topic-' + id)}
    <div class="row"><a class="btn pri" href="#practice-${id}">Practise ${plural(inTopic(id).length, 'question')}</a>${extra.map(e => `<a class="btn" href="#${e[0]}">${e[1]}</a>`).join('')}</div>
    ${noteList(id, false)}
    <div class="two">${t.codes.length ? `<section><h2>Tests on GeneRoute</h2><ul class="links">${t.codes.map(c => `<li><a href="${GR + c}" target="_blank" rel="noopener">${c}: criteria and genes</a></li>`).join('')}</ul></section>` : ''}
    <section><h2>Further reading</h2><ul class="links">${t.refs.map(k => `<li>${src([k])}</li>`).join('')}</ul></section></div>`);
}

/* ---------- Single best answers ---------- */
function runSBA(qs, o) {
  let i = 0; const res = [];
  if (!qs.length) return page(`<h1>${o.title}</h1><p>${o.empty}</p><div class="row"><a class="btn pri" href="#home">Back to home</a></div>`);
  const finish = () => {
    stopClock();
    if (o.exam) { qs.forEach((q, n) => { if (!res[n]) res[n] = { q, ok: false, pick: null }; }); res.forEach(r => { if (r.pick) record(r.q.id, r.ok); }); }
    if (o.daily) { db.daily = day(); save(); }
    const ok = res.filter(r => r.ok).length, miss = res.filter(r => !r.ok);
    page(`<div class="q"><h1>${o.title}</h1><p class="big">${ok} of ${qs.length}</p><p>${ok === qs.length ? 'Full marks.' : 'Missed questions will come back for review.'}</p>
      ${miss.length ? `<h2>To review</h2>${miss.map(r => `<div class="part"><p><b>${r.q.q}</b></p>${r.q.f ? figure(r.q.f) : ''}<p>Answer: ${r.q.o[0][0]}. ${r.q.o[0][1]}</p><p class="small">You chose: ${r.pick ? r.pick[0] : 'no answer'}. Topic: <a href="#topic-${r.q.t}">${topic(r.q.t).name}</a></p></div>`).join('')}` : ''}
      <div class="row"><button class="pri" id="again">Try another set</button><a class="btn" href="#home">Home</a></div></div>`);
    $('#again').onclick = route; main.focus({ preventScroll: true }); scrollTo(0, 0);
  };
  const ask = () => {
    const q = qs[i], opts = shuffle(q.o); let pick = null;
    page(`<div class="q"><div class="meta"><span>${o.title}: question ${i + 1} of ${qs.length}</span>${o.exam ? '<span class="clock" id="clock" role="timer"></span>' : o.title === topic(q.t).name ? '' : `<a href="#topic-${q.t}">${topic(q.t).name}</a>`}</div><div class="bar"><div style="width:${i / qs.length * 100}%"></div></div>
      <h1 class="stem" id="stem" data-id="${q.id}" tabindex="-1">${q.q}</h1>${q.f ? figure(q.f) : ''}<div id="opts">${opts.map((x, n) => `<button class="opt" data-n="${n}"><span>${x[0]}</span></button>`).join('')}</div><div id="out" aria-live="polite"></div>
      ${o.exam ? `<div class="row"><button class="pri" id="next" disabled>${i + 1 < qs.length ? 'Next question' : 'Finish'}</button><button id="end">End paper</button></div>` : ''}</div>`);
    const go = () => { i++; i < qs.length ? ask() : finish(); };
    if (o.exam) { $('#next').onclick = () => { res[i] = { q, pick, ok: pick === q.o[0] }; go(); }; $('#end').onclick = e => { if (e.target.dataset.sure) finish(); else { e.target.dataset.sure = 1; e.target.textContent = 'End now? Press again'; } }; }
    $('#opts').onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return; pick = opts[b.dataset.n];
      if (o.exam) { document.querySelectorAll('.opt').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); $('#next').disabled = false; return; }
      const ok = pick === q.o[0]; res[i] = { q, pick, ok }; record(q.id, ok);
      document.querySelectorAll('.opt').forEach((x, n) => { const op = opts[n], right = op === q.o[0]; x.disabled = true; if (right) x.classList.add('yes'); else if (x === b) x.classList.add('no'); x.innerHTML = `<span>${op[0]}</span>${right ? ' <em>Correct answer</em>' : x === b ? ' <em>Your answer</em>' : ''}<small>${op[1]}</small>`; });
      $('#out').innerHTML = `<p class="fb ${ok ? 'g' : 'b'}">${ok ? 'Correct' : 'Not this time'}</p>${testsIn(q.q + ' ' + q.o.flat().join(' '))}<p class="small">Source: ${src(q.r)}</p><p>${report(q.id)}</p><div class="row"><button class="pri" id="next">${i + 1 < qs.length ? 'Next question' : 'See results'}</button></div>`;
      $('#next').onclick = go; $('#next').focus({ preventScroll: true });
    };
    if (o.exam && i) showClock();
    if (i) { scrollTo(0, 0); $('#stem').focus({ preventScroll: true }); }
  };
  ask(); if (o.exam) clock(o.exam, finish);
}
// Daily five: due mistakes first, then unseen questions, then the rest.
const dailySet = () => { const d = shuffle(due()), un = shuffle(SBA.filter(q => !db.q[q.id])), rest = shuffle(SBA); return [...new Set([...d.slice(0, 2), ...un, ...rest])].slice(0, 5); };

/* ---------- Exam practice ---------- */
function exams() {
  page(`<h1>Exam practice</h1><p>RCPath and the ECMGG test the same knowledge in different ways. From 2028, only the ECMGG will be available to UK trainees.</p>
    <ul class="list"><li><a href="#cards"><b>Flashcards</b><span>Quick viva questions, with the ones you miss coming back.</span></a></li><li><a href="#mock"><b>ECMGG written paper</b><span>The real paper has 110 questions in 137 minutes. Try the full paper, or a shorter one at the same pace.</span></a></li>
    <li><a href="#oral"><b>ECMGG oral stations</b><span>The real exam has six stations: 2 minutes to read, 8 minutes to answer.</span></a></li>
    <li><a href="#saq"><b>RCPath short answers</b><span>Two full papers of 18 questions in 3 hours, or one question at a time.</span></a></li></ul>
    <h2>Official information</h2><ul class="links"><li><a href="https://www.rcpath.org/trainees/examinations/examinations-by-specialty/medical-genetics.html" target="_blank" rel="noopener">RCPath Certificate in Medical Genetics, with sample paper</a></li><li><a href="https://www.uems-ecmgg.org/Home.html" target="_blank" rel="noopener">ECMGG dates and registration</a></li><li><a href="https://www.thefederation.uk/training/specialties/clinical-genetics" target="_blank" rel="noopener">Clinical genetics curriculum</a></li></ul>`);
}
// Questions per area in a full 110-question mock. Shorter papers keep the same proportions.
const MIX = { cancer: 16, dysmorph: 16, general: 14, neuro: 14, prenatal: 11, cardiac: 9, lab: 9, metabolic: 7, ethics: 5, counsel: 5, mito: 4 };
function balanced(n) {
  const want = Object.entries(MIX).map(([id, w]) => { const x = n * w / 110; return { id, k: Math.floor(x), f: x % 1 + Math.random() / 1000 }; });
  let left = n - want.reduce((a, w) => a + w.k, 0);
  [...want].sort((a, b) => b.f - a.f).forEach(w => { if (left > 0) { w.k++; left--; } });
  return shuffle(want.flatMap(w => { // take topics in turn, so none is repeated until all have appeared
    const ts = shuffle(topicsIn(w.id)).map(t => shuffle(inTopic(t.id))), out = [];
    while (out.length < w.k && ts.some(t => t.length)) for (const t of ts) if (t.length && out.length < w.k) out.push(t.pop());
    return out;
  }));
}
function mockStart() {
  page(`<div class="q"><h1>ECMGG written paper</h1><p>Five options, one best answer, no negative marking. You get 75 seconds a question, as in the real paper. Answers appear at the end.</p><p>Each paper covers a spread of areas and topics. The balance is this site’s choice, not the official one.</p><div class="row"><button class="pri" data-n="10">10 questions, 12 minutes</button><button data-n="20">20 questions, 25 minutes</button><button data-n="110">Full paper: 110 questions, 137 minutes</button></div></div>`);
  main.querySelector('.row').onclick = e => { const n = +e.target.dataset.n; if (n) { runSBA(balanced(n), { title: 'Mock paper', exam: n === 110 ? 8220 : n * 75 }); scrollTo(0, 0); } };
}
function saqList() {
  page(`<h1>RCPath short answers</h1><h2>Full papers</h2><p>18 questions in 3 hours, as in the real exam. Mark yourself at the end.</p><ul class="list">${PAPERS.map((p, i) => `<li><a href="#paper-${i + 1}"><b>Paper ${i + 1}</b><span>18 questions from across the curriculum</span><i>${db.paper && db.paper.n === i ? 'Started' : (db.papers || {})[i] ? paperScore(i) : ''}</i></a></li>`).join('')}</ul><h2>One at a time</h2><p>Allow 10 minutes for each. Some of these also appear in the papers.</p><ul class="list">${SAQ.map(s => { const d = db.saq[s.id], tot = s.p.reduce((a, p) => a + p[1], 0); return `<li><a href="#${s.id}"><b>${s.title}</b><span>${areaOf(topic(s.t).area).name}: ${topic(s.t).name}</span><i>${d && d.marked ? `${(d.t || []).length}/${tot}` : d ? 'Started' : ''}</i></a></li>`; }).join('')}</ul>`);
}
/* A timed paper. Answers stay in db.paper until the end, then move to db.saq for marking. */
const saqOf = id => SAQ.find(s => s.id === id), marksOf = s => s.p.reduce((a, p) => a + p[1], 0);
const paperScore = n => `${PAPERS[n].reduce((a, id) => a + ((db.saq[id] || {}).t || []).length, 0)}/${PAPERS[n].reduce((a, id) => a + marksOf(saqOf(id)), 0)}`;
function endPaper() {
  const p = db.paper; if (!p) return; stopClock();
  PAPERS[p.n].forEach(id => { db.saq[id] = { a: p.a[id] || {}, t: [], marked: 1 }; });
  db.papers = { ...db.papers, [p.n]: day() }; delete db.paper; active(); save(); location.hash === `#paper-${p.n + 1}` ? route() : location.hash = `paper-${p.n + 1}`;
}
function paper(key) {
  const [k, q] = key.split('-'), n = k - 1, ids = PAPERS[n], p = db.paper; if (!ids) return saqList();
  if (p && Date.now() >= p.end) return endPaper();
  const crumb = '<p class="crumb"><a href="#saq">All short answers</a></p>';
  if (!p || p.n !== n) {
    if (p) return page(`${crumb}<h1>Paper ${k}</h1><p>You have already started paper ${p.n + 1}. Finish it first.</p><div class="row"><a class="btn pri" href="#paper-${p.n + 1}">Go to paper ${p.n + 1}</a></div>`);
    const done = (db.papers || {})[n];
    page(`<div class="q">${crumb}<h1>Paper ${k}</h1>${done ? `<p class="big">${paperScore(n)}</p><p>Open each question to compare your answer with the model, and tick the points you made.</p><ul class="list">${ids.map((id, i) => { const s = saqOf(id), d = db.saq[id]; return `<li><a href="#${id}"><b>${i + 1}. ${s.title}</b><i>${d && d.marked ? `${d.t.length}/${marksOf(s)}` : ''}</i></a></li>`; }).join('')}</ul>` : `<p>18 questions, six parts each, in 3 hours. Model answers appear only when you finish.</p><p>Your answers are saved as you type, and you can close the page. The clock keeps running.</p>`}
      <p class="small">Starting ${done ? 'again ' : ''}replaces any earlier answers to these questions once you finish.</p><div class="row"><button class="${done ? '' : 'pri'}" id="start">${done ? 'Sit it again' : 'Start the paper'}</button></div></div>`);
    $('#start').onclick = () => { db.paper = { n, end: Date.now() + 108e5, a: {} }; save(); route(); scrollTo(0, 0); };
    return;
  }
  const i = q ? q - 1 : -1, s = saqOf(ids[i]), head = t => `<div class="meta"><span>${t}</span><span class="clock" id="clock" role="timer"></span></div>`;
  if (!s) {
    const parts = id => Object.values(p.a[id] || {}).filter(x => x.trim()).length;
    page(`<div class="q">${head(`Paper ${k}`)}<h1>Questions</h1><ul class="list">${ids.map((id, m) => `<li><a href="#paper-${k}-${m + 1}"><b>${m + 1}. ${saqOf(id).title}</b><i>${parts(id)} of 6</i></a></li>`).join('')}</ul><div class="row"><button id="finish">Finish and mark</button></div></div>`);
    $('#finish').onclick = e => { if (e.target.dataset.sure) endPaper(); else { e.target.dataset.sure = 1; e.target.textContent = 'Finish now? Press again'; } };
  } else {
    const a = p.a[s.id] = p.a[s.id] || {};
    page(`<div class="q">${head(`Paper ${k}: question ${i + 1} of 18`)}<h1>${s.title}</h1><p class="stem">${s.stem}</p>${s.p.map((x, m) => `<div class="part"><label class="pq" for="a${m}">${String.fromCharCode(97 + m)}) ${x[0]} (${plural(x[1], 'mark')})</label><textarea id="a${m}" data-n="${m}"></textarea></div>`).join('')}
      <div class="row">${i < 17 ? `<a class="btn pri" href="#paper-${k}-${i + 2}">Next question</a>` : ''}${i ? `<a class="btn" href="#paper-${k}-${i}">Previous</a>` : ''}<a class="btn" href="#paper-${k}">All questions</a></div></div>`);
    main.querySelectorAll('textarea').forEach(t => { t.value = a[t.dataset.n] || ''; t.oninput = () => { a[t.dataset.n] = t.value; save(); }; });
  }
  clock((p.end - Date.now()) / 1000, endPaper);
}
function saq(id) {
  const s = SAQ.find(x => x.id === id); if (!s) return saqList();
  const d = db.saq[id] = db.saq[id] || { a: {}, t: [], marked: 0 }, tot = s.p.reduce((a, p) => a + p[1], 0);
  page(`<div class="q"><p class="crumb"><a href="#saq">All short answers</a></p><div class="meta"><span>${tot} marks</span><span class="clock" id="clock" role="timer">${d.marked ? '' : '10:00'}</span></div><h1>${s.title}</h1><p class="stem">${s.stem}</p>
    ${s.p.map((p, n) => `<div class="part"><label class="pq" for="a${n}">${String.fromCharCode(97 + n)}) ${p[0]} (${plural(p[1], 'mark')})</label><textarea id="a${n}" data-n="${n}"></textarea><div class="model" id="m${n}" hidden>${p[2].map((m, k) => `<label class="tick"><input type="checkbox" id="t${n}-${k}" data-k="${n}-${k}"><span>${m}</span></label>`).join('')}</div></div>`).join('')}
    <div class="row"><button class="pri" id="mark">Show model answers</button><button id="clear">Clear and start again</button></div><div id="score" aria-live="polite"></div><p class="small">Sources: ${src(s.r)}</p><p>${report(id)}</p></div>`);
  main.querySelectorAll('textarea').forEach(t => { t.value = d.a[t.dataset.n] || ''; t.oninput = () => { d.a[t.dataset.n] = t.value; save(); }; });
  main.querySelectorAll('.tick input').forEach(c => { c.checked = d.t.includes(c.dataset.k); c.onchange = () => { d.t = [...main.querySelectorAll('.tick input:checked')].map(x => x.dataset.k); save(); score(); }; });
  const score = () => { $('#score').innerHTML = `<p class="big">${d.t.length} of ${tot}</p>`; };
  const mark = () => { stopClock(); $('#clock').textContent = ''; d.marked = 1; active(); save(); s.p.forEach((p, n) => $('#m' + n).hidden = false); $('#mark').hidden = true; score(); };
  $('#mark').onclick = () => { mark(); $('#m0').scrollIntoView({ block: 'center' }); };
  $('#clear').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Clear answers? Press again'; return; } delete db.saq[id]; save(); saq(id); scrollTo(0, 0); };
  if (d.marked) mark(); else clock(600, () => { const c = $('#clock'); if (c) c.textContent = 'Time is up'; });
}
function caseRun(id) {
  const c = CASES.find(x => x.id === id); if (!c) return topicsPage(); let i = 0, right = 0;
  page(`<div class="q"><p class="crumb"><a href="#topic-${c.t}">${topic(c.t).name}</a></p><h1>${c.title}</h1><div id="steps"></div></div>`);
  const next = () => {
    const s = c.steps[i], opts = shuffle(s.o), el = document.createElement('section'); el.className = i ? 'step' : '';
    el.innerHTML = `<p>${s.s}</p><p class="stem">${s.q}</p>${opts.map((o, n) => `<button class="opt" data-n="${n}"><span>${o[0]}</span></button>`).join('')}<div class="out" aria-live="polite"></div>`; $('#steps').append(el); if (i) el.scrollIntoView({ block: 'start' });
    el.onclick = e => {
      const b = e.target.closest('.opt'); if (!b || b.disabled) return; const ok = opts[b.dataset.n] === s.o[0]; right += ok;
      el.querySelectorAll('.opt').forEach((x, n) => { const r = opts[n] === s.o[0]; x.disabled = true; if (r) x.classList.add('yes'); else if (x === b) x.classList.add('no'); x.innerHTML = `<span>${opts[n][0]}</span>${r ? ' <em>Best choice</em>' : x === b ? ' <em>Your answer</em>' : ''}<small>${opts[n][1]}</small>`; });
      const last = ++i === c.steps.length; active(); save();
      el.querySelector('.out').innerHTML = last ? `<p class="fb g">Case complete: ${right} of ${c.steps.length} best choices</p><p class="small">Sources: ${src(topic(c.t).refs.slice(0, 4))}</p><p>${report(id)}</p><div class="row"><a class="btn pri" href="#practice-${c.t}">Practise this topic</a><a class="btn" href="#area-${topic(c.t).area}">More in this area</a></div>` : '<div class="row"><button class="pri go">What happens next</button></div>';
      el.querySelector('.out').insertAdjacentHTML('afterbegin', testsIn(s.o.flat().join(' ')));
      const g = el.querySelector('.go'); if (g) g.onclick = () => { g.parentNode.remove(); next(); };
    };
  }; next();
}
function oralList() { page(`<h1>ECMGG oral stations</h1><p>One person is the candidate, one plays the patient and marks. A third can be the second examiner.</p><p>Each circuit has six stations, like the real exam. A full circuit takes one hour.</p>${CIRCUITS.map((c, i) => `<h2>Circuit ${i + 1}</h2><ul class="list">${c.map(k => ORAL.find(o => o.id === k)).map(o => `<li><a href="#${o.id}"><b>${o.title}</b><span>2 minutes to read, 8 minutes to talk</span></a></li>`).join('')}</ul>`).join('')}`); }
function oral(id) {
  const o = ORAL.find(x => x.id === id); if (!o) return oralList();
  page(`<div class="q"><p class="crumb"><a href="#oral">All stations</a></p><div class="meta"><span id="phase">Reading time</span><span class="clock" id="clock" role="timer">2:00</span></div><h1>${o.title}</h1><p class="stem">${o.brief}</p><div class="row"><button class="pri" id="start">Start reading time</button></div>
    <details><summary class="btn">Patient and examiner only</summary><h2>Playing the patient</h2><p>${o.patient}</p><h2>Mark sheet</h2>${o.d.map((d, i) => `<div class="part"><h3>${d[0]}</h3>${d[1].map((m, k) => `<label class="tick"><input type="checkbox" id="o${i}-${k}"><span>${m}</span></label>`).join('')}</div>`).join('')}</details></div>`);
  $('#start').onclick = e => { const b = e.target; if (b.dataset.p) return talk(); b.dataset.p = 1; b.textContent = 'Start talking now'; clock(120, talk); };
  const talk = () => { $('#phase').textContent = 'Station time'; $('#start').hidden = true; active(); save(); clock(480, () => { $('#phase').textContent = 'Time is up'; }); };
}

/* ---------- Risk sums ---------- */
const bayesTable = p => { const b = p.bayes; if (!b) return ''; const row = (l, v, c) => `<tr${c ? ` class="${c}"` : ''}><td>${l}</td>${v.map(x => `<td>${neat(x)}</td>`).join('')}</tr>`; return `<div class="tw"><table><thead><tr><th></th>${p.who.map(w => `<th>${w}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => row(r[0], r.slice(1))).join('')}${row('Joint', b.j)}${row('Posterior', b.posts, 'tot')}</tbody></table></div>`; };
const answerLine = p => `${p.ans[1] > 9999 ? '' : show(p.ans) + ' ('}${val(p.ans) > .5 ? '' : oneIn(p.ans) + ', '}${pc(p.ans)}${p.ans[1] > 9999 ? '' : ')'}`;
const hasBayes = g => !!g.make(g.levels[0]).bayes;
function riskList() {
  const list = l => `<ul class="list">${l.map(g => { const r = db.risk[g.id]; return `<li><a href="#risk-${g.id}"><b>${g.name}</b><span>${g.skill}</span><i>${r ? `${r.ok}/${r.n} right` : 'New'}</i></a></li>`; }).join('')}</ul>`, B = RISK.filter(hasBayes);
  page(`<div class="head">${pic('risk', 96)}<h1>Pedigree risk sums</h1></div><p>The numbers change every time. Work it out on paper, then check each step.</p><div class="row"><a class="btn pri" href="#bayes">Learn Bayes with worked examples</a><a class="btn" href="#risk-mix">Give me a random sum</a></div><h2>Bayes sums</h2>${list(B)}<h2>Other sums</h2>${list(RISK.filter(g => !B.includes(g)))}`);
}
function bayesPage() {
  const B = RISK.filter(hasBayes), one = RISK.find(g => g.id === 'x-linked-sons').make(2);
  page(`<p class="crumb"><a href="#risk">Risk sums</a></p><h1>Bayes with worked examples</h1><p>Bayes updates a risk when you learn something new, such as a clear test or a healthy son.</p>
    <ol><li><b>Write the possibilities as columns.</b> Usually “carrier” and “not a carrier”.</li><li><b>Prior.</b> The chance of each from the family tree alone, ignoring the new clue.</li><li><b>Conditional.</b> In each column, ask: if this were true, how likely is what we have seen? Add a row for each independent clue.</li><li><b>Joint.</b> Multiply down each column.</li><li><b>Posterior.</b> Divide each joint by the sum of the joints.</li></ol>
    <div class="trap"><p><b>Common mistakes:</b> using the population risk when there is a family history, using the same clue twice, or stopping at the carrier risk when the question asks about a child.</p></div>
    <h2>First example</h2><p>${one.text}</p>${pedigree(one)}${bayesTable(one)}<ol>${one.steps.map(s => `<li>${s}</li>`).join('')}</ol><p class="fb">Answer: ${answerLine(one)}</p>
    <h2>${B.length} types of Bayes question</h2><p>Try each one before you open the working. Then practise it with new numbers.</p>
    ${B.map(g => { const p = g.make(g.levels[Math.min(1, g.levels.length - 1)]); return `<section class="wx"><h3>${g.name}</h3><p>${p.text}</p>${pedigree(p)}<details><summary>Show the working</summary>${bayesTable(p)}<ol>${p.steps.map(s => `<li>${s}</li>`).join('')}</ol><p class="fb">Answer: ${answerLine(p)}</p></details><a class="btn" href="#risk-${g.id}">Practise this type</a></section>`; }).join('')}`);
}
const lastLevel = {};
function risk(id) {
  const g = id === 'mix' ? RISK[Math.floor(Math.random() * RISK.length)] : RISK.find(x => x.id === id); if (!g) return riskList();
  const pool = g.levels.filter(l => l !== lastLevel[g.id]), lv = pool[Math.floor(Math.random() * pool.length)]; lastLevel[g.id] = lv;
  const p = g.make(lv); let done = 0;
  page(`<div class="q"><p class="crumb"><a href="#risk">All risk sums</a></p><div class="meta"><span>${g.name}</span><span>${g.skill}</span></div><h1 class="stem">${p.text}</h1>${pedigree(p)}
    <form id="f" autocomplete="off"><label for="ans"><b>Your answer</b></label><div class="ans"><input type="text" id="ans" inputmode="text" aria-describedby="how"><button class="pri">Check</button></div><p class="small" id="how">Type a fraction (1/150), “1 in 150” or a percentage (0.67%).</p></form>
    <div class="row" id="help"><button id="hint">Hint</button><button id="show">Show working</button></div><div id="out" aria-live="polite"></div></div>`);
  const note = t => { $('#out').innerHTML = `<p>${t}</p>`; };
  const work = msg => {
    $('#help').hidden = true; $('#f button').disabled = true;
    $('#out').innerHTML = `${msg}<h2>Working</h2>${bayesTable(p)}<ol>${p.steps.map(s => `<li>${s}</li>`).join('')}</ol><p class="fb">Answer: ${answerLine(p)}</p><div class="row"><button class="pri" id="more">Another one</button><a class="btn" href="#risk">All risk sums</a></div>`;
    $('#more').onclick = () => { risk(id); scrollTo(0, 0); };
  };
  const log = ok => { if (done) return; done = 1; const r = db.risk[g.id] = db.risk[g.id] || { n: 0, ok: 0 }; r.n++; r.ok += ok; active(); save(); };
  $('#f').onsubmit = e => { e.preventDefault(); const v = parseAnswer($('#ans').value); if (v === null) return note('Type a fraction, “1 in” a number, or a percentage with the % sign.'); const ok = isRight(v, p.ans); log(ok ? 1 : 0); if (ok) work('<p class="fb g">Correct</p>'); else note('<b class="fb b">Not quite.</b> Try again, use the hint, or show the working.'); };
  $('#hint').onclick = () => note(p.hint); $('#show').onclick = () => { log(0); work(''); };
}

/* ---------- Glossary ---------- */
// Words with an everyday or second meaning are listed in the glossary but never underlined.
const PLAIN = ['sensitivity', 'specificity', 'phase', 'segregation', 'liability', 'linkage', 'promoter', 'cis', 'trans'];
const FORMS = new Map(), capsOnly = f => (f.match(/[A-Z]/g) || []).length > 1, cap = t => /[A-Z]/.test(t.split(' ')[0]) || /^[a-z]-/.test(t) ? t : t[0].toUpperCase() + t.slice(1);
GLOSSARY.forEach(g => g.forms.forEach(f => FORMS.set(capsOnly(f) ? f : f.toLowerCase(), g)));
const GLRE = new RegExp('(?<![\\p{L}\\p{N}-])(' + GLOSSARY.flatMap(g => g.forms).filter(f => !PLAIN.includes(f)).sort((a, b) => b.length - a.length).map(f => f.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&')).join('|') + ')(?![\\p{L}\\p{N}-])', 'giu');
// Underlines the first use of each term in a section. Headings, links, buttons and tappable titles are left alone.
function dotTerms(root) {
  const seen = new Map(), walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('a,button,h1,h2,h3,summary,label,svg,.draft,.small,.gl') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes) {
    const box = n.parentElement.closest('details,section') || root; if (!seen.has(box)) seen.set(box, new Set());
    const done = seen.get(box), t = n.data; let last = 0, out = null;
    for (const m of t.matchAll(GLRE)) {
      const g = FORMS.get(m[0]) || FORMS.get(m[0].toLowerCase());
      if (!g || done.has(g.id) || (FORMS.get(m[0]) !== g && g.forms.some(f => capsOnly(f) && f.toLowerCase() === m[0].toLowerCase()))) continue;
      done.add(g.id); out = out || document.createDocumentFragment(); out.append(t.slice(last, m.index));
      const e = document.createElement('span'); e.className = 'gl'; e.tabIndex = 0; e.setAttribute('role', 'button'); e.setAttribute('aria-haspopup', 'dialog'); e.dataset.g = g.id; e.textContent = m[0];
      out.append(e); last = m.index + m[0].length;
    }
    if (out) { out.append(t.slice(last)); n.replaceWith(out); }
  }
}
const sheet = $('#gloss'); let glFrom = null;
function closeTerm(back) { if (sheet.hidden) return; sheet.hidden = true; if (glFrom) glFrom.classList.remove('on'); if (back && glFrom && glFrom.isConnected) glFrom.focus({ preventScroll: true }); glFrom = null; }
function openTerm(el) {
  const g = GLOSSARY.find(x => x.id === el.dataset.g); if (!g) return; closeTerm(); glFrom = el; el.classList.add('on');
  $('#gloss-t').textContent = cap(g.term); $('#gloss-d').textContent = g.text; sheet.hidden = false; $('#gloss-x').focus({ preventScroll: true });
  const over = el.getBoundingClientRect().bottom - sheet.getBoundingClientRect().top + 24; if (over > 0) scrollBy(0, over);
}
document.addEventListener('click', e => { const g = e.target.closest('.gl'); if (g) return g === glFrom ? closeTerm(1) : openTerm(g); if (!e.target.closest('#gloss')) closeTerm(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeTerm(1); else if ((e.key === 'Enter' || e.key === ' ') && e.target.classList && e.target.classList.contains('gl')) { e.preventDefault(); openTerm(e.target); } });
$('#gloss-x').onclick = () => closeTerm(1);
function glossaryPage() {
  page(`<h1>Glossary</h1><p>${GLOSSARY.length} technical words, explained simply. In chapters and topics, tap any word with a dotted line to see its meaning.</p><p class="draft">Draft, waiting for clinician review. Written 27 December 2026.</p><label for="find"><b>Find a word</b></label><input type="text" id="find" autocomplete="off"><div id="found" aria-live="polite"></div>`);
  const draw = () => {
    const q = $('#find').value.trim().toLowerCase(), hit = g => g.forms.some(f => f.toLowerCase().includes(q));
    const l = q ? [...GLOSSARY.filter(hit), ...GLOSSARY.filter(g => !hit(g) && g.text.toLowerCase().includes(q))] : GLOSSARY;
    $('#found').innerHTML = l.length ? `<dl class="gls">${l.map(g => `<dt>${cap(g.term)}</dt><dd>${g.text}</dd>`).join('')}</dl>` : '<p>No word matches. Try fewer letters.</p>';
  };
  $('#find').oninput = draw; draw();
}

/* ---------- Key papers ---------- */
const paperBox = x => `<details class="viva"><summary>${x.title}<span class="cite">${x.cite}</span></summary><dl><dt>Study</dt><dd>${x.design}</dd><dt>Found</dt><dd>${x.found}</dd><dt>Limits</dt><dd>${x.limits}</dd><dt>Use it</dt><dd>${x.use}</dd></dl><p><a href="https://doi.org/${x.doi}" target="_blank" rel="noopener">Read the paper</a></p></details>`;
const paperSec = id => { const l = papersFor(id); return l.length ? `<section><h2>Recent key papers</h2>${l.map(paperBox).join('')}</section>` : ''; };
const BASIS = { paper: 'Summary from the paper itself.', abstract: 'Summary from the abstract only.', geneRoute: 'Summary from the abstract and the GeneRoute notes.', title: 'Text not yet read.' };
const consBox = x => `<details class="viva"><summary>${x.title}<span class="cite">${x.cite}</span></summary><h3>Agreed</h3><ul>${x.agreed.map(y => `<li>${y}</li>`).join('')}</ul>${x.rows ? `<div class="tw"><table><thead><tr>${x.rows[0].map(c => `<th>${c}</th>`).join('')}</tr></thead><tbody>${x.rows.slice(1).map(r => `<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('')}</tbody></table></div>` : ''}${x.open.length ? `<h3>No agreement reached</h3><ul>${x.open.map(y => `<li>${y}</li>`).join('')}</ul>` : ''}<h3>How to use it</h3><p>${x.use}</p><p><a href="${x.url}" target="_blank" rel="noopener">Open the statement</a></p><p class="small">${BASIS[x.basis]}</p></details>`;
const consSec = id => { const l = CONSENSUS.filter(x => x.links.includes(id)); return l.length ? `<section><h2>UK consensus statements</h2>${l.map(consBox).join('')}</section>` : ''; };
function consensusPage() {
  page(`<h1>UK consensus statements</h1><p>${CONSENSUS.length} statements on cancer genetics, mostly from UK Cancer Genetics Group meetings. Each shows what was agreed, and where experts could not agree. They fill gaps between the gene guidelines.</p><p class="draft">Draft, waiting for clinician review. Checked 27 December 2026. Each entry says whether it was written from the paper itself or only its abstract.</p>${CONSENSUS.map(consBox).join('')}<h2>More</h2><ul class="links"><li><a href="https://www.ukcgg.org/information-education/ukcgg-consensus-meetings/" target="_blank" rel="noopener">UKCGG consensus meetings</a></li><li><a href="https://www.cangene-canvaruk.org/canvig-uk-guidance" target="_blank" rel="noopener">CanVIG-UK: classifying variants in cancer genes</a></li></ul>`);
}
let paperState = { q: '', a: '', y: '', n: 25 };
const yearOf = x => +(x.cite.match(/(\d{4})(?!.*\d{4})/) || [0, 0])[1];
function papersPage() {
  const years = PAPERLIST.map(yearOf).filter(Boolean), recent = Math.max(...years) - 1;
  page(`<h1>Key papers</h1><p>${PAPERLIST.length} studies and guidelines from peer-reviewed journals. Each has what it found, its limits and how to use it in an answer.</p><p class="draft">Draft, waiting for clinician review. Summaries were written from the papers or their abstracts in December 2026. Where a paper differs from UK guidance, follow the guidance.</p>
    <label for="find"><b>Find a gene, condition, author or journal</b></label><input type="text" id="find" autocomplete="off" autocapitalize="off" spellcheck="false">
    <div class="two"><div><label for="pick"><b>Area</b></label><select id="pick"><option value="">All areas</option>${AREAS.filter(a => PAPERLIST.some(x => x.area === a.id)).map(a => `<option value="${a.id}">${a.name}</option>`).join('')}</select></div><div><label for="year"><b>Year</b></label><select id="year"><option value="">Any year</option><option value="${recent}">${recent} onwards</option><option value="2020">2020 onwards</option></select></div></div><p id="count" aria-live="polite"></p><div id="found"></div><div class="row"><button id="more">Show more</button></div>`);
  $('#find').value = paperState.q; $('#pick').value = paperState.a; $('#year').value = paperState.y;
  const text = x => x.nt || (x.nt = norm([x.title, x.cite, x.design, x.found, x.use, ...x.links.map(l => (BOOK.find(b => 'ref-' + b.id === l) || {}).name || '')].join(' ')));
  const draw = () => {
    const w = norm(paperState.q).split(' ').filter(Boolean), l = PAPERLIST.filter(x => (!paperState.a || x.area === paperState.a) && yearOf(x) >= (+paperState.y || 0) && w.every(y => text(x).includes(y))).sort((a, b) => yearOf(b) - yearOf(a));
    $('#count').textContent = l.length ? `${plural(l.length, 'paper')}, newest first.` : 'No paper matches. Try fewer words.'; $('#found').innerHTML = l.slice(0, paperState.n).map(paperBox).join(''); $('#more').hidden = l.length <= paperState.n;
  };
  const set = () => { paperState = { q: $('#find').value, a: $('#pick').value, y: $('#year').value, n: 25 }; draw(); };
  $('#find').oninput = set; $('#pick').onchange = set; $('#year').onchange = set; $('#more').onclick = () => { paperState.n += 25; draw(); }; draw();
}

/* ---------- Desk reference ---------- */
const gene = b => `https://www.ncbi.nlm.nih.gov/books/NBK1116/?term=${encodeURIComponent(b.gene)}`;
const codeList = cs => cs.length ? `<ul class="links">${cs.map(k => `<li><a href="${GR + k}" target="_blank" rel="noopener">${k}: ${CODE_NAMES[k]}</a></li>`).join('')}</ul>` : '';
// Search: ignores accents, punctuation and ae/e or oe/e spelling; ranks names first; corrects small typing mistakes.
const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’']/g, '').replace(/ae|oe/g, 'e').replace(/[^a-z0-9.]+/g, ' ').replace(/\.(?!\d)/g, ' ').replace(/ +/g, ' ').trim();
const strip = h => h.replace(/<sup class="src".*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ');
let INDEX = null;
function searchIndex() {
  if (INDEX) return INDEX;
  const alias = new Map(), put = (id, n) => { if (!alias.has(id)) alias.set(id, new Set()); alias.get(id).add(norm(n)); };
  LINKS.forEach((id, n) => { if (id !== '-') put(id, n); }); SEARCH_NAMES.forEach(([id, l]) => l.forEach(n => put(id, n)));
  const items = BOOK.map(b => ({ b, id: 'ref-' + b.id, name: norm(b.name), alias: [...(alias.get(b.id) || [])], genes: b.genes ? b.genes.split(/[,;/ ]+/).map(norm).filter(g => g.length > 1) : [], codes: b.codes.map(norm), short: norm(b.kind === 'c' ? [b.key, b.dx].join(' ') : [b.look, b.think, b.ask].join(' ')), body: '' }));
  TOPICS.forEach(t => { if (alias.has('topic-' + t.id)) items.push({ t, id: 'topic-' + t.id, name: norm(t.name), alias: [...alias.get('topic-' + t.id)], genes: [], codes: [], short: '', body: '' }); });
  const words = new Set(); items.forEach(x => [x.name, ...x.alias, ...x.genes].forEach(n => n.split(' ').forEach(w => { if (w.length > 3) words.add(w); })));
  return INDEX = { items, words: [...words] };
}
const bodyOf = x => x.body || (x.body = ' ' + norm(x.b ? strip(x.b.full.filter(p => p[0] !== 'R').map(p => p[1]).join(' ')) : JSON.stringify(x.t.points)) + ' ');
// Edit distance, counting a swap of two letters as one mistake.
function dist(a, b, max) {
  if (Math.abs(a.length - b.length) > max) return max + 1; let p2 = [], p = [...Array(b.length + 1).keys()];
  for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) { c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) c[j] = Math.min(c[j], p2[j - 2] + 1); } p2 = p; p = c; }
  return p[b.length];
}
const WEAK = new Set(['syndrome', 'disease', 'the', 'of', 'in', 'a', 'and', 'with', 'disorder', 'disorders', 'baby', 'child']);
function find(raw, area) {
  const { items, words } = searchIndex(); let q = norm(raw), fixed = '';
  const pool = items.filter(x => !area || (x.b ? x.b.area : x.t.area) === area); if (!q) return { main: pool, more: [], fixed };
  const starts = (t, w) => (' ' + t).includes(' ' + w);
  const run = q => {
    const all = q.split(' '), w = all.filter(x => !WEAK.has(x)), k = w.length ? w : all, core = k.join(' '), out = [], more = [];
    for (const x of pool) {
      const names = [x.name, ...x.alias], bare = n => n.split(' ').filter(y => !WEAK.has(y)).join(' ');
      let s = x.name === q || bare(x.name) === core ? 100 : x.alias.some(n => n === q || bare(n) === core) ? 95 : x.genes.includes(q) ? 90 - Math.min(x.genes.length, 9) : x.codes.includes(q) ? 80 : x.name.startsWith(q) ? 78 : x.alias.some(n => n.startsWith(q)) ? 74 : names.some(n => k.every(y => starts(n, y))) ? 70 : k.every(y => names.some(n => starts(n, y)) || x.genes.some(g => g.startsWith(y))) ? 60 : q.length > 2 && starts(x.short, q) ? 40 : k.length > 1 && k.every(y => starts(x.short, y)) ? 34 : 0;
      if (s) out.push([s, x]); else if (q.length > 2) { const t = bodyOf(x), n = t.split(' ' + q).length - 1; if (n) more.push([10 + Math.min(n, 9), x]); else if (k.length > 1 && k.every(y => t.includes(' ' + y))) more.push([1, x]); }
    }
    const by = (a, b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name); return { main: out.sort(by).map(y => y[1]), more: more.sort(by).map(y => y[1]), top: out.length ? out[0][0] : 0 };
  };
  let r = run(q);
  if (r.top < 60) {
    const fix = q.split(' ').map(w => { if (w.length < 5 || words.includes(w) || words.some(v => v.startsWith(w))) return w; const max = w.length > 7 ? 2 : 1; let best = w, d = max + 1; for (const v of words) { if (v.length < 4) continue; const e = dist(w, v, max); if (e < d) { d = e; best = v; } } return best; }).join(' ');
    if (fix !== q) { const f = run(fix); if (f.top > r.top) { r = f; fixed = fix; } }
  }
  return Object.assign(r, { fixed });
}
let refState = { q: '', a: '' };
function reference() {
  page(`<h1>Reference</h1><p>${BOOK.filter(b => b.kind === 'c').length} conditions and ${BOOK.filter(b => b.kind === 'a').length} common clinic problems. Each has a mind map and a full chapter.</p><p class="draft">Draft, waiting for clinician review</p>
    <label for="find"><b>Find a condition, gene, sign or R code</b></label><input type="text" id="find" autocomplete="off" autocapitalize="off" spellcheck="false">
    <label for="pick"><b>Area</b></label><select id="pick"><option value="">All areas</option>${AREAS.filter(a => BOOK.some(b => b.area === a.id)).map(a => `<option value="${a.id}">${a.name}</option>`).join('')}</select><div id="found" aria-live="polite"></div>`);
  $('#find').value = refState.q; $('#pick').value = refState.a;
  const row = x => { const b = x.b; return `<li><a href="#${x.id}"><b>${b ? b.name : x.t.name}</b><span>${b ? (b.kind === 'c' ? b.genes : 'Clinic problem. Think of: ' + b.think) : 'Topic: ' + x.t.genes}</span></a></li>`; }, ul = l => `<ul class="list">${l.map(row).join('')}</ul>`;
  const draw = () => {
    refState.q = $('#find').value; refState.a = $('#pick').value; const r = find(refState.q, refState.a), q = refState.q.trim(), az = (a, b) => a.name.localeCompare(b.name), of = k => r.main.filter(x => x.b && x.b.kind === k).sort(az);
    if (!q) return $('#found').innerHTML = (of('a').length ? `<h2>How to approach</h2>${ul(of('a'))}` : '') + (of('c').length ? `<h2>Conditions A to Z</h2>${ul(of('c'))}` : '');
    const top = r.main.slice(0, 25), more = [...r.main.slice(25), ...r.more];
    $('#found').innerHTML = `${r.fixed ? '<p>Nothing spelled exactly like that. These are the closest matches.</p>' : ''}${top.length ? `<h2>Best matches</h2>${ul(top)}` : ''}${more.length ? `<details class="eu"${top.length ? '' : ' open'}><summary><b>Also mentioned in ${plural(more.length, 'chapter')}</b></summary>${ul(more.slice(0, 60))}${more.length > 60 ? '<p class="small">Showing the first 60. Add another word to narrow the list.</p>' : ''}</details>` : ''}${top.length || more.length ? '' : '<p>Nothing matches. Try a gene name or fewer words.</p>'}`;
  };
  $('#find').oninput = draw; $('#pick').onchange = draw; draw();
}
// Links condition names in the differential diagnosis to their pages, first mention only. Clue columns in tables are left alone.
const trail = []; let hop = 0, backTo = 0;
function linkConditions(id) {
  const box = $('#s-D'); if (!box) return;
  const walk = document.createTreeWalker(box, NodeFilter.SHOW_TEXT, { acceptNode: n => n.parentElement.closest('a,h2,h3') || (n.parentElement.closest('td,th') || { cellIndex: 0 }).cellIndex > 0 ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT }), nodes = [], done = new Set();
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes) {
    const l = linkPieces(n.data, id, done); if (l.length < 2) continue;
    const out = document.createDocumentFragment();
    for (const [t, to] of l) if (to) { const a = document.createElement('a'); a.href = '#' + (to.startsWith('topic-') ? to : 'ref-' + to); a.textContent = t; a.onclick = () => { trail.push([location.hash, scrollY, BOOK.find(b => b.id === id).name]); hop = 1; }; out.append(a); } else out.append(t);
    n.replaceWith(out);
  }
}
// After following one of those links, offers a way back to the same place.
function backLink() {
  if (!hop && !backTo) trail.length = 0; hop = 0; if (!trail.length) return;
  const [h, y, name] = trail[trail.length - 1], b = document.createElement('button'); b.className = 'back'; b.textContent = '← Back to ' + name;
  b.onclick = () => { trail.pop(); backTo = y || 1; location.hash = h; }; main.prepend(b);
}
const PARTS = { pic: 'Pictures', K: 'Key points', B: 'Background', T: 'Molecular genetics', V: 'Genotype and phenotype', X: 'Risks in numbers', Q: 'Viva practice', R: 'Key references', H: 'History', E: 'Examination', C: 'Diagnostic criteria', I: 'Investigations', D: 'Differential diagnosis', N: 'Natural history', M: 'Management and surveillance', G: 'Genetic advice', P: 'Pregnancy and prenatal diagnosis', S: 'Support groups', W: 'Do not miss' };
const partBody = x => { if (x[0] === '<') return x; const l = x.split(' \u2022 '); return l.length > 1 ? `<ul>${l.map(y => `<li>${y}</li>`).join('')}</ul>` : `<p>${x}</p>`; };
// Sections start folded, apart from the key points and the warnings. The site remembers what was open while the page stays loaded.
const openSec = new Map(), ALWAYS = ['K', 'W', 'pic'];
const longDate = d => new Date(d + 'T12:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const fold = (k, h, body, open) => `<details class="sec${k === 'W' ? ' trap' : ''}" id="s-${k}" data-k="${k}"${open ? ' open' : ''}><summary><h2>${h}</h2></summary><div>${body}</div></details>`;
// How many statements with a figure carry a source number. Sums, summaries, questions and references are left out.
const FIGURE = /\d ?%|\b1 in [\d,]+|\d-fold|\d times|\d per [\d,]+/;
const MEND = /\b(1 in (2|3|4|8)|2 in 3|3 in 4|1 in 2 to 1 in 4|(12\.5|25|50|75|66|67|100) ?%|half|quarter)(?![\d,.])/g; // simple inheritance risks need no source
function figureNote(b) {
  let all = 0, got = 0;
  for (const [k, h] of b.full) if (!'RQSKWG'.includes(k)) for (const x of h.split(/<\/(?:li|p|tr|h3)>/)) { const t = k === 'X' ? strip(x).replace(MEND, '') : strip(x); if (!FIGURE.test(t) || / = |×|÷/.test(t)) continue; all++; if (/class="src"><a/.test(x)) got++; }
  if (!all) return '';
  return b.checked ? `Figures checked against the numbered sources on ${longDate(b.checked)} (AI-assisted). “source?” marks a figure not yet traced. ${/^(brca1|brca2|palb2|li-fraumeni-syndrome|pten-hamartoma-tumour-syndrome|von-hippel-lindau-syndrome|hereditary-paraganglioma-sdhx|juvenile-polyposis|birt-hogg-dube-syndrome|melanoma-pancreatic-cancer-syndrome|lynch-syndrome|rad51c-rad51d-and-brip1|atm-and-chek2|familial-adenomatous-polyposis|hereditary-diffuse-gastric-cancer|hlrcc-fh-tumour-syndrome|bap1-tumour-predisposition|dicer1-syndrome|inherited-leukaemia-and-lymphoma-risk)$/.test(b.id) ? `UKCGG figures were checked against its one-page guidelines on 28 December 2026${{ 'melanoma-pancreatic-cancer-syndrome': ' (POT1 only)' }[b.id] || ''}.` : /ukcgg\.org\/media/.test(JSON.stringify(b, (k, v) => k === 'cards' ? undefined : v)) ? 'UKCGG figures come from its one-page guidelines, as recorded in GeneRoute in December 2026; check the current version.' : ''}`
    : `${got} of ${all} statements with a figure have a numbered source so far (AI-assisted). Check the others against the key references before you quote them.`;
}
function refPage(id) {
  const b = BOOK.find(x => x.id === id); if (!b) return reference();
  const t = topic(b.topic), was = openSec.get(id) || new Set(ALWAYS), order = [...b.full].sort((x, y) => (y[0] === 'K') - (x[0] === 'K') || (y[0] === 'W') - (x[0] === 'W')), nCards = cardsFor(b).length, ps = papersFor('ref-' + b.id), cs = CONSENSUS.filter(x => x.links.includes('ref-' + b.id)), own = PICMAP['ref-' + b.id] || [], inh = inhPic(b), G = inh && !own.includes(inh) ? picture(inh, 'h3') : '';
  page(`<article class="ref"><p class="crumb"><a href="#reference">Reference</a></p><h1>${b.name}</h1><p class="draft">Draft, waiting for clinician review. Updated ${longDate(DATES[b.id][1])}. ${figureNote(b)}${b.compared ? ` Key figures compared with GeNotes on ${b.compared}.` : ''}</p>
    ${mindMap(mapOf(b), b.name, b.kind === 'c' ? b.genes : 'Clinic problem')}
    <div class="row"><a class="btn pri" href="#cards-ref-${b.id}">Test yourself: ${plural(nCards, 'flashcard')}</a><button id="all" aria-pressed="false">Open every section</button></div>
    ${own.length ? fold('pic', own.length > 1 ? `Pictures (${own.length})` : 'Picture', own.map(p => picture(p, 'h3')).join(''), was.has('pic')) : ''}${order.map(p => fold(p[0], PARTS[p[0]], partBody(p[1]) + (p[0] === 'G' ? G : ''), was.has(p[0]))).join('')}
    ${cs.length ? fold('cons', `UK consensus statements (${cs.length})`, cs.map(consBox).join(''), was.has('cons')) : ''}${ps.length ? fold('papers', `Recent key papers (${ps.length})`, ps.map(paperBox).join(''), was.has('papers')) : ''}
    ${b.upd.length ? `<section class="upd"><h2>Recent guidance</h2>${b.upd.map(u => `<p>${u[0]} <a href="${u[1]}" target="_blank" rel="noopener">${u[2]}</a></p>`).join('')}</section>` : ''}
    <div class="two">${b.codes.length ? `<section><h2>Tests</h2>${codeList(b.codes)}<p class="small">Codes match Test Directory v9.2, November 2026. GeneRoute shows the full criteria.</p></section>` : ''}
    <section><h2>Learn more</h2><ul class="links"><li><a href="#topic-${t.id}">Revise and practise: ${t.name}</a></li>${b.notes ? `<li><a href="https://www.genomicseducation.hee.nhs.uk/genotes/knowledge-hub/${b.notes}/" target="_blank" rel="noopener">GeNotes (NHS England)</a></li>` : ''}${b.gene ? `<li><a href="${gene(b)}" target="_blank" rel="noopener">Search GeneReviews</a></li>` : ''}${t.refs.filter(k => b.area === 'cancer' && /UKCGG/.test(REFS[k][0])).map(k => `<li>${src([k])}</li>`).join('')}</ul></section></div></article>`);
  const secs = [...main.querySelectorAll('.sec')], all = $('#all'), keep = () => { openSec.set(id, new Set(secs.filter(x => x.open).map(x => x.dataset.k))); const on = secs.every(x => x.open); all.textContent = on ? 'Fold the sections' : 'Open every section'; all.setAttribute('aria-pressed', on); };
  secs.forEach(x => x.addEventListener('toggle', keep)); keep();
  all.onclick = () => { const on = !secs.every(x => x.open); secs.forEach(x => { x.open = on || ALWAYS.includes(x.dataset.k); }); };
}
addEventListener('beforeprint', () => main.querySelectorAll('details').forEach(x => { x.open = true; }));

/* ---------- Mind maps ---------- */
const ICON = {
  gene: 'M8 3c0 6 8 6 8 12s-8 3-8 6M16 3c0 6-8 6-8 12s8 3 8 6M9 6h6M9 18h6', family: 'M4 4h6v6H4zM17 4a3 3 0 110 6 3 3 0 010-6zM10 7h4M12 7v7M9 17a3 3 0 106 0 3 3 0 00-6 0', eye: 'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9a3 3 0 110 6 3 3 0 010-6z', test: 'M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3M8 15h8', care: 'M12 20s-8-5-8-11a4 4 0 018-2 4 4 0 018 2c0 6-8 11-8 11z', warn: 'M12 3L2 20h20zM12 10v4M12 17v.5', ask: 'M4 5h16v11h-9l-4 4v-4H4zM8 9h8M8 12h5', idea: 'M9 18h6M10 21h4M12 3a6 6 0 00-4 10c1 1 1 2 1 3h6c0-1 0-2 1-3a6 6 0 00-4-10z', dot: 'M12 8a4 4 0 110 8 4 4 0 010-8z'
};
const icon = k => `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="${ICON[k] || ICON.dot}"/></svg>`;
const mapOf = b => b.kind === 'c' ? [['Inheritance', b.inh, 'gene'], ['Key features', b.key, 'eye'], ['Diagnosis', b.dx, 'test'], ['Management', b.mx, 'care'], ['Family', b.fam, 'family'], ['Do not miss', warnOf(b), 'warn']] : [['Ask', b.ask, 'ask'], ['Look for', b.look, 'eye'], ['Think of', b.think, 'idea'], ['Tests', b.test, 'test'], ['Do not miss', b.warn, 'warn']];
// The first warning from the chapter fills the last branch.
const warnOf = b => { const w = (b.full.find(p => p[0] === 'W') || ['', ''])[1], m = w.match(/<li>(.*?)<\/li>/) || w.match(/<p>(.*?)<\/p>/); return m ? strip(m[1]).trim() : ''; };
function mindMap(rows, title, sub, level = 'h2') {
  rows = rows.filter(r => r[1]);
  return `<section class="mm"><div class="mm-c"><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</div><svg class="mm-l" aria-hidden="true"></svg><ul>${rows.map((r, i) => `<li class="b${i % 6}"><button class="mm-t" aria-expanded="true">${icon(r[2])}<span>${r[0]}</span></button><div class="mm-a">${r[1]}</div></li>`).join('')}</ul><button class="mm-h" aria-pressed="false">Hide the answers</button></section>`;
}
const branches = box => [...box.querySelectorAll(':scope > ul > li')];
// Draws a curved branch from the centre to each box.
function drawBranches(box) {
  const svg = box.querySelector('.mm-l'), o = box.getBoundingClientRect(), c = box.querySelector('.mm-c').getBoundingClientRect(); if (!o.width) return;
  svg.setAttribute('viewBox', `0 0 ${o.width} ${o.height}`);
  const lis = branches(box), last = lis[lis.length - 1].getBoundingClientRect(), trunk = last.left > c.left && last.top > c.bottom && last.left < c.right ? `<path class="trunk" d="M${c.left - o.left + 22} ${c.bottom - o.top - 2}V${last.top - o.top + 12}"/>` : '';
  svg.innerHTML = trunk + branches(box).map(li => {
    const r = li.getBoundingClientRect(), wide = c.top > r.top || r.left > c.right || r.right < c.left, y = r.top - o.top + 28;
    if (!wide) { const x = c.left - o.left + 22, x1 = r.left - o.left; return `<path class="${li.className}" d="M${x} ${y - 17}Q${x} ${y} ${x1} ${y}"/>`; }
    const left = r.right < c.left + 1, x0 = (left ? c.left : c.right) - o.left, y0 = c.top + c.height / 2 - o.top, x1 = (left ? r.right : r.left) - o.left, m = (x0 + x1) / 2; return `<path class="${li.className}" d="M${x0} ${y0}C${m} ${y0} ${m} ${y} ${x1} ${y}"/>`;
  }).join('');
}
const watch = new ResizeObserver(l => l.forEach(e => drawBranches(e.target)));
function startMaps() {
  watch.disconnect();
  main.querySelectorAll('.mm').forEach(box => {
    const lis = branches(box), h = box.querySelector('.mm-h');
    const set = (li, on) => { li.classList.toggle('shut', !on); li.querySelector('.mm-t').setAttribute('aria-expanded', on); };
    lis.forEach(li => { li.querySelector('.mm-t').onclick = () => { set(li, li.classList.contains('shut')); drawBranches(box); }; });
    h.onclick = () => { const hide = h.getAttribute('aria-pressed') !== 'true'; lis.forEach(li => set(li, !hide)); h.setAttribute('aria-pressed', hide); h.textContent = hide ? 'Show the answers' : 'Hide the answers'; box.classList.toggle('quiz', hide); drawBranches(box); };
    watch.observe(box); drawBranches(box);
  });
}
const mapLink = l => l.replace(/\[([^\]|]+)\|([a-z0-9-]+)\]/g, (m, a, id) => `<a href="#${id.startsWith('topic-') ? id : 'ref-' + id}">${a}</a>`);
const mapHTML = m => mindMap(m.rows.map(r => [r[0], `<ul>${r[2].map(x => `<li>${mapLink(x)}</li>`).join('')}</ul>`, r[1]]), m.name, m.sub);
function mapsPage(id) {
  const m = MAPS.find(x => x.id === id);
  if (m) return page(`<p class="crumb"><a href="#maps">Mind maps</a></p><h1>${m.name}</h1><p class="draft">Draft, waiting for clinician review</p>${mapHTML(m)}<p>${m.tip}</p><div class="row"><a class="btn pri" href="#area-${m.area}">Revise ${areaOf(m.area).name}</a><a class="btn" href="#cards-in-${m.area}">Flashcards</a></div>`);
  page(`<h1>Mind maps</h1><p>Start here to see how a subject fits together. Tap a condition to open its page. Hide the answers, then say each branch aloud before you tap it.</p>${AREAS.filter(a => MAPS.some(x => x.area === a.id)).map(a => `<div class="head sm">${pic(a.id, 56)}<h2>${a.name}</h2></div><ul class="list">${MAPS.filter(x => x.area === a.id).map(x => `<li><a href="#maps-${x.id}"><b>${x.name}</b><span>${x.rows.map(r => r[0]).join(', ')}</span></a></li>`).join('')}</ul>`).join('')}<p>Every condition and clinic problem in the <a href="#reference">reference</a> has its own mind map too.</p>`);
}

/* ---------- Pictures ---------- */
function picsPage(id) {
  const a = areaOf(id), of = x => PICS.filter(p => p.area === x);
  if (a && of(id).length) { page(`<p class="crumb"><a href="#pics">Pictures</a></p><h1>${a.name} pictures</h1><p class="draft">Draft, waiting for clinician review</p><p>Hide the labels, name each part aloud, then check.</p><div class="gal">${of(id).map(p => picture(p).replace('<button class="hide"', `<p class="small">Used in: ${p.on.filter(k => k.startsWith('ref-')).slice(0, 5).map(k => `<a href="#${k}">${BOOK.find(b => 'ref-' + b.id === k).name}</a>`).join(', ')}</p><button class="hide"`)).join('')}</div>`); return; }
  page(`<h1>Pictures</h1><p>Teaching diagrams of mechanisms, pathways, tests and signs. You can hide the labels to test yourself.</p>${AREAS.filter(x => of(x.id).length).map(x => `<div class="head sm">${pic(x.id, 56)}<h2><a href="#pics-${x.id}">${x.name}</a></h2></div><ul class="list">${of(x.id).map(p => `<li><a href="#pics-${x.id}" data-to="pic-${p.id}"><b>${p.title}</b></a></li>`).join('')}</ul>`).join('')}`);
  main.querySelectorAll('[data-to]').forEach(l => { l.onclick = () => { goPic = l.dataset.to; }; });
}
let goPic = '';

/* ---------- Flashcards: the viva questions from every chapter ---------- */
const hash = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
const cardsFor = b => b.cards || (b.cards = [...(b.full.find(p => p[0] === 'Q') || ['', ''])[1].matchAll(/<summary>(.*?)<\/summary><p>(.*?)<\/p>/g)].map(m => ({ id: b.id + '~' + hash(m[1]), q: m[1], a: m[2], b })));
let CARDS = null; const allCards = () => CARDS || (CARDS = BOOK.flatMap(cardsFor));
const dueCards = l => l.filter(c => db.cards[c.id] && db.cards[c.id][1] <= day());
function cardsPage(id) {
  if (id) return runCards(id);
  const all = allCards(), seen = all.filter(c => db.cards[c.id]), known = seen.filter(c => db.cards[c.id][0] > 0).length, d = dueCards(all).length, set = a => all.filter(c => c.b.area === a);
  page(`<h1>Flashcards</h1><p>${all.length.toLocaleString('en-GB')} questions from the chapters. Answer aloud, then turn the card. Cards you miss come back tomorrow. Cards you know wait longer each time.</p><p>${seen.length} seen, ${known} known, ${d} due today.</p><div class="row">${d ? `<a class="btn pri" href="#cards-due">Review ${plural(d, 'card')} due</a>` : ''}<a class="btn${d ? '' : ' pri'}" href="#cards-all">15 mixed cards</a></div>
    <ul class="list">${AREAS.filter(a => set(a.id).length).map(a => { const l = set(a.id), k = l.filter(c => (db.cards[c.id] || [0])[0] > 0).length; return `<li><a href="#cards-in-${a.id}"><b>${a.name}</b><span>${plural(l.length, 'card')}</span><i>${Math.round(k / l.length * 100)}%</i></a></li>`; }).join('')}</ul><p class="small">Draft, waiting for clinician review.</p>`);
}
function runCards(id) {
  const ref = id.startsWith('ref-') && BOOK.find(b => b.id === id.slice(4)), ar = id.startsWith('in-') && areaOf(id.slice(3)), pool = ref ? cardsFor(ref) : ar ? allCards().filter(c => c.b.area === ar.id) : allCards();
  const d = shuffle(dueCards(pool)), fresh = shuffle(pool.filter(c => !db.cards[c.id])), rest = shuffle(pool), l = ref ? pool : id === 'due' ? d.slice(0, 30) : [...new Set([...d, ...fresh, ...rest])].slice(0, 15), title = ref ? ref.name : ar ? ar.name : id === 'due' ? 'Cards due' : 'Mixed cards'; let i = 0, ok = 0;
  if (!l.length) return page('<h1>Flashcards</h1><p>Nothing is due today.</p><div class="row"><a class="btn pri" href="#cards">All flashcards</a></div>');
  const mark = good => { const c = l[i], r = db.cards[c.id] || [0]; const box = good ? Math.min(r[0] + 1, 4) : 0; db.cards[c.id] = [box, later(GAP[box])]; ok += good; active(); save(); i++; i < l.length ? show() : done(); };
  const done = () => { page(`<div class="q"><h1>${title}</h1><p class="big">${ok} of ${l.length}</p><p>${ok === l.length ? 'You knew them all.' : 'The ones you missed come back tomorrow.'}</p><div class="row"><button class="pri" id="again">${ref ? 'Go again' : 'Another set'}</button>${ref ? `<a class="btn" href="#ref-${ref.id}">Back to the chapter</a>` : ''}<a class="btn" href="#cards">All flashcards</a></div></div>`); $('#again').onclick = route; main.focus({ preventScroll: true }); scrollTo(0, 0); };
  const show = () => {
    const c = l[i];
    page(`<div class="q"><div class="meta"><span>${title}: card ${i + 1} of ${l.length}</span><a href="#${ref ? 'ref-' + ref.id : 'cards'}">Stop</a></div><div class="bar"><div style="width:${i / l.length * 100}%"></div></div><div class="card">${ref ? '' : `<p class="small">${c.b.name}</p>`}<h1 class="stem" tabindex="-1" id="stem">${c.q}</h1><div id="out" aria-live="polite"></div></div><div class="row" id="act"><button class="pri" id="turn">Show the answer</button></div></div>`);
    if (i) { scrollTo(0, 0); $('#stem').focus({ preventScroll: true }); }
    $('#turn').onclick = () => { $('#out').innerHTML = `<p class="ans-t">${c.a}</p>${ref ? '' : `<p class="small"><a href="#ref-${c.b.id}">Open the chapter</a></p>`}`; $('#act').innerHTML = '<button id="no">Missed it</button><button class="pri" id="yes">Knew it</button>'; $('#no').onclick = () => mark(0); $('#yes').onclick = () => mark(1); $('#yes').focus({ preventScroll: true }); };
  };
  show();
}

/* ---------- Curriculum checklist ---------- */
function curriculum() {
  const n = CURRICULUM.reduce((a, s) => a + s.groups.reduce((b, g) => b + g.items.length, 0), 0);
  page(`<p class="crumb"><a href="#topics">All topics</a></p><h1>Curriculum checklist</h1><p>Every presentation and condition named in section 3.4 of the 2021 Clinical Genetics curriculum (updated January 2026), plus the specialty capabilities: ${n} items. Each links to the topic that covers it.</p>${CURRICULUM.map(s => `<h2>${s.name}</h2>${s.groups.map(g => `<h3>${g.label}</h3><ul class="chips">${g.items.map(i => { const m = mastery(inTopic(i[1])); return `<li><a href="#topic-${i[1]}">${m >= .8 ? '<b aria-label="secure">✓</b> ' : ''}${i[0][0].toUpperCase() + i[0].slice(1)}</a></li>`; }).join('')}</ul>`).join('')}`).join('')}<p class="small">A tick means you got at least 80% of that topic’s questions right last time. The ECMGG covers more rare conditions. <a href="#europe">See the European syllabus</a>.</p>`);
}

function europe() {
  const n = EURO.reduce((a, g) => a + g.items.length, 0);
  page(`<p class="crumb"><a href="#topics">All topics</a></p><h1>European syllabus</h1><p>The ${EURO.length} groups of conditions in the 2023 European training requirements, which the ECMGG follows: ${n} items. Each links to its entry.</p>${EURO.map(g => `<details class="eu"><summary><b>${g.name.replace(/^3\.\d+ /, '')}</b> (${g.items.length})</summary><ul class="chips">${g.items.map(i => `<li><a href="#${i[1]}">${i[0]}</a></li>`).join('')}</ul></details>`).join('')}<p class="small">Where the syllabus names only a category, such as “other”, this site covers the main examples. <a href="https://uems-genetics.org/Documents/ETR%20MedGen%202023_23-10-21.pdf" target="_blank" rel="noopener">See the syllabus document</a>.</p>`);
}

/* ---------- Progress and about ---------- */
// Only the expected shapes are accepted, so a damaged or edited code cannot put anything else on the page.
const plain = o => !!o && typeof o === 'object' && !Array.isArray(o), num = v => typeof v === 'number' && isFinite(v) && v >= 0, dated = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v);
const goodProgress = x => plain(x) && ['q', 'risk', 'saq', 'cards'].every(k => x[k] === undefined || plain(x[k])) && Array.isArray(x.days);
function joinProgress(x) {
  const Q = new Set(SBA.map(q => q.id)), C = new Set(allCards().map(c => c.id)), G = new Set(RISK.map(g => g.id)), A = new Set(SAQ.map(s => s.id));
  for (const [k, r] of Object.entries(x.q || {})) if (Q.has(k) && plain(r) && [r.n, r.ok, r.box].every(num) && dated(r.due) && (!db.q[k] || r.n > db.q[k].n)) db.q[k] = { n: r.n, ok: r.ok, box: Math.min(r.box | 0, 4), last: r.last ? 1 : 0, missed: !!r.missed, due: r.due };
  for (const [k, r] of Object.entries(x.cards || {})) if (C.has(k) && Array.isArray(r) && num(r[0]) && dated(r[1]) && (!db.cards[k] || r[1] > db.cards[k][1])) db.cards[k] = [Math.min(r[0] | 0, 4), r[1]];
  for (const [k, r] of Object.entries(x.risk || {})) if (G.has(k) && plain(r) && num(r.n) && num(r.ok) && (!db.risk[k] || r.n > db.risk[k].n)) db.risk[k] = { n: r.n, ok: r.ok };
  for (const [k, r] of Object.entries(x.saq || {})) if (A.has(k) && plain(r) && Array.isArray(r.t) && !db.saq[k]) db.saq[k] = { a: Object.fromEntries(Object.entries(plain(r.a) ? r.a : {}).filter(e => /^\d$/.test(e[0]) && typeof e[1] === 'string')), t: r.t.filter(v => /^\d-\d+$/.test(v)), marked: r.marked ? 1 : 0 };
  db.days = [...new Set([...db.days, ...x.days.filter(dated)])].sort();
}
function progress() {
  const known = allCards().filter(c => (db.cards[c.id] || [0])[0] > 0).length, seen = SBA.filter(q => db.q[q.id]).length, pb = (n, v) => `<div class="pb"><span>${n}</span><div class="bar"><div style="width:${v * 100}%"></div></div><span>${Math.round(v * 100)}%</span></div>`;
  page(`<h1>Your progress</h1><p>${seen} of ${SBA.length} questions tried. ${plural(streak(), 'day')} in a row. ${plural(due().length, 'mistake')} due for review. ${plural(known, 'flashcard')} known.</p>${due().length ? '<div class="row"><a class="btn pri" href="#mistakes">Review mistakes</a></div>' : ''}<div class="mapbox"><svg id="map" role="group" aria-label="Curriculum map"></svg><p class="key">Each shape fills as you answer that area’s questions correctly.</p></div><h2>Correct at last try</h2>${AREAS.map(a => pb(`<a href="#area-${a.id}">${a.name}</a>`, areaMastery(a))).join('')}
    <h2>Your data</h2><p>${saved ? 'Progress is saved only in this browser on this device. Nobody else can see it. Clearing your browser data removes it.' : 'This browser is blocking storage, so progress will be lost when you close the page.'}</p><div class="row"><button id="wipe">Delete my progress</button></div>
    ${reports().length ? `<h2>Problems you reported</h2><p><a href="#reports">${plural(reports().length, 'report')} saved on this device</a></p>` : ''}
    <h2>Move to another device</h2><p>Copy your progress code here. On the other device, open this page, paste the code and press Add. Both sets are joined, and nothing is lost.</p><div class="row"><button id="copy">Copy my progress code</button></div><label for="code"><b>Progress code</b></label><textarea id="code" rows="3" autocomplete="off" spellcheck="false"></textarea><div class="row"><button id="paste">Add to this device</button></div><p id="moved" role="status"></p>`);
  $('#copy').onclick = async () => { const c = $('#code'); c.value = btoa(unescape(encodeURIComponent(JSON.stringify(db)))); c.select(); let ok = false; try { await navigator.clipboard.writeText(c.value); ok = true; } catch (e) { try { ok = document.execCommand('copy'); } catch (f) { ok = false; } } $('#moved').textContent = ok ? 'Copied. Send it to yourself, for example in a note.' : 'Select all the text in the box and copy it.'; };
  $('#paste').onclick = () => { let x; try { x = JSON.parse(decodeURIComponent(escape(atob($('#code').value.replace(/\s/g, ''))))); } catch (e) { x = null; } if (!goodProgress(x)) { $('#moved').textContent = 'That code is not complete. Copy it again and paste all of it.'; return; } joinProgress(x); save(); progress(); $('#moved').textContent = 'Added to this device.'; };
  drawMap(); $('#wipe').onclick = e => { if (!e.target.dataset.sure) { e.target.dataset.sure = 1; e.target.textContent = 'Delete everything? Press again'; return; } db = EMPTY(); save(); progress(); };
}
function about() {
  page(`<h1>About this site</h1><p>A free revision site for UK clinical genetics trainees. It follows the 2021 curriculum, updated in January 2026.</p><h2>How questions are made</h2><p>Questions were drafted with AI. Each topic lists sources for checking and further reading, and the date it was written. A topic stays marked as a draft until a named clinician has reviewed it. There are ${TOPICS.length} topics, ${SBA.length} single best answer questions and ${SAQ.length} short answer questions. Test criteria come from the National Genomic Test Directory, version 9.2 (November 2026). Where cancer guidelines differ, this site follows UKCGG.</p><h2>Help improve it</h2><p>Use the Report a problem button at the bottom of any page. Your report is saved on your device, and you choose how to send it.</p><p>Consultants and trainees can suggest or correct questions. <a href="${REPO}" target="_blank" rel="noopener">See the project on GitHub</a>.</p><h2>Limits</h2><p>This is for exam revision only. Check current guidance before any clinical decision. Never enter patient details.</p>`);
}

/* ---------- Report a problem ---------- */
// Reports are kept in this browser, and the reader chooses how to send them. Put the site lead's address in REPORT_EMAIL to fill in the email.
const REPORT_EMAIL = '', RKEY = 'cgr.reports', KINDS = ['Clinically wrong', 'Out of date', 'Wrong answer marked', 'Unclear or badly worded', 'Spelling or link', 'Something missing', 'Picture is wrong', 'Site not working'];
let memo = []; const reports = () => { try { const l = JSON.parse(localStorage.getItem(RKEY) || '[]'); return Array.isArray(l) ? l.filter(plain) : []; } catch (e) { return memo; } };
const keepReports = l => { memo = l; try { localStorage.setItem(RKEY, JSON.stringify(l)); } catch (e) { /* storage is blocked, so reports last until the page closes */ } };
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const asText = r => [`Clinical genetics revision: problem report`, `Where: ${r.where}`, `Page: #${r.hash}`, r.id ? `Item: ${r.id}` : '', `Type: ${r.kind}`, `Problem: ${r.note}`, r.fix ? `Should say, or source: ${r.fix}` : '', `Date: ${r.day}`].filter(Boolean).join('\n');
async function copyText(t) { try { await navigator.clipboard.writeText(t); return true; } catch (e) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (f) { ok = false; } a.remove(); return ok; } }
const mailTo = (s, t) => `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(s)}&body=${encodeURIComponent(t.replace(/\n/g, '\r\n'))}`;
const sendRow = () => `<div class="row"><button class="pri" data-send="copy">Copy</button><a class="btn" data-send="mail" href="#" target="_blank" rel="noopener">Email</a>${navigator.share ? '<button data-send="share">Share</button>' : ''}<a class="btn" data-send="git" href="#" target="_blank" rel="noopener">GitHub</a></div><p class="small">Copy lets you paste it into Teams or an email. GitHub needs an account, and anyone can read what is posted there.</p><p data-said role="status"></p>`;
// Wires the four ways to send. Links are filled in first, so the browser opens them itself.
function wireSend(box, title, text) {
  const say = t => { box.querySelector('[data-said]').textContent = t; };
  box.querySelector('[data-send=mail]').href = mailTo(title, text); box.querySelector('[data-send=git]').href = `${REPO}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(text)}`;
  box.querySelector('[data-send=copy]').onclick = async () => say(await copyText(text) ? 'Copied. Paste it into a message to the person who runs the site.' : 'This browser blocked copying. Use Email or GitHub.');
  const s = box.querySelector('[data-send=share]'); if (s) s.onclick = () => navigator.share({ title, text }).catch(e => { if (e.name !== 'AbortError') say('Sharing did not work here. Use Copy.'); });
}
const repBox = document.getElementById('report');
function openReport(id) {
  const h1 = main.querySelector('h1'), stem = main.querySelector('#stem'), where = (stem ? 'Question: ' + stem.textContent : h1 ? h1.textContent : 'Home').slice(0, 200), hash = location.hash.slice(1) || 'home', item = id || (stem ? stem.dataset.id : '') || '';
  repBox.innerHTML = `<form method="dialog"><h2>Report a problem</h2><p class="small">${esc(where)}</p><label for="rk"><b>What is wrong?</b></label><select id="rk" required><option value="">Choose one</option>${KINDS.map(k => `<option>${k}</option>`).join('')}</select><label for="rn"><b>Describe the problem</b></label><textarea id="rn" rows="4" required maxlength="2000"></textarea><label for="rf"><b>What should it say? Add a source if you can.</b></label><textarea id="rf" rows="3" maxlength="2000"></textarea><p class="small">Do not include patient details.</p><p id="re" class="fb b" role="alert"></p><div class="row"><button type="submit" class="pri">Save report</button><button type="button" id="rx">Cancel</button></div></form>`;
  repBox.querySelector('#rx').onclick = () => repBox.close();
  repBox.querySelector('form').onsubmit = e => {
    e.preventDefault(); const v = k => repBox.querySelector(k).value.trim(), r = { where, hash, id: item, kind: v('#rk'), note: v('#rn'), fix: v('#rf'), day: day() };
    if (!r.kind || !r.note) { repBox.querySelector('#re').textContent = 'Choose a type and describe the problem.'; return; }
    keepReports([...reports(), r]);
    repBox.innerHTML = `<h2 tabindex="-1">Now send it</h2><p>The report is saved on this device, but nobody has seen it yet. Choose how to send it.</p><pre>${esc(asText(r))}</pre>${sendRow()}<div class="row"><button id="rx">Done</button></div>`;
    wireSend(repBox, `Problem: ${where.slice(0, 80)}`, asText(r)); repBox.querySelector('#rx').onclick = () => repBox.close(); repBox.querySelector('h2').focus();
  };
  repBox.showModal();
}
document.addEventListener('click', e => { const b = e.target.closest('.rep'); if (b) openReport(b.dataset.rep); });
function reportsPage() {
  const l = reports(); if (!l.length) return page('<h1>Your reports</h1><p>You have not reported any problems on this device.</p><div class="row"><a class="btn pri" href="#home">Back to home</a></div>');
  page(`<h1>Your reports</h1><p>These are saved only on this device. Send them all together, then delete them.</p><div id="sendall">${sendRow()}</div>${l.map((r, i) => `<div class="part"><p><b>${esc(r.kind)}</b>: ${esc(r.note)}</p>${r.fix ? `<p>Should say, or source: ${esc(r.fix)}</p>` : ''}<p class="small"><a href="#${esc(r.hash)}">${esc(r.where)}</a>, ${esc(r.day)}</p><button data-del="${i}">Delete</button></div>`).join('')}`);
  wireSend(document.getElementById('sendall'), `${plural(l.length, 'problem report')}: Clinical genetics revision`, l.map(asText).join('\n\n'));
  main.querySelectorAll('[data-del]').forEach(b => { b.onclick = () => { keepReports(l.filter((x, i) => i !== +b.dataset.del)); reportsPage(); }; });
}

/* ---------- R codes ---------- */
// Links every Test Directory code in the text to its page in the GeneRoute Explorer. Runs on anything added to the page, so quiz answers are covered too.
const isCode = c => Object.prototype.hasOwnProperty.call(CODE_NAMES, c);
// Answer options are buttons, which cannot hold links, so their codes are listed below once the question is answered.
const testsIn = text => { const l = [...new Set(text.match(/\bR\d{1,3}\b/g) || [])].filter(isCode); return l.length ? `<p class="small">Tests mentioned: ${l.map(c => `<a class="rc" href="${GR + c}" target="_blank" rel="noopener">${c}: ${CODE_NAMES[c]}</a>`).join('; ')}</p>` : ''; };
function linkCodes(root) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => /\bR\d/.test(n.data) && n.parentElement && !n.parentElement.closest('a,button,summary,option,textarea,svg,h1') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }), nodes = [];
  while (walk.nextNode()) nodes.push(walk.currentNode);
  for (const n of nodes) {
    const l = n.data.split(/\b(R\d{1,3})\b/); if (!l.some((t, i) => i % 2 && isCode(t))) continue;
    n.replaceWith(...l.map((t, i) => { if (!(i % 2) || !isCode(t)) return t; const a = document.createElement('a'); a.href = GR + t; a.target = '_blank'; a.rel = 'noopener'; a.className = 'rc'; a.title = CODE_NAMES[t] + ' (opens the Test Directory Explorer)'; a.textContent = t; return a; }));
  }
}
new MutationObserver(() => linkCodes(main)).observe(main, { childList: true, subtree: true });

/* ---------- Routing ---------- */
function route() {
  stopClock(); const h = location.hash.slice(1) || 'home', [a, ...r] = h.split('-'), id = r.join('-');
  if (h === 'main') return;
  const V = { home, cards: () => cardsPage(id), maps: () => mapsPage(id), pics: () => picsPage(id), reports: reportsPage, glossary: glossaryPage, papers: papersPage, consensus: consensusPage, bayes: bayesPage, topics: topicsPage, curriculum, europe, exams, reference, ref: () => refPage(id), progress, about, mock: mockStart, area: () => area(id), topic: () => topicPage(id), case: () => caseRun(h), oral: () => id ? oral(h) : oralList(), saq: () => id ? saq(h) : saqList(), paper: () => paper(id), risk: () => id ? risk(id) : riskList(),
    daily: () => runSBA(dailySet(), { title: 'Daily five', daily: 1 }), mistakes: () => runSBA(shuffle(due()).slice(0, 15), { title: 'Mistakes', empty: 'Nothing is due today. Missed questions come back the next day.' }),
    practice: () => runSBA(shuffle(id === 'all' ? SBA : areaOf(id.slice(3)) && id.startsWith('in-') ? inArea(id.slice(3)) : inTopic(id)), { title: id === 'all' ? 'All topics' : id.startsWith('in-') ? (areaOf(id.slice(3)) || {}).name : (topic(id) || {}).name || 'Practice', empty: 'There are no questions here yet.' }) };
  closeTerm(); (V[a] || home)(); if (a === 'ref') linkConditions(id); backLink(); startMaps(); if (['ref', 'topic', 'papers', 'consensus', 'bayes', 'pics'].includes(a)) dotTerms(main); scrollTo(0, backTo); backTo = 0; if (goPic) { const e = document.getElementById(goPic); goPic = ''; if (e) e.scrollIntoView(); }
  const sec = ['risk', 'bayes'].includes(a) ? 'risk' : ['reference', 'ref', 'papers', 'consensus', 'glossary', 'maps', 'pics'].includes(a) ? 'reference' : ['exams', 'mock', 'saq', 'paper', 'oral', 'cards'].includes(a) ? 'exams' : ['progress', 'reports'].includes(a) ? 'progress' : ['topics', 'curriculum', 'europe', 'area', 'topic', 'case', 'practice'].includes(a) ? 'topics' : '';
  document.querySelectorAll('nav a').forEach(n => n.getAttribute('href') === '#' + sec ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current'));
}
addEventListener('hashchange', () => { route(); main.focus({ preventScroll: true }); }); route();
}
