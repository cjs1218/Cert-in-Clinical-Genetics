// Draws the figures used in questions. Specs are in FIGS (content/sba2.js). Colours come from css/site.css.
function figure(key) {
  const f = FIGS[key]; if (!f) return '';
  if (f.kind === 'ped') return pedigree(f).replace('Family tree for this question', f.alt);
  const open = (w, h) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${f.alt}">`;
  // Fixed random numbers, so a figure always looks the same.
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, jit = n => (rnd() + rnd() + rnd() - 1.5) * n;
  if (f.kind === 'snp') {
    const W = 340, X = p => 46 + p * 284, [a, b, k] = f.seg, dots = [];
    const lr = { del: -.55, dup: .36, roh: 0, mos: .14 }, bands = { del: [0, 1], dup: [0, 1 / 3, 2 / 3, 1], roh: [0, 1], mos: [0, .43, .57, 1] }, base = [0, .5, .5, 1];
    for (let i = 0; i < 230; i++) {
      const p = i / 229, inside = p >= a && p <= b, l = (inside ? lr[k] : 0) + jit(.17), bs = inside ? bands[k] : base, v = Math.min(1, Math.max(0, bs[Math.floor(rnd() * bs.length)] + jit(.035)));
      dots.push(`<circle class="d1" cx="${X(p).toFixed(1)}" cy="${(62 - l * 44).toFixed(1)}" r="1.900"/><circle class="d2" cx="${X(p).toFixed(1)}" cy="${(218 - v * 78).toFixed(1)}" r="1.900"/>`);
    }
    const tick = (y, t) => `<path class="gr" d="M46 ${y}H330"/><text x="40" y="${y + 4}" text-anchor="end">${t}</text>`;
    return `${open(W, 250)}<text class="h" x="4" y="14">Copy number (log ratio)</text>${tick(40, '+0.5')}${tick(62, '0')}${tick(84, '−0.5')}<text class="h" x="4" y="126">Allele share (B allele)</text>${tick(140, '1')}${tick(179, '½')}${tick(218, '0')}${dots.join('')}<text x="188" y="243" text-anchor="middle">Position along the chromosome</text></svg>`;
  }
  if (f.kind === 'ihc') {
    const cell = (x, y, on, big) => `<ellipse class="${on ? 'on' : 'off'}" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${big ? 6.5 : 4}" ry="${big ? 5.2 : 2.6}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
    return `${open(340, 322)}${['MLH1', 'PMS2', 'MSH2', 'MSH6'].map((g, i) => {
      const ox = 4 + (i % 2) * 170, oy = 22 + (i > 1) * 150, lost = f.lost.includes(g); let c = '';
      for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) c += cell(ox + 14 + q * 18 + jit(5), oy + 13 + r * 19 + jit(4), !lost, 1);
      for (let n = 0; n < 12; n++) c += cell(ox + 128 + rnd() * 26, oy + 9 + n * 8 + jit(3), 1, 0);
      return `<text class="h" x="${ox}" y="${oy - 6}">${g}</text><rect class="bg" x="${ox}" y="${oy}" width="162" height="106" rx="6"/>${c}`;
    }).join('')}<text x="4" y="296">Large cells: tumour. Small cells at the right: normal.</text><text x="4" y="315">Brown: protein present. Blue: protein lost.</text></svg>`;
  }
  if (f.kind === 'peaks') {
    const X = v => 24 + v / f.max * 300, path = f.peaks.map(([v, h]) => [[-3, .1], [-2, .22], [-1, .42], [0, 1]].map(([d, k]) => { const x = X(v + d * f.max / 60), y = 140 - h * k * 108; return `<path class="pk" d="M${x - 2.6} 140L${x} ${y}L${x + 2.6} 140z"/>`; }).join('') + `<text class="h" x="${X(v)}" y="${140 - h * 108 - 7}" text-anchor="middle">${v}</text>`).join('');
    return `${open(340, 190)}<path class="ax" d="M24 140H328"/>${(f.max > 60 ? [0, 30, 60, 90, 120] : [0, 10, 20, 30, 40, 50, 60]).filter(v => v <= f.max).map(v => `<path class="ax" d="M${X(v)} 140v5"/><text x="${X(v)}" y="160" text-anchor="middle">${v}</text>`).join('')}${path}<text x="176" y="182" text-anchor="middle">${f.axis}</text></svg>`;
  }
  if (f.kind === 'bars') {
    const n = f.groups.length, m = f.sets.length, H = 130, gw = 296 / n, bw = Math.min(46, gw * .74 / m), Y = v => 30 + H - v / f.max * H, st = f.max <= 3 ? [0, 1, 2, 3].filter(v => v <= f.max) : [0, f.max / 2, f.max];
    return `${open(340, m > 1 ? 218 : 196)}<text class="h" x="4" y="14">${m > 1 ? '' : f.sets[0][0] + ', '}${f.unit}</text>${st.map(v => `<path class="gr" d="M34 ${Y(v)}H334"/><text x="28" y="${Y(v) + 4}" text-anchor="end">${v}</text>`).join('')}${f.groups.map((g, i) => { const cx = 36 + gw * (i + .5); return f.sets.map(([, l], k) => { const x = cx - bw * m / 2 + k * bw; return `<rect class="s${k}" x="${x + 1}" y="${Y(l[i])}" width="${bw - 2}" height="${Math.max(0, Y(0) - Y(l[i]))}"/>${n < 6 ? `<text class="h" x="${x + bw / 2}" y="${Y(l[i]) - 5}" text-anchor="middle">${l[i]}</text>` : ''}`; }).join('') + `<text x="${cx}" y="178" text-anchor="middle">${g}</text>`; }).join('')}${m > 1 ? f.sets.map(([t], k) => `<rect class="s${k}" x="${90 + k * 100}" y="196" width="13" height="13"/><text x="${109 + k * 100}" y="207">${t}</text>`).join('') : ''}</svg>`;
  }
  return '';
}
