// Drawing tools and page parts for the teaching pictures in content/pics.js. Colours come from css/site.css.
// Every picture is 340 units wide, so its text stays readable on a phone. Classes k0 to k5 set the colour.
const PW = 340, LH = 16, fitText = (s, w) => String(s).split('\n').flatMap(l => {
  const out = []; let cur = '';
  for (const p of l.split(' ')) { if (cur && (cur + ' ' + p).length * 6.9 > w) { out.push(cur); cur = p; } else cur = cur ? cur + ' ' + p : p; }
  return [...out, cur];
});
const D = {
  // Text. a: start, middle or end. c: class. w: wrap width.
  t: (x, y, s, { a = 'start', c = '', w = 999 } = {}) => fitText(s, w).map((l, i) => `<text class="lb ${c}" x="${x}" y="${y + i * LH}" text-anchor="${a}">${l}</text>`).join(''),
  h: (x, y, s, a = 'start') => D.t(x, y, s, { c: 'h', a }),
  // Box with centred, wrapped text. Height follows the text unless h is given.
  bh: (w, s) => fitText(s, w - 14).length * LH + 14,
  b: (x, y, w, s, { c = '', h } = {}) => { const l = fitText(s, w - 14), H = h || l.length * LH + 14, y0 = y + H / 2 - l.length * LH / 2 + 12; return `<g class="bx ${c}"><rect x="${x}" y="${y}" width="${w}" height="${H}" rx="8"/>${l.map((q, i) => `<text class="lb" x="${x + w / 2}" y="${y0 + i * LH}" text-anchor="middle">${q}</text>`).join('')}</g>`; },
  l: (d, c = '') => `<path class="ln ${c}" d="${d}"/>`,
  // Arrow, or a flat end for "blocks".
  a: (x1, y1, x2, y2, c = '', stop) => { const g = Math.atan2(y2 - y1, x2 - x1), q = (r, o) => `${(x2 + r * Math.cos(g + o)).toFixed(1)} ${(y2 + r * Math.sin(g + o)).toFixed(1)}`; return `<path class="ln ${c}" d="M${x1} ${y1}L${x2} ${y2}${stop ? `M${q(8, Math.PI / 2)}L${q(8, -Math.PI / 2)}` : `M${q(9, 2.55)}L${x2} ${y2}L${q(9, -2.55)}`}"/>`; },
  r: (x, y, w, h, c = 'f0', rx = 3) => `<rect class="${c}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`,
  o: (x, y, r, c = 'f0') => `<circle class="${c}" cx="${x}" cy="${y}" r="${r}"/>`,
  sq: (x, y, r, c) => `<rect class="${c}" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>`,
  // Table: cells may be text, or true, false or 'part' for a filled, empty or half dot.
  tab: (y, cols, rows, head) => {
    let s = '', yy = y; const xs = cols.reduce((l, w) => [...l, l[l.length - 1] + w], [4]);
    const line = (r, h) => { const H = Math.max(...r.map((v, i) => typeof v === 'string' && v !== 'part' ? fitText(v, cols[i] - 8).length : 1)) * LH + 10; r.forEach((v, i) => { const cx = xs[i] + cols[i] / 2, cy = yy + H / 2; s += v === true ? D.o(cx, cy, 7, 'f3') : v === false ? D.o(cx, cy, 7, 'e') : v === 'part' ? D.o(cx, cy, 7, 'e') + `<path class="f3" d="M${cx} ${cy - 7}a7 7 0 000 14z"/>` : D.t(xs[i] + 2, yy + 16, v, { w: cols[i] - 8, c: h || i === 0 ? 'h' : '' }); }); yy += H; s += D.l(`M4 ${yy}H336`, 'gr'); };
    if (head) line(head, 1); rows.forEach(r => line(r)); return { s, y: yy };
  },
  // Steps down the page with arrows between them.
  steps: (x, y, w, items, gap = 20) => { let s = ''; items.forEach(([txt, c], i) => { s += D.b(x, y, w, txt, { c }); const h = D.bh(w, txt); y += h; if (i < items.length - 1) { s += D.a(x + w / 2, y + 2, x + w / 2, y + gap - 2); y += gap; } }); return { s, y }; }
};
const PICMAP = {}; PICS.forEach(p => p.on.forEach(k => (PICMAP[k] = PICMAP[k] || []).push(p)));
const picture = (p, level = 'h2') => { const [h, s] = p.draw(); return `<figure class="pict" id="pic-${p.id}"><${level}>${p.title}</${level}><svg class="pc" viewBox="0 0 ${PW} ${Math.ceil(h)}" role="img" aria-label="${p.title}. ${p.cap.replace(/"/g, '&quot;')}">${s}</svg><figcaption>${p.cap}</figcaption><button class="hide" aria-pressed="false">Hide the labels</button></figure>`; };
const picsFor = k => (PICMAP[k] || []).map(p => picture(p)).join('');
// The inheritance picture for a condition, if its first pattern is clear.
const inhPic = b => {
  const s = b.kind === 'c' ? b.inh : '', id = /^(Usually |Mostly )?autosomal dominant/i.test(s) && !/ or |father|recessive|X-linked|female/.test(s) ? 'inh-ad' : /^(Usually |Mostly )?autosomal recessive/i.test(s) && !/ or |dominant|X-linked|penetrance/.test(s) ? 'inh-ar'
    : /^X-linked/.test(s) && !/ or |dominant|female|women|expansion|recessive$|others/.test(s.replace(/^X-linked recessive/, 'X-linked')) ? 'inh-xl' : /^Maternal(ly)?\b(?! metabolic)/.test(s) ? 'inh-mt' : '';
  return PICS.find(p => p.id === id) || null;
};
document.addEventListener('click', e => { const b = e.target.closest('.pict .hide'); if (!b) return; const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on); b.textContent = on ? 'Show the labels' : 'Hide the labels'; b.closest('.pict').classList.toggle('blank', on); });
