// Updates content/dates.js: each chapter's text fingerprint and the date it last changed. Run after editing chapters: node tools/dates.js
const fs = require('fs'), path = require('path'), vm = require('vm'), dir = path.join(__dirname, '../content/');
const files = [...fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8').matchAll(/content\/(\w+)\.js/g)].map(m => m[1]).filter(f => f !== 'dates');
const BOOK = vm.runInNewContext(files.map(f => fs.readFileSync(dir + f + '.js', 'utf8')).join('\n') + '\nBOOK');
// Added source numbers are not a change of content.
const print = b => { const t = JSON.stringify([b.full, b.key, b.look]).replace(/<sup class=.{1,2}src.*?<\/sup>/g, '').replace(/<ol class=.{1,2}refs.{1,2}>(.*?)<\/ol>/g, '<ul>$1</ul>'); let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36); };
module.exports = { print };
if (require.main === module) {
  let old = {}; try { old = vm.runInNewContext(fs.readFileSync(dir + 'dates.js', 'utf8') + '\nDATES'); } catch (e) { /* first run */ }
  const seed = process.argv[2] ? JSON.parse(fs.readFileSync(process.argv[2], 'utf8')) : {}, today = new Date().toISOString().slice(0, 10);
  const out = BOOK.map(b => { const p = print(b), o = old[b.id]; return `'${b.id}': ['${p}', '${o && o[0] === p ? o[1] : seed[b.id] || today}']`; });
  fs.writeFileSync(dir + 'dates.js', `// Made by tools/dates.js. Do not edit by hand. Entry: [text fingerprint, date last changed].\nconst DATES = {\n${out.join(',\n')}\n};\n`); console.log(out.length + ' chapters dated');
}
