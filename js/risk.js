// Pedigree risk questions. Each generator returns new numbers every time.
// Answers are exact fractions [numerator, denominator]; tests are in tests/risk.test.js.
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const F = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
const mul = (...f) => F(f.reduce((a, x) => a * x[0], 1), f.reduce((a, x) => a * x[1], 1));
const add = (a, b) => F(a[0] * b[1] + b[0] * a[1], a[1] * b[1]);
const div = (a, b) => F(a[0] * b[1], a[1] * b[0]);
const comp = a => F(a[1] - a[0], a[1]);
const pow = (a, n) => F(a[0] ** n, a[1] ** n);
const val = f => f[0] / f[1];
const show = f => f[1] === 1 ? String(f[0]) : `${f[0]}/${f[1]}`;
const pc = f => { const v = val(f) * 100; return (v >= 10 ? v.toFixed(1) : v.toFixed(2)).replace(/\.?0+$/, '') + '%'; };
const oneIn = f => { const v = f[1] / f[0]; return '1 in ' + (Number.isInteger(v) ? v : v.toFixed(v < 10 ? 1 : 0)); };
const H = [1, 2], Q = [1, 4];

// Bayes table: rows are [label, value if carrier, value if not]; the first row is the prior.
function bayes(rows) {
  const j1 = mul(...rows.map(r => r[1])), j0 = mul(...rows.map(r => r[2]));
  return { rows, j1, j0, post: div(j1, add(j1, j0)) };
}
// People: [id, x, generation, sex, options]. Unions: [a, b, children, consanguineous].
const kidsRow = (n, from, gen, opt) => Array.from({ length: n }, (_, i) => ['s' + i, from + i, gen, 'm', opt || {}]);

