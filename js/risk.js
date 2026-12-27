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

// Bayes table: rows are [label, value under each hypothesis...]; the first row is the prior.
// The answer uses the first column, or the first `k` columns added together.
function bayes(rows, k = 1) {
  const j = rows[0].slice(1).map((_, i) => mul(...rows.map(r => r[i + 1]))), sum = j.reduce(add);
  return { rows, j, posts: j.map(x => div(x, sum)), post: div(j.slice(0, k).reduce(add), sum) };
}
// Fractions with long numbers are shown as percentages.
const neat = f => f[1] > 9999 ? pc(f) : show(f);
const times = (n, w, ws) => `${n} ${n > 1 ? ws : w}`;
const ids = n => [...Array(n).keys()].map(i => 's' + i);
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
    } },
  { id: 'recessive-kids', name: 'Healthy children', skill: 'Autosomal recessive Bayes', levels: [1, 2, 3, 4],
    make(n) {
      const b = bayes([['Prior', [2, 3], [1, 3]], [times(n, 'healthy child', 'healthy children'), pow([3, 4], n), [1, 1]]]), ans = mul(b.post, Q);
      return { text: `Nadia’s brother has an autosomal recessive condition that is obvious from birth. His variants were never found, so Nadia cannot be tested. Her partner Tom is a known carrier. They have ${times(n, 'healthy child', 'healthy children')}. What is the chance that their next child is affected?`,
        people: [['f', 1, 1, 'm', { c: 1 }], ['m', 2, 1, 'f', { c: 1 }], ['bro', 1, 2, 'm', { a: 1 }], ['na', 2, 2, 'f', { me: 1, l: 'Nadia' }], ['t', 3, 2, 'm', { c: 1, l: 'Tom' }], ...kidsRow(n, 2.5 - n / 2, 3), ['k', 2.5 + n / 2, 3, 'u', { l: '?' }]],
        unions: [['f', 'm', ['bro', 'na']], ['na', 't', [...ids(n), 'k']]],
        hint: 'If Nadia is a carrier, each child had a 3/4 chance of being healthy. If she is not, every child is healthy.', bayes: b, who: ['Nadia is a carrier', 'Not a carrier'],
        steps: [`Nadia’s carrier risk falls from 2/3 to ${show(b.post)}.`, 'Tom is a carrier, so the risk to a child is 1/4 if Nadia is too.', `${show(b.post)} × 1/4 = ${show(ans)}`], ans };
    } },
  { id: 'both-siblings', name: 'Both partners have an affected sibling', skill: 'Autosomal recessive Bayes', levels: [1, 2, 3],
    make(n) {
      const b = bayes([['Prior', [4, 9], [5, 9]], [times(n, 'healthy child', 'healthy children'), pow([3, 4], n), [1, 1]]]), ans = mul(b.post, Q);
      return { text: `Isla and Jay each have a sister with the same autosomal recessive condition. Both are well and neither can be tested. They have ${times(n, 'healthy child', 'healthy children')}. What is the chance that their next child is affected?`,
        people: [['a', 0, 1, 'm', { c: 1 }], ['b', 1, 1, 'f', { c: 1 }], ['c', 3, 1, 'm', { c: 1 }], ['d', 4, 1, 'f', { c: 1 }], ['is', 0, 2, 'f', { a: 1 }], ['i', 1, 2, 'f', { me: 1, l: 'Isla' }], ['j', 3, 2, 'm', { l: 'Jay' }], ['js', 4, 2, 'f', { a: 1 }], ...kidsRow(n, 2 - n / 2, 3), ['k', 2 + n / 2, 3, 'u', { l: '?' }]],
        unions: [['a', 'b', ['is', 'i']], ['c', 'd', ['j', 'js']], ['i', 'j', [...ids(n), 'k']]],
        hint: 'The prior is the chance that both are carriers: 2/3 × 2/3. The children only tell you about the couple together.', bayes: b, who: ['Both are carriers', 'Not both'],
        steps: [`The chance that both are carriers falls from 4/9 to ${show(b.post)}.`, `${show(b.post)} × 1/4 = ${show(ans)}`], ans };
    } },
  { id: 'sib-clear-test', name: 'A clear test with a family history', skill: 'Bayes with test sensitivity', levels: [80, 85, 90, 95],
    make(s) {
      const b = bayes([['Prior', [2, 3], [1, 3]], ['Clear test', F(100 - s, 100), [1, 1]]]), ans = mul(b.post, [1, 25], Q);
      return { text: `Amy’s sister died of cystic fibrosis and her variants are unknown. Amy’s carrier test detects ${s}% of variants and is clear. Her partner has no family history and has not been tested. His population carrier risk is 1 in 25. What is the chance that their child is affected?`,
        people: [['f', 1, 1, 'm', { c: 1 }], ['m', 2, 1, 'f', { c: 1 }], ['sis', 1, 2, 'f', { a: 1, d: 1 }], ['a', 2, 2, 'f', { me: 1, l: 'Amy' }], ['p', 3, 2, 'm', { l: '1 in 25' }], ['k', 2.5, 3, 'u', { l: '?' }]],
        unions: [['f', 'm', ['sis', 'a']], ['a', 'p', ['k']]],
        hint: 'Start from Amy’s own prior of 2/3, not the population risk.', bayes: b, who: ['Carrier', 'Not a carrier'],
        steps: [`Amy’s carrier risk after the test is ${show(b.post)}.`, `Multiply by her partner’s risk and by 1/4: ${show(b.post)} × 1/25 × 1/4 = ${show(ans)}`, 'The same clear test leaves a much higher risk than in someone with no family history.'], ans };
    } },
  { id: 'sma-two-copies', name: 'Two copies of SMN1', skill: 'Bayes with a hidden carrier', levels: [4, 5, 8, 10],
    make(s) {
      const b = bayes([['Prior', [1, 50], [49, 50]], ['Two copies found', F(s, 100), [1, 1]]]), ans = mul(b.post, Q);
      return { text: `Dev is a known carrier of spinal muscular atrophy. His partner Kay has no family history and a population carrier risk of 1 in 50. She has two copies of SMN1. Assume that ${s}% of carriers also show two copies, and that all non-carriers show two. What is the chance that their child is affected?`,
        people: [['d', 1, 1, 'm', { c: 1, l: 'Dev' }], ['y', 2, 1, 'f', { me: 1, l: 'Kay' }], ['k', 1.5, 2, 'u', { l: '?' }]], unions: [['d', 'y', ['k']]],
        hint: 'Some carriers have both copies on one chromosome and none on the other, so the count looks normal.', bayes: b, who: ['Carrier', 'Not a carrier'],
        steps: [`Kay’s remaining carrier risk is ${oneIn(b.post)}.`, `Dev is a carrier, so multiply by 1/4: ${oneIn(ans)}.`, 'In real life, non-carriers may have three copies too. The laboratory uses figures for the person’s ancestry.'], ans };
    } },
  { id: 'xl-ck', name: 'Sons and a carrier blood test', skill: 'X-linked Bayes, two clues', levels: [0, 1, 2, 3],
    make(n) {
      const rows = [['Prior', H, H], ['Normal CK', [1, 3], [1, 1]]]; if (n) rows.push([times(n, 'unaffected son', 'unaffected sons'), pow(H, n), [1, 1]]);
      const b = bayes(rows);
      return { text: `Bea’s mother is an obligate carrier of Duchenne muscular dystrophy, but the family variant was never found. Bea’s creatine kinase is normal${n ? `, and she has ${times(n, 'unaffected son', 'unaffected sons')}` : ', and she has no children'}. Assume CK is raised in two thirds of carriers and in no one else. What is the chance that Bea is a carrier?`,
        people: [['f', 1, 1, 'm', {}], ['m', 2, 1, 'f', { c: 1 }], ['bro', 1, 2, 'm', { a: 1 }], ['h', 2, 2, 'f', { me: 1, l: 'Bea' }], ...(n ? [['p', 3, 2, 'm', {}], ...kidsRow(n, 2.5 - (n - 1) / 2, 3)] : [])],
        unions: [['f', 'm', ['bro', 'h']], ...(n ? [['h', 'p', ids(n)]] : [])],
        hint: 'Use one row for each clue. Independent clues are simply multiplied.', bayes: b, who: ['Carrier', 'Not a carrier'],
        steps: [`A carrier has a 1/3 chance of a normal CK${n ? ', and a 1/2 chance for each unaffected son' : ''}.`, `Bea’s carrier risk is ${show(b.post)}.`], ans: b.post };
    } },
  { id: 'aunt', name: 'The aunt of an isolated boy', skill: 'New variants and Bayes', levels: [1, 2, 3],
    make(n) {
      const rows = [['Prior (Haldane)', [1, 3], [2, 3]]]; if (n) rows.push([times(n, 'unaffected uncle', 'unaffected uncles'), pow(H, n), [1, 1]]);
      const b = bayes(rows), ans = mul(b.post, H);
      return { text: `Leo has Duchenne muscular dystrophy and is the only affected person in the family. His mother has a sister, Fran${n ? `, and ${times(n, 'unaffected brother', 'unaffected brothers')}` : ''}. No genetic testing is possible. What is the chance that Fran is a carrier? Ignore germline mosaicism.`,
        people: [['gf', 1.5 + n / 2, 1, 'm', {}], ['gm', 2.5 + n / 2, 1, 'f', {}], ['d', 0, 2, 'm', {}], ['m', 1, 2, 'f', {}], ...kidsRow(n, 2, 2), ['fr', 2 + n + (n ? 0 : 1), 2, 'f', { me: 1, l: 'Fran' }], ['leo', .5, 3, 'm', { a: 1, l: 'Leo' }]],
        unions: [['gf', 'gm', ['m', ...ids(n), 'fr']], ['d', 'm', ['leo']]],
        hint: 'Leo’s variant is equally likely to have started in Leo, in his mother, or further back. So his grandmother’s prior is 1/3.', bayes: b, who: ['Grandmother is a carrier', 'Not a carrier'],
        steps: [`Leo’s grandmother has a ${show(b.post)} chance of being a carrier.`, `Fran would inherit it half the time: ${show(b.post)} × 1/2 = ${show(ans)}`], ans };
    } },
  { id: 'penetrance-kids', name: 'Unaffected with unaffected children', skill: 'Autosomal dominant Bayes', levels: [[60, 1], [60, 2], [80, 1], [80, 2], [80, 3], [90, 2]],
    make([p, n]) {
      const pen = F(p, 100), kid = comp(mul(H, pen)), b = bayes([['Prior', H, H], ['Unaffected herself', comp(pen), [1, 1]], [times(n, 'unaffected child', 'unaffected children'), pow(kid, n), [1, 1]]]);
      return { text: `Ivy’s mother has an autosomal dominant condition with ${p}% penetrance, evident by age 20. Ivy is 60 and unaffected. She has ${times(n, 'unaffected adult child', 'unaffected adult children')}. What is the chance that Ivy carries the variant?`,
        people: [['f', 1, 1, 'm', {}], ['m', 2, 1, 'f', { a: 1 }], ['i', 1.5, 2, 'f', { me: 1, l: 'Ivy' }], ['p', 2.5, 2, 'm', {}], ...kidsRow(n, 2 - (n - 1) / 2, 3)], unions: [['f', 'm', ['i']], ['i', 'p', ids(n)]],
        hint: `If Ivy carries it, each child is affected with chance 1/2 × ${show(pen)}. Take that from 1 for an unaffected child.`, bayes: b, who: ['Has the variant', 'Does not'],
        steps: [`If Ivy carries it, each child is unaffected with chance 1 − 1/2 × ${show(pen)} = ${show(kid)}.`, `Ivy’s chance of carrying the variant is ${show(b.post)}.`], ans: b.post };
    } },
  { id: 'two-generations', name: 'Parent and child both well', skill: 'Age-dependent onset, three columns', levels: [[50, 10], [60, 10], [70, 20], [80, 20], [80, 40]],
    make([p, q]) {
      const x = comp(F(p, 100)), y = comp(F(q, 100)), b = bayes([['Prior', Q, Q, H], ['Mother is well', x, x, [1, 1]], ['Sam is well', y, [1, 1], [1, 1]]]);
      return { text: `Sam’s grandfather had an autosomal dominant late-onset condition with full penetrance over a lifetime. Sam’s mother is well at an age when ${p}% of carriers have symptoms. Sam is well at an age when ${q}% of carriers have symptoms. What is the chance that Sam has the variant?`,
        people: [['gf', 1, 1, 'm', { a: 1, d: 1 }], ['gm', 2, 1, 'f', {}], ['m', 1.5, 2, 'f', {}], ['d', 2.5, 2, 'm', {}], ['s', 2, 3, 'm', { me: 1, l: 'Sam' }]], unions: [['gf', 'gm', ['m']], ['m', 'd', ['s']]],
        hint: 'There are three possibilities: both have it, only his mother has it, or neither has it. Give each a column.', bayes: b, who: ['Mother and Sam', 'Mother only', 'Neither'],
        steps: ['Before any clues: both 1/4, mother only 1/4, neither 1/2.', `Only the first column answers the question: ${show(b.post)}, or ${pc(b.post)}. It started at 25%.`], ans: b.post };
    } },
  { id: 'marker', name: 'A linked marker', skill: 'Bayes with recombination', levels: [[2, 0], [5, 0], [5, 1], [10, 1], [10, 2]],
    make([t, n]) {
      const rows = [['Prior', H, H], ['Inherited marker B', F(100 - t, 100), F(t, 100)]]; if (n) rows.push([times(n, 'unaffected son', 'unaffected sons'), pow(H, n), [1, 1]]);
      const b = bayes(rows);
      return { text: `Meg’s mother is an obligate carrier of an X-linked recessive condition. In her mother, the variant sits on the X with marker B, and recombination between them is ${t}%. Meg inherited marker B from her mother.${n ? ` Meg has ${times(n, 'unaffected son', 'unaffected sons')}, whose markers are not known.` : ''} What is the chance that Meg is a carrier?`,
        people: [['f', 1, 1, 'm', {}], ['m', 2, 1, 'f', { c: 1 }], ['bro', 1, 2, 'm', { a: 1 }], ['h', 2, 2, 'f', { me: 1, l: 'Meg' }], ...(n ? [['p', 3, 2, 'm', {}], ...kidsRow(n, 2.5 - (n - 1) / 2, 3)] : [])],
        unions: [['f', 'm', ['bro', 'h']], ...(n ? [['h', 'p', ids(n)]] : [])],
        hint: `A daughter with the variant has marker B unless recombination happened. A daughter without it has marker B only if recombination happened (${t}%).`, bayes: b, who: ['Carrier', 'Not a carrier'],
        steps: [`Marker B is seen in ${100 - t}% of carrier daughters and ${t}% of the others.`, `Meg’s carrier risk is ${show(b.post)}, or ${pc(b.post)}.`], ans: b.post };
    } },
  { id: 'clear-panel', name: 'A clear cancer gene test', skill: 'Bayes with test sensitivity', levels: [10, 20, 30, 40, 50],
    make(p) {
      const b = bayes([['Prior', F(p, 100), F(100 - p, 100)], ['Clear test', [1, 10], [1, 1]]]);
      return { text: `Joan has breast and ovarian cancer. Before testing, her chance of having a BRCA variant was ${p}%. Her test is clear. Assume the test finds 90% of variants. What is the chance that she still has one?`,
        people: [['f', 1, 1, 'm', {}], ['m', 2, 1, 'f', { a: 1, d: 1 }], ['j', 1.5, 2, 'f', { a: 1, me: 1, l: 'Joan' }]], unions: [['f', 'm', ['j']]],
        hint: 'A clear test happens in all people without a variant and in 10% of those with one.', bayes: b, who: ['Has a variant', 'Does not'],
        steps: [`Her remaining chance is ${show(b.post)}, or ${pc(b.post)}.`, 'The stronger the family history before the test, the more risk is left after a clear result.'], ans: b.post };
    } },
  { id: 'nipt', name: 'A high-chance NIPT result', skill: 'Bayes for screening tests', levels: [['Down syndrome', 100], ['Down syndrome', 400], ['Down syndrome', 1000], ['Patau syndrome', 2000], ['Patau syndrome', 5000]],
    make([d, r]) {
      const b = bayes([['Prior', [1, r], [r - 1, r]], ['High-chance NIPT', [99, 100], [1, 1000]]]);
      return { text: `Before NIPT, the chance of ${d} in Rosa’s pregnancy is 1 in ${r.toLocaleString('en-GB')}. The NIPT result is high chance. Assume the test is positive in 99% of affected pregnancies and in 1 in 1,000 unaffected ones. What is the chance that the baby is affected?`,
        hint: 'This is the positive predictive value. Compare the true positives with the false positives.', bayes: b, who: ['Affected', 'Not affected'],
        steps: [`The chance that the baby is affected is ${pc(b.post)}.`, 'The rarer the condition, the lower the predictive value of the same test. That is why a diagnostic test is offered.'], ans: b.post };
    } },
  { id: 'variant-class', name: 'Classifying a variant', skill: 'Bayes with odds', levels: [['Strong', 'Moderate'], ['Strong', 'Supporting'], ['Strong', 'Moderate', 'Moderate'], ['Moderate', 'Moderate'], ['Moderate', 'Moderate', 'Moderate']],
    make(ev) {
      const O = { Supporting: [208, 100], Moderate: [433, 100], Strong: [187, 10] }, b = bayes([['Prior', [1, 10], [9, 10]], ...ev.map(e => [`${e} evidence`, O[e], [1, 1]])]), v = val(b.post);
      return { text: `A rare variant starts with a 10% chance of being pathogenic. It has this independent evidence of pathogenicity: ${ev.join(', ').toLowerCase()}. The odds are 2.08 to 1 for supporting, 4.33 to 1 for moderate and 18.7 to 1 for strong. What is the chance that it is pathogenic?`,
        hint: 'Here each clue is given as odds: how many times more often it is seen with pathogenic variants than with benign ones.', bayes: b, who: ['Pathogenic', 'Benign'],
        steps: [`The chance of being pathogenic is ${pc(b.post)}.`, 'In this model, likely pathogenic needs at least 90%, and pathogenic needs more than 99%.', v >= .9 ? 'This variant reaches likely pathogenic.' : 'This variant stays of uncertain significance.'], ans: b.post };
    } },
  { id: 'twins', name: 'Are the twins identical?', skill: 'Bayes with matching clues', levels: [0, 1, 2, 3, 4],
    make(n) {
      const rows = [['Prior', [1, 3], [2, 3]], ['Same sex', [1, 1], H]]; if (n) rows.push([times(n, 'matching marker', 'matching markers'), [1, 1], pow(H, n)]);
      const b = bayes(rows);
      return { text: `Two sisters are twins. ${n ? `They match at ${times(n, 'DNA marker', 'DNA markers')}, and non-identical twins of these parents would match at ${n > 1 ? 'each marker' : 'it'} half the time.` : 'No other tests have been done.'} Assume one third of all twin pairs are identical. What is the chance that these twins are identical?`,
        hint: 'Identical twins always match. Non-identical twins are the same sex only half the time.', bayes: b, who: ['Identical', 'Not identical'],
        steps: [`The chance that they are identical is ${show(b.post)}, or ${pc(b.post)}.`, 'This matters when one twin has a genetic condition and the other is being advised.'], ans: b.post };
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
  if (!p.people) return '';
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
if (typeof module !== 'undefined') module.exports = { RISK, bayes, parseAnswer, isRight, val, show, pedigree };
