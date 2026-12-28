// Turns condition names in "Differential diagnosis" into links to that condition's page.
// Full names, and names without "syndrome" or "disease", are matched automatically.
// Add other names below as "entry-id: name; name". Use "-" as the id for phrases that must NOT become links.
const LINK_NAMES = `
-: oculopharyngeal muscular dystrophy; congenital muscular dystrophy; Emery-Dreifuss muscular dystrophy; X-linked infantile SMA; acquired TP53; HIV or autoimmune lipodystrophy; Other Fanconi causes; Fanconi causes; phaeochromocytoma; retinopathy of prematurity; isolated 22; ABO disease; epidermolysis bullosa acquisita; Sporadic LAM; type III disease; non-dystrophic myotonia; Autism of other cause; autism of other cause; dopa-responsive; Baller-Gerold and Fanconi
brca1: BRCA1
brca2: BRCA2
palb2: PALB2
atm-and-chek2: ATM; CHEK2
rad51c-rad51d-and-brip1: RAD51C; RAD51D; BRIP1
lynch-syndrome: Lynch
constitutional-mismatch-repair-deficiency: CMMRD; constitutional MMR deficiency
familial-adenomatous-polyposis: FAP; APC; attenuated FAP; attenuated familial adenomatous polyposis
mutyh-associated-polyposis: MUTYH polyposis; MUTYH
base-excision-repair-disorders-nthl1-mutyh: NTHL1; NTHL1 disease
juvenile-polyposis: SMAD4; BMPR1A
peutz-jeghers-syndrome: STK11
li-fraumeni-syndrome: TP53
pten-hamartoma-tumour-syndrome: PTEN; PTEN disease; PTEN hamartoma syndrome
hereditary-diffuse-gastric-cancer: CDH1
melanoma-pancreatic-cancer-syndrome: CDKN2A; CDKN2A disease
bap1-tumour-predisposition: BAP1
dicer1-syndrome: DICER1
multiple-endocrine-neoplasia-type-1: MEN1
multiple-endocrine-neoplasia-type-2: MEN2; MEN2A; MEN2B
familial-primary-hyperparathyroidism: CDC73 disease; familial isolated hyperparathyroidism; hyperparathyroidism-jaw tumour syndrome; hyperparathyroidism
familial-pituitary-tumours: AIP disease
von-hippel-lindau-syndrome: VHL
hereditary-paraganglioma-sdhx: SDHx disease; SDHx
hlrcc-fh-tumour-syndrome: HLRCC; FH disease; hereditary leiomyomatosis
birt-hogg-dube-syndrome: Birt-Hogg-Dubé syndrome; Birt-Hogg-Dubé
nf2-related-schwannomatosis: NF2
wt1-disorders-and-wilms-tumour: WT1 disease; Wilms tumour; hereditary Wilms tumour
neurofibromatosis-type-1: NF1; mosaic NF1
tuberous-sclerosis: tuberous sclerosis complex
noonan-syndrome: Noonan with multiple lentigines; RASopathies; RASopathy; Noonan syndrome with multiple lentigines
sotos-syndrome: NSD1
22q11-2-deletion-syndrome: 22q11.2 deletion; 22q11.2 deletion syndrome; 22q11.2
22q11-2-duplication: 22q11.2 duplication
16p11-2-deletion-and-duplication: 16p11.2 deletion; 16p11.2
15q13-3-and-other-15q-microdeletions: 15q13.3
down-syndrome: trisomy 21; Down syndrome
edwards-syndrome: trisomy 18
patau-syndrome: trisomy 13
klinefelter-syndrome: 47,XXY
fragile-x-syndrome: fragile X; FXTAS; FMR1
atrx-syndrome: ATRX
coffin-siris-syndrome-and-arid1b: Coffin-Siris syndrome; Coffin-Siris; ARID1B
temple-and-kagami-ogata-syndromes: Temple syndrome; Temple; Kagami-Ogata syndrome
schizophrenia-and-psychosis: schizophrenia
bipolar-disorder-and-depression: bipolar disorder
autism-spectrum-disorder: autism
fetal-alcohol-spectrum-disorder: fetal alcohol syndrome; fetal alcohol
phenytoin-and-other-antiseizure-drugs: fetal hydantoin
fetal-valproate-syndrome: fetal valproate
thalidomide-embryopathy: thalidomide
retinoid-embryopathy: retinoic acid exposure
diabetic-embryopathy: maternal diabetes; infant of diabetic mother
maternal-phenylketonuria: maternal PKU
congenital-cytomegalovirus: CMV; congenital CMV
congenital-rubella: rubella
congenital-toxoplasmosis: toxoplasmosis; toxoplasma
congenital-zika-syndrome: Zika
phenylketonuria: PKU
mcadd: MCADD
lchad-and-vlcad-deficiency: VLCAD; LCHAD
carnitine-disorders: carnitine transporter
pyruvate-dehydrogenase-deficiency: PDH deficiency; PDH disorders; PDH
urea-cycle-disorders: urea cycle disorder; urea cycle; argininosuccinic aciduria; arginase deficiency
organic-acidaemias: organic acidaemia
glycogen-storage-disease: McArdle disease; McArdle
mucopolysaccharidoses: MPS; mucopolysaccharidosis; MPS I; Sanfilippo
gaucher-disease: Gaucher; Gaucher type 3
batten-disease: Batten; infantile Batten; CLN2; CLN3; neuronal ceroid lipofuscinosis
niemann-pick-disease-type-c: Niemann-Pick C; Niemann-Pick type C; NPC
niemann-pick-disease-a-and-b: Niemann-Pick A; Niemann-Pick disease
tay-sachs-and-sandhoff-disease: Tay-Sachs; Sandhoff disease; GM2 gangliosidosis; hexosaminidase deficiency
gm1-gangliosidosis-and-morquio-b: GM1 gangliosidosis; GM1
maple-syrup-urine-disease: MSUD
tyrosinaemia-type-1: tyrosinaemia
zellweger-spectrum-disorder: Zellweger syndrome; Zellweger spectrum; Zellweger; peroxisomal disease
congenital-disorders-of-glycosylation: glycosylation disorders; PMM2-CDG; congenital glycosylation disorder
creatine-deficiency-disorders: creatine transporter
melas-and-m-3243a-g: MELAS; m.3243A>G; m.3243A>G diabetes; MIDD
leber-hereditary-optic-neuropathy: LHON
leigh-syndrome-and-narp: Leigh syndrome; Leigh
polg-disorders: POLG; POLG disease; Alpers syndrome
single-deletion-syndromes: Kearns-Sayre syndrome; Pearson syndrome
mitochondrial-dna-depletion-syndromes: MNGIE; DGUOK; MPV17
folate-disorders-and-mthfr: MTHFR
vitamin-b12-disorders: cobalamin C disease; cobalamin disorders; cobalamin C
vitamin-b6-dependent-epilepsy: vitamin B6-dependent
other-lipoprotein-disorders: abetalipoproteinaemia; dysbetalipoproteinaemia
acute-intermittent-porphyria: porphyria
blistering-porphyrias: porphyria cutanea tarda; variegate porphyria; coproporphyria
erythropoietic-protoporphyria: EPP
haemochromatosis-hfe: haemochromatosis
haemophilia-a-and-b: haemophilia A; mild haemophilia
beta-thalassaemia: thalassaemia; beta thalassaemia trait
hereditary-spherocytosis: spherocytosis
g6pd-deficiency: G6PD deficiency
severe-combined-immunodeficiency: SCID
severe-congenital-and-cyclic-neutropenia: neutropenia
familial-mediterranean-fever: FMF
cryopyrin-disorders-caps: CAPS
juvenile-arthritis-and-rare-childhood-rheumatic-disease: juvenile arthritis
interferonopathies-aicardi-goutieres: Aicardi-Goutières syndrome; Aicardi-Goutières
inflammatory-bowel-disease: Crohn disease
alpha-1-antitrypsin-deficiency: alpha-1 antitrypsin deficiency
progressive-familial-intrahepatic-cholestasis: PFIC
bile-acid-synthesis-disorders: bile acid synthesis defects
crigler-najjar-syndrome: Crigler-Najjar type 2
intestinal-malrotation: malrotation
sugar-malabsorption: sucrase deficiency
lactose-intolerance: congenital lactase deficiency
polycystic-kidney-disease-dominant: autosomal dominant polycystic kidney disease; ADPKD; polycystic kidney disease; autosomal dominant polycystic disease
polycystic-kidney-disease-recessive: recessive polycystic kidney disease; ARPKD; recessive polycystic disease
autosomal-dominant-tubulointerstitial-kidney-disease: ADTKD; dominant tubulointerstitial disease
kidney-agenesis-and-urinary-tract-anomalies: kidney agenesis; bilateral agenesis
renal-coloboma-syndrome: renal coloboma
branchio-oto-renal-syndrome: BOR syndrome; branchio-oto-renal
hnf1b-disease: HNF1B
meckel-gruber-syndrome: Meckel syndrome; Meckel
bartter-syndrome: Bartter type 3
hereditary-haemorrhagic-telangiectasia: HHT
capillary-and-arteriovenous-malformation: CM-AVM; RASA1-related capillary malformations; Parkes Weber syndrome; Parkes Weber
pik3ca-overgrowth-spectrum: PIK3CA overgrowth; CLOVES; MCAP
familial-hypercholesterolaemia: polygenic high cholesterol
monogenic-diabetes-mody: MODY; neonatal diabetes
berardinelli-seip-lipodystrophy: lipodystrophy; familial partial lipodystrophy; partial lipodystrophy
congenital-hyperinsulinism: hyperinsulinism
marfan-syndrome: Marfan
familial-thoracic-aortic-disease-non-syndromic: ACTA2 disease; ACTA2
vascular-ehlers-danlos-syndrome: vascular EDS
rare-ehlers-danlos-types: periodontal Ehlers-Danlos syndrome; other EDS types
classical-ehlers-danlos-syndrome: Ehlers-Danlos syndrome
hypertrophic-cardiomyopathy: HCM
dilated-cardiomyopathy: DCM; arrhythmogenic or dilated cardiomyopathy
long-qt-syndrome: long QT; long QT type 1; long QT type 2; long QT type 3; drug-related long QT
hereditary-transthyretin-amyloidosis: amyloidosis; amyloid
huntington-disease: juvenile Huntington
amyotrophic-lateral-sclerosis: ALS
inherited-parkinson-disease: Parkinson disease; juvenile Parkinson disease; juvenile parkinsonism
inherited-dystonia: TOR1A dystonia
neurodegeneration-with-brain-iron-accumulation: NBIA
hereditary-spastic-paraplegia: spastic paraplegia; SPG7
x-linked-adrenoleukodystrophy: adrenoleukodystrophy; adrenomyeloneuropathy
metachromatic-leukodystrophy: MLD; late infantile MLD; juvenile MLD
spinocerebellar-ataxias: spinocerebellar ataxia; SCA2; SCA3; SCA6; SCA7; SCA27B
friedreich-ataxia: Friedreich
myotonic-dystrophy-type-1: myotonic dystrophy; congenital myotonic dystrophy
myotonic-dystrophy-type-2: DM2; type 2 disease
duchenne-and-becker-muscular-dystrophy: Becker muscular dystrophy; Duchenne; muscular dystrophy
limb-girdle-muscular-dystrophies: limb-girdle dystrophies; limb-girdle dystrophy; sarcoglycan disease
facioscapulohumeral-dystrophy: FSHD
spinal-muscular-atrophy: SMA; SMA type 3; SMA type 0
charcot-marie-tooth-disease: CMT; CMT1A
congenital-myasthenic-syndromes: congenital myasthenia
arthrogryposis: distal arthrogryposis; amyoplasia
escobar-syndrome: multiple pterygium
glut1-deficiency: GLUT1; SLC2A1
pcdh19-epilepsy: PCDH19
kcnq2-disorders: KCNQ2
primary-microcephaly: recessive microcephaly; genetic microcephaly
periventricular-nodular-heterotopia: FLNA disease
joubert-syndrome: COACH syndrome
retinitis-pigmentosa: X-linked retinitis pigmentosa
leber-congenital-amaurosis: Leber congenital amaurosis
stargardt-disease-and-macular-dystrophy: Stargardt disease; Stargardt; Best disease
usher-syndrome: Usher type 1; Usher type 2
oculocutaneous-albinism: albinism
ocular-coloboma: isolated coloboma
inherited-cataract: cataract
early-onset-glaucoma: congenital glaucoma
hereditary-hearing-loss: hearing loss
gjb2-connexin-26-deafness: connexin 26 deafness; connexin 26
axenfeld-rieger-syndrome: Axenfeld-Rieger
hemifacial-microsomia-goldenhar: hemifacial microsomia; Goldenhar spectrum
greig-cephalopolysyndactyly: Greig syndrome
split-hand-and-foot-malformation: split hand malformation; split hand
poland-sequence: Poland anomaly
vacterl-association: VACTERL
tar-syndrome: TAR
moebius-sequence: Moebius syndrome
mrkh-and-murcs-association: MRKH syndrome
craniosynostosis-syndromes: TCF12 synostosis; isolated coronal synostosis
neural-tube-defects: neural tube defect
androgen-insensitivity-syndrome: androgen insensitivity; partial androgen insensitivity; complete androgen insensitivity
gonadal-dysgenesis: Swyer syndrome; pure gonadal dysgenesis
disorders-of-androgen-synthesis: 5-alpha-reductase deficiency; 17-beta-HSD3 deficiency; 17-alpha-hydroxylase deficiency
congenital-adrenal-hyperplasia: adrenal hyperplasia
x-linked-adrenal-hypoplasia: adrenal hypoplasia
pseudohypoparathyroidism-and-albright-osteodystrophy: pseudohypoparathyroidism
hypohidrotic-ectodermal-dysplasia: ectodermal dysplasias
eec-and-other-tp63-disorders: TP63 limb-mammary syndrome
epidermolysis-bullosa-simplex: epidermolysis bullosa
hutchinson-gilford-progeria: progeria
incontinentia-pigmenti: incontinentia pigmenti
conradi-hunermann-syndrome: Conradi-Hünermann syndrome
chondrodysplasia-punctata-brachytelephalangic: ARSL chondrodysplasia
type-ii-and-xi-collagen-disorders: Marshall syndrome; Kniest; spondyloepiphyseal dysplasia
congenital-lung-malformation-cpam: CPAM
primary-lymphoedema: lymphoedema
sickle-cell-disease: sickle cell
atypical-haemolytic-uraemic-syndrome: atypical HUS; haemolytic uraemic syndrome
cacna1a-disorders: episodic ataxia
van-der-woude-syndrome: popliteal pterygium syndrome
topic-mtsyn: mitochondrial disease; mitochondrial myopathy
topic-lysosomal: lysosomal disease
kidney-agenesis-and-urinary-tract-anomalies: renal agenesis
familial-hypercholesterolaemia: polygenic hypercholesterolaemia
`.trim().split('\n').map(l => { const i = l.indexOf(': '); return [l.slice(0, i), l.slice(i + 2).split('; ')]; });
// Pages where a short name means something else.
const LINK_SKIP = { 'dentinogenesis-imperfecta': ['porphyria'] };
const LINK_PAGE = { 'early-coronary-artery-disease': { FH: 'familial-hypercholesterolaemia' }, 'other-lipoprotein-disorders': { FH: 'familial-hypercholesterolaemia' } };
const LINKS = (() => {
  const m = new Map(), key = s => s[0].toLowerCase() + s.slice(1), add = (s, id) => { if (s && !m.has(key(s))) m.set(key(s), id); };
  LINK_NAMES.forEach(([id, l]) => l.forEach(s => add(s, id)));
  const cs = BOOK.filter(b => b.kind === 'c');
  for (const b of cs) { add(b.name, b.id); add(b.name.replace(/ \(.*\)/, ''), b.id); }
  // "Marfan syndrome" also matches "Marfan"; only proper names and capitals, never ordinary words.
  for (const b of cs) { const s = b.name.replace(/ \(.*\)/, '').replace(/ (syndrome|disease|association|disorders?|deficiency)$/, ''); if (s !== b.name && /^[A-Z]/.test(s) && !/^(Down|Single|Folate|Carnitine|Creatine|Autoimmune|Mitochondrial|Bile|Coronary|Early|Vitamin|Rare|Other|Filamin|Cryopyrin|Colour|Organic|Urea|Autism|Lens|Severe|Sickle|Chronic|Congenital|Autosomal|Maple|Hereditary|Multiple|Polycystic|Inflammatory|Pyruvate|Glycogen|Traps|Renal|Balanced|Pelizaeus|SHOX|Tooth)\b/.test(s)) add(s, b.id); }
  return m;
})();
const LINK_RE = new RegExp('(?<![\\p{L}\\p{N}-])(' + [...LINKS.keys(), 'FH'].sort((a, b) => b.length - a.length).map(s => s.replace(/[.*+?^$()|[\]\\{}]/g, '\\$&')).map(s => /^[a-z]/.test(s) ? `[${s[0]}${s[0].toUpperCase()}]${s.slice(1)}` : s).join('|') + ')(?![\\p{L}\\p{N}-])', 'gu');
// Ordinary words inside brackets are clues, not diagnoses, so they are left alone.
// Splits text into [text, id or null] pieces. `done` holds pages already linked in this section.
function linkPieces(text, self, done) {
  const out = []; let last = 0;
  for (const x of text.matchAll(LINK_RE)) {
    const s = x[0], id = (LINK_PAGE[self] || {})[s] || LINKS.get(s[0].toLowerCase() + s.slice(1));
    if (!id || id === '-' || id === self || done.has(id) || (/^[a-z]/.test(s) && /\([^)]*$/.test(text.slice(0, x.index))) || (LINK_SKIP[self] || []).includes(s)) continue;
    done.add(id); out.push([text.slice(last, x.index), null], [s, id]); last = x.index + s.length;
  }
  out.push([text.slice(last), null]); return out;
}