const RISK = [
  { id: 'recessive-sib', name: 'Carrier risk in a sibling', skill: 'Autosomal recessive', levels: [20, 25, 40, 50, 60],
    make(c) {
      const pr = [1, c], ans = mul([2, 3], pr, Q);
      return { text: `Ravi’s sister has an autosomal recessive condition. Ravi is well. His partner has no family history, and the carrier frequency in her population is 1 in ${c}. What is the chance that their first child is affected?`,
        people: [['a', 1, 1, 'm', { c: 1 }], ['b', 2, 1, 'f', { c: 1 }], ['sis', 1, 2, 'f', { a: 1 }], ['r', 2, 2, 'm', { me: 1, l: 'Ravi' }], ['p', 3, 2, 'f', { l: `1 in ${c}` }], ['k', 2.5, 3, 'u', { l: '?' }]],
        unions: [['a', 'b', ['sis', 'r']], ['r', 'p', ['k']]],
        hint: 'Ravi is known not to be affected. Which of the four genotypes can you rule out?',
        steps: ['Ravi is unaffected, so of the three remaining outcomes, two are carriers: his carrier risk is 2/3.', `His partner’s carrier risk is 1/${c}.`, 'If both are carriers, the chance of an affected child is 1/4.', `2/3 × 1/${c} × 1/4 = ${show(ans)}`], ans };
    } },
  { id: 'hardy-weinberg', name: 'Hardy-Weinberg', skill: 'Population genetics', levels: [50, 60, 70, 80, 100],
    make(r) {
      const ans = [1, r];
      return { text: `Mina has an autosomal recessive condition with a birth incidence of 1 in ${(r * r).toLocaleString('en-GB')}. Her partner is unrelated, unaffected and has no family history. What is the approximate chance that their child is affected?`,
        people: [['m', 1, 1, 'f', { a: 1, me: 1, l: 'Mina' }], ['p', 2, 1, 'm', {}], ['k', 1.5, 2, 'u', { l: '?' }]], unions: [['m', 'p', ['k']]],
        hint: 'Start with q² = incidence. The carrier frequency is about 2q when the condition is rare.',
        steps: [`q² = 1/${(r * r).toLocaleString('en-GB')}, so q = 1/${r}.`, `Carrier frequency is about 2q = ${show(F(2, r))}.`, 'Mina always passes on a variant. A carrier partner passes one on half the time.', `1 × ${show(F(2, r))} × 1/2 = ${show(ans)}`], ans };
    } },
  { id: 'negative-screen', name: 'A clear carrier test', skill: 'Bayes with test sensitivity', levels: [80, 85, 90, 95],
    make(s) {
      const b = bayes([['Prior', [1, 25], [24, 25]], ['Clear test', F(100 - s, 100), [1, 1]]]), ans = mul(b.post, Q);
      return { text: `Ed carries a cystic fibrosis variant. His partner Lucy has no family history, and her population carrier risk is 1 in 25. Her carrier test, which detects ${s}% of variants, is clear. What is the chance that their child is affected?`,
        people: [['e', 1, 1, 'm', { c: 1, l: 'Ed' }], ['l', 2, 1, 'f', { me: 1, l: 'Lucy' }], ['k', 1.5, 2, 'u', { l: '?' }]], unions: [['e', 'l', ['k']]],
        hint: `A clear test happens in every non-carrier, but also in ${100 - s}% of carriers.`, bayes: b, who: ['Carrier', 'Not a carrier'],
        steps: [`Lucy’s carrier risk after the test is ${show(b.post)} (${oneIn(b.post)}).`, `Ed is a carrier, so multiply by 1/4: ${show(b.post)} × 1/4 = ${show(ans)}`], ans };
    } },
  { id: 'x-linked-sons', name: 'Unaffected sons', skill: 'X-linked Bayes', levels: [1, 2, 3, 4],
    make(n) {
      const b = bayes([['Prior', H, H], [`${n} unaffected ${n > 1 ? 'sons' : 'son'}`, pow(H, n), [1, 1]]]), ans = mul(b.post, Q);
      return { text: `Hannah’s mother is an obligate carrier of an X-linked recessive condition. Hannah has ${n} unaffected ${n > 1 ? 'sons' : 'son'}. She is pregnant and the sex is unknown. What is the chance that the baby is an affected boy?`,
        people: [['f', 1, 1, 'm', {}], ['m', 2, 1, 'f', { c: 1 }], ['h', 2, 2, 'f', { me: 1, l: 'Hannah' }], ['p', 3, 2, 'm', {}], ...kidsRow(n, 2.5 - n / 2, 3), ['k', 2.5 + n / 2, 3, 'u', { l: '?' }], ['bro', 1, 2, 'm', { a: 1 }]],
        unions: [['f', 'm', ['bro', 'h']], ['h', 'p', [...Array(n).keys()].map(i => 's' + i).concat('k')]],
        hint: 'Each unaffected son has a 1/2 chance if Hannah is a carrier, and a chance of 1 if she is not.', bayes: b, who: ['Carrier', 'Not a carrier'],
        steps: [`Hannah’s carrier risk is now ${show(b.post)}.`, 'A carrier has an affected boy in 1 of 4 pregnancies: 1/2 for a boy, 1/2 for the variant.', `${show(b.post)} × 1/4 = ${show(ans)}`], ans };
    } },
  { id: 'isolated-boy', name: 'An isolated affected boy', skill: 'New variants and Bayes', levels: [1, 2, 3],
    make(n) {
      const b = bayes([['Prior (Haldane)', [2, 3], [1, 3]], [`${n} unaffected ${n > 1 ? 'brothers' : 'brother'}`, pow(H, n), [1, 1]]]);
      return { text: `Leo has Duchenne muscular dystrophy and is the only affected person in his family. He has ${n} unaffected ${n > 1 ? 'brothers' : 'brother'}. No genetic testing has been done. What is the chance that his mother is a carrier? Ignore germline mosaicism.`,
        people: [['d', 1.5, 1, 'm', {}], ['m', 2.5, 1, 'f', { me: 1, l: '?' }], ['leo', 2 - n / 2, 2, 'm', { a: 1, l: 'Leo' }], ...kidsRow(n, 3 - n / 2, 2)],
        unions: [['d', 'm', ['leo', ...[...Array(n).keys()].map(i => 's' + i)]]],
        hint: 'For an X-linked condition where affected boys do not reproduce, one third of cases are new variants.', bayes: b, who: ['Carrier', 'Not a carrier'],
        steps: ['Two thirds of mothers of an isolated boy are carriers, before other information.', `After ${n} unaffected ${n > 1 ? 'brothers' : 'brother'}, her risk is ${show(b.post)}.`], ans: b.post };
    } },
  { id: 'penetrance', name: 'Reduced penetrance', skill: 'Autosomal dominant Bayes', levels: [60, 70, 80, 90],
    make(p) {
      const pen = F(p, 100), b = bayes([['Prior', H, H], ['Unaffected', comp(pen), [1, 1]]]), ans = mul(b.post, H, pen);
      return { text: `Grace’s father has an autosomal dominant condition with ${p}% lifetime penetrance, evident by adult life. Grace is 50 and unaffected. What is the chance that her son will be affected during his life?`,
        people: [['f', 1, 1, 'm', { a: 1 }], ['m', 2, 1, 'f', {}], ['g', 1.5, 2, 'f', { me: 1, l: 'Grace' }], ['p', 2.5, 2, 'm', {}], ['k', 2, 3, 'm', { l: '?' }]], unions: [['f', 'm', ['g']], ['g', 'p', ['k']]],
        hint: 'Work out Grace’s chance of carrying the variant first. Her son must then inherit it and show it.', bayes: b, who: ['Has the variant', 'Does not'],
        steps: [`Grace’s chance of carrying the variant is ${show(b.post)}.`, `Her son must inherit it (1/2) and be affected (${show(pen)}).`, `${show(b.post)} × 1/2 × ${show(pen)} = ${show(ans)}`], ans };
    } },
  { id: 'age-onset', name: 'Well at this age', skill: 'Age-dependent onset', levels: [30, 40, 50, 60, 75],
    make(p) {
      const pen = F(p, 100), b = bayes([['Prior', H, H], ['Well at this age', comp(pen), [1, 1]]]), ans = mul(b.post, H);
      return { text: `Omar’s mother had an autosomal dominant late-onset condition with full penetrance over a lifetime. Omar is well at an age when ${p}% of carriers have symptoms. What is the chance that his daughter has inherited the variant?`,
        people: [['f', 1, 1, 'm', {}], ['m', 2, 1, 'f', { a: 1, d: 1 }], ['o', 1.5, 2, 'm', { me: 1, l: 'Omar' }], ['p', 2.5, 2, 'f', {}], ['k', 2, 3, 'f', { l: '?' }]], unions: [['f', 'm', ['o']], ['o', 'p', ['k']]],
        hint: `If Omar carries the variant, his chance of still being well is ${100 - p}%.`, bayes: b, who: ['Has the variant', 'Does not'],
        steps: [`Omar’s chance of carrying the variant falls from 1/2 to ${show(b.post)}.`, `His daughter’s chance is half of that: ${show(ans)}`], ans };
    } },
  { id: 'cousins', name: 'First cousins', skill: 'Consanguinity', levels: ['sibling', 'affected'],
    make(k) {
      const aff = k === 'affected', own = aff ? [1, 1] : [2, 3], ans = aff ? mul(own, Q, H) : mul(own, Q, Q);
      return { text: `${aff ? 'Zara has an autosomal recessive condition' : 'Zara’s brother has an autosomal recessive condition, and Zara is unaffected'}. Her partner is her first cousin through her father. What is the chance that their child is affected? Ignore the chance of other variants entering the family.`,
        people: [['g1', 2.5, 1, 'm', {}], ['g2', 3.5, 1, 'f', {}], ['m', 1, 2, 'f', { c: 1 }], ['f', 2, 2, 'm', { c: 1 }], ['u', 4, 2, 'f', {}], ['w', 5, 2, 'm', {}], ...(aff ? [] : [['b', .8, 3, 'm', { a: 1 }]]), ['z', 2, 3, 'f', { me: 1, l: 'Zara', ...(aff ? { a: 1 } : {}) }], ['c', 4, 3, 'm', {}], ['k', 3, 4, 'u', { l: '?' }]],
        unions: [['g1', 'g2', ['f', 'u']], ['m', 'f', aff ? ['z'] : ['b', 'z']], ['u', 'w', ['c']], ['z', 'c', ['k'], 1]],
        hint: 'Zara’s father must be a carrier. Follow the variant to his sister, then to her son.',
        steps: [aff ? 'Zara has two variants, so she always passes one on.' : 'Zara is an unaffected sibling, so her carrier risk is 2/3.', 'Her father is an obligate carrier. His sister’s risk is 1/2, so her son’s risk is 1/4.', aff ? 'A carrier partner passes on the variant half the time.' : 'If both are carriers, the risk to a child is 1/4.', `${aff ? '1 × 1/4 × 1/2' : '2/3 × 1/4 × 1/4'} = ${show(ans)}`], ans };
    } },
  { id: 'residual', name: 'Clear tests in daughters', skill: 'Residual family probability', levels: [[20, 1], [30, 1], [40, 1], [40, 2], [50, 2], [60, 2]],
    make([p, n]) {
      const b = bayes([['Prior', F(p, 100), F(100 - p, 100)], [`${n} ${n > 1 ? 'daughters' : 'daughter'} clear`, pow(H, n), [1, 1]]]);
      return { text: `Ruth died of ovarian cancer and no sample is stored. Her chance of having carried a BRCA variant was ${p}%. ${n > 1 ? 'Two unaffected daughters have' : 'One unaffected daughter has'} had a clear full panel. Assume the test finds every variant. What is the chance now that Ruth carried one?`,
        people: [['h', 1.5, 1, 'm', {}], ['r', 2.5, 1, 'f', { a: 1, d: 1, me: 1, l: 'Ruth' }], ...Array.from({ length: n }, (_, i) => ['s' + i, 2 - n / 2 + i, 2, 'f', { l: 'clear' }]), ['k', 2 + n / 2, 2, 'f', { l: 'untested' }]],
        unions: [['h', 'r', [...[...Array(n).keys()].map(i => 's' + i), 'k']]],
        hint: 'If Ruth carried a variant, each daughter had a 1/2 chance of a clear test.', bayes: b, who: ['Carried a variant', 'Did not'],
        steps: [`Ruth’s chance of having carried a variant is now ${show(b.post)}, or ${pc(b.post)}.`, 'The Test Directory asks for this when more than one unaffected relative could be tested.'], ans: b.post };
    } }
];

