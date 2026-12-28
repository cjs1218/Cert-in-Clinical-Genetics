# Clinical genetics revision

A free revision site for UK clinical genetics trainees sitting the RCPath Certificate in Medical Genetics or the ECMGG.

**Status: draft.** It covers every condition named in the 2021 curriculum. The questions and reference were drafted with AI and have not yet been reviewed by a clinician, so they are for learning and not for patient care.

## Run it

Open `index.html` in a browser. There is nothing to install or build.

## Files

| File | What it holds |
|---|---|
| `content/areas.js` | The 12 areas, and helpers for the content files |
| `content/cancer.js` | Cancer topics, questions, cases, oral stations and references |
| `content/*.js` | One file for each other area, in the same format |
| `content/reference.js` | The A to Z reference. Original text: do not copy from textbooks |
| `content/euro.js` | European syllabus (ECMGG): 24 groups, the extra reference entries, and questions on them. One line per entry, format at the top of the file |
| `content/deep.js`, `content/deep2.js` | In-depth chapters that replace the shorter ones; the format is explained at the top of `deep.js`. Add new chapters to the last file |
| `content/glossary.js` | Glossary. Terms get a dotted line in chapters, topics and papers |
| `content/names.js` | Medical names for entries whose id comes from an older, plainer name |
| `content/links.js` | Other names for conditions, used to turn names in the differential diagnosis into links |
| `content/consensus.js` | UK consensus statements, shown on their own page and in linked chapters |
| `content/papers.js` | Key papers, with links to the chapters and topics that show them |
| `content/chapters.js` | Full chapters for reference entries. Section letters are explained at the top of the file |
| `content/maps.js` | Overview mind maps. Each reference entry also gets its own map, made from its short summary in `reference.js` or `euro.js` |
| `content/search.js` | Other names the reference search understands |
| `content/dates.js` | Date each chapter last changed. Made by `node tools/dates.js`; run it after editing a chapter |
| `content/genotes.js` | Links from reference entries to GeNotes pages |
| `content/saq2.js` | Second short answer paper, and `PAPERS`: the 18 questions in each timed paper |
| `content/sba2.js` | More single best answer questions, and `FIGS`: the family trees, array plots, stains and charts they use. Format at the top of the file |
| `content/sba3.js`, `content/sba4.js` | More questions and figures in the same format |
| `content/oral2.js` | More oral stations, and `CIRCUITS`: mock exams of six stations |
| `js/figs.js` | Draws those figures |
| `content/curriculum.js` | Curriculum checklist. The tests check that every item is covered |
| `content/pics.js` | Teaching pictures: title, caption, the pages that show each one, and how it is drawn |
| `js/pics.js` | Drawing tools for the pictures, and the inheritance picture shown under Genetic advice |
| `js/risk.js` | Pedigree risk questions, with new numbers each time |
| `js/app.js` | Pages, timers and progress |
| `tests/risk.test.js` | Checks risk answers by simulation, and the format of the content |

## Problem reports

Every page has a Report a problem button. Reports are kept in the reader’s browser, and the reader sends them by copying, email, the phone’s share menu or a GitHub issue. Nothing is sent by itself. To fill in the address on the email, set `REPORT_EMAIL` in `js/app.js` (it will be public).

## House style

The readers are doctors. Use the medical term in chapters, questions and answers (trachea, metastasis, hypotonia, intellectual disability), and explain harder terms in `content/glossary.js`. Plain words belong in the glossary, in what a patient says, and in examples of what to say to a patient.

## Sources beside figures

In `content/deep.js` and `deep2.js`, write `[@Yang 2020]` after a figure. It becomes a small numbered link to the reference in `## R` whose label starts with those words. A paper named in the text ("Yang 2020") gets its number automatically. `[@?]` shows "source?" and means that nobody has traced the figure yet.

When every figure in a chapter has a source or an open `[@?]`, add `## F` with the date. The tests then fail if a figure in that chapter has neither. UKCGG figures come first, with the study that UKCGG cites; put other studies after them. Only write a source that you have read and that gives that figure.

## Add or correct a question

Edit the file for that area in `content/`. Each single best answer question looks like this:

```js
{ id: 'brca-6', t: 'brca', q: 'The question', o: [
  ['The correct answer', 'Why it is right'],
  ['A wrong answer', 'Why it is wrong'],
  // five options in total
], r: ['brca1'] }
```

- Put the correct answer **first**. The site shuffles the options.
- Give a reason for every option.
- `r` lists sources from the top of the file. Every question needs at least one.
- Write questions from scratch. Do not copy past papers, sample papers or textbooks.
- Where cancer guidelines differ, follow UKCGG over NICE.
- Never use real patients or families.
- Keep each `id` the same once it is live, because trainees' progress is stored against it.

Then run `node tests/risk.test.js`.

## Mark a topic as reviewed

When a clinician has checked every question in a topic, set `reviewed` (add it if it is not there):

```js
reviewed: { by: 'Dr Name', on: '27 December 2026' }
```

Update `checked` to the date whenever the topic is checked against its sources.

## Privacy

Progress is saved only in the trainee's own browser. The site has no logins and collects no personal data.
