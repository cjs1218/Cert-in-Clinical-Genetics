// The 12 areas of the site. "live" areas have content; the others show what is planned.
// Conditions follow section 3.4 of the Clinical Genetics curriculum (2021, updated January 2026).
const AREAS = [
  { id: 'general', name: 'General', sex: 'm', planned: ['Developmental delay, autism, hearing and visual loss', 'Copy number variants and translocations', 'Cystic fibrosis, haemochromatosis, HHT', 'Haemoglobinopathies and haemophilia', 'Polycystic kidney disease, retinitis pigmentosa, Stickler syndrome'] },
  { id: 'lab', name: 'Lab & variants', sex: 'f', planned: ['Choosing a test: array, panel, exome, genome, methylation', 'Variant classification with the ACGS and ACMG frameworks', 'Reading a genomic report', 'Mosaicism and its detection'] },
  { id: 'cancer', name: 'Cancer', sex: 'f', live: true },
  { id: 'cardiac', name: 'Cardiac', sex: 'm', planned: ['Marfan and Loeys-Dietz syndromes, familial aortopathy', 'Ehlers-Danlos syndromes', 'Cardiomyopathies, including LMNA', 'Long QT, Brugada and CPVT', 'Sudden cardiac death in a family'] },
  { id: 'risk', name: 'Risk sums', sex: 'm', live: true },
  { id: 'neuro', name: 'Neuro', sex: 'f', planned: ['Huntington disease and predictive testing', 'Myotonic dystrophy, SMA, Duchenne and Becker', 'Hypotonia, epilepsy and brain malformations', 'Ataxias, spastic paraplegias, neuropathies, dementias', 'Prader-Willi, Angelman and Rett syndromes'] },
  { id: 'prenatal', name: 'Prenatal', sex: 'f', planned: ['Abnormal scans and raised nuchal translucency', 'NIPT, NIPD and invasive testing', 'Preimplantation genetic testing', 'Teratogens, fetal loss and infertility'] },
  { id: 'dysmorph', name: 'Dysmorphology', sex: 'm', planned: ['Imprinting disorders and overgrowth', 'Noonan, Williams, Kabuki, KBG and Cornelia de Lange syndromes', 'NF1 and tuberous sclerosis', 'Skeletal dysplasia, craniosynostosis and clefting', 'Fragile X syndrome'] },
  { id: 'mito', name: 'Mitochondrial', sex: 'f', planned: ['MELAS, MERRF, NARP and Leigh syndrome', 'LHON, CPEO, Kearns-Sayre and Pearson syndromes', 'Heteroplasmy and maternal inheritance'] },
  { id: 'metabolic', name: 'Metabolic', sex: 'm', planned: ['Lysosomal storage disorders', 'Organic acidaemias and fatty acid oxidation defects', 'Glycogen storage and peroxisomal disorders'] },
  { id: 'ethics', name: 'Ethics & law', sex: 'f', planned: ['Consent and confidentiality in families', 'Testing children', 'Insurance and predictive testing', 'Storing and using genetic material'] },
  { id: 'counsel', name: 'Counselling', sex: 'm', planned: ['Explaining risk clearly', 'Breaking bad news', 'Non-directive reproductive counselling', 'Communicating with at-risk relatives'] }
];
AREAS.forEach(a => { a.live = true; });

// Each content file after cancer.js calls this once. gr() links to a GeneReviews search when the exact chapter is not listed.
const gr = (name, term) => [`GeneReviews: ${name}`, 'https://www.ncbi.nlm.nih.gov/books/NBK1116/?term=' + encodeURIComponent(term || name)];
const nbk = (name, n) => [`GeneReviews: ${name}`, `https://www.ncbi.nlm.nih.gov/books/NBK${n}/`];
function addContent(area, c) {
  Object.assign(REFS, c.refs);
  c.topics.forEach(t => TOPICS.push({ area, checked: '2026-12-27', reviewed: null, ...t }));
  SBA.push(...c.sba); SAQ.push(...(c.saq || [])); CASES.push(...(c.cases || [])); ORAL.push(...(c.oral || []));
}