// Accepts 1/150, 1 in 150, 0.67% or 0.0067. Returns a number from 0 to 1, or null.
function parseAnswer(t) {
  t = t.trim().toLowerCase().replace(/,/g, '');
  let m;
  if ((m = t.match(/^(\d+(?:\.\d+)?)\s*(?:\/|in)\s*(\d+(?:\.\d+)?)$/))) return +m[2] ? m[1] / m[2] : null;
  if ((m = t.match(/^(\d*\.?\d+)\s*%$/))) return m[1] / 100;
  if ((m = t.match(/^(\d*\.?\d+)$/))) return +m[1] <= 1 ? +m[1] : null;
  return null;
}
const isRight = (v, f) => Math.abs(v - val(f)) <= val(f) * .025;

// Draws a pedigree as SVG.
function pedigree(p) {
  const xs = p.people.map(q => q[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), g = Math.max(...p.people.map(q => q[2]));
  const X = x => 46 + (x - x0) * 78, Y = y => 34 + (y - 1) * 92, w = X(x1) + 46, h = Y(g) + 48, r = 17;
  const at = Object.fromEntries(p.people.map(q => [q[0], q])); let L = '', S = '';
  const line = (a, b, c, d) => { L += `<path d="M${a} ${b}L${c} ${d}"/>`; };
  for (const [a, b, kids, cons] of p.unions) {
    const A = at[a], B = at[b], y = Y(A[2]), xa = X(A[1]), xb = X(B[1]), m = (xa + xb) / 2;
    line(xa, y, xb, y); if (cons) line(xa, y + 5, xb, y + 5);
    const kx = kids.map(k => X(at[k][1])), ky = Y(at[kids[0]][2]), bar = y + 50;
    line(m, y + (cons ? 5 : 0), m, bar); line(Math.min(m, ...kx), bar, Math.max(m, ...kx), bar); kx.forEach(x => line(x, bar, x, ky));
  }
  for (const [, px, gen, sex, o] of p.people) {
    const x = X(px), y = Y(gen), cl = o.a ? 'aff' : 'un';
    S += sex === 'm' ? `<rect class="${cl}" x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}"/>` : sex === 'f' ? `<circle class="${cl}" cx="${x}" cy="${y}" r="${r}"/>` : `<path class="${cl}" d="M${x} ${y - r - 3}l${r + 3} ${r + 3}l${-r - 3} ${r + 3}l${-r - 3} ${-r - 3}z"/>`;
    if (o.c) S += `<circle class="dot" cx="${x}" cy="${y}" r="5"/>`;
    if (o.d) S += `<path class="dead" d="M${x - 25} ${y + 25}L${x + 25} ${y - 25}"/>`;
    if (o.me) S += `<path class="arrow" d="M${x - 46} ${y + 21}L${x - 22} ${y + 9}m-10 -1l10 1l-6 8"/>`;
    if (o.l) S += `<text x="${x}" y="${sex === 'u' && o.l === '?' ? y + 5 : y + r + 17}">${o.l}</text>`;
  }
  return `<svg class="ped" viewBox="0 0 ${w} ${h}" style="max-width:${Math.round(w * 1.25)}px" role="img" aria-label="Family tree for this question"><g class="ln">${L}</g>${S}</svg>`;
}
if (typeof module !== 'undefined') module.exports = { RISK, parseAnswer, isRight, val, show, pedigree };
