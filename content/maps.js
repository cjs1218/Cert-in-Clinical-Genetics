// Overview mind maps. "@id | area | name | centre note" starts a map, "# branch | icon" a branch, "- " a line, "! " the study tip.
// [text|entry-id] links to a chapter, and [text|topic-id] to a topic. Icons are in ICON in js/app.js.
const MAPS = `
@breast-ovary | cancer | Breast and ovarian cancer genes | Which gene, what risk, what to do
# High breast risk | gene
- [BRCA1|brca1]: 72% by 80, often triple negative
- [BRCA2|brca2]: 69% by 80, also prostate and pancreas
- [PALB2|palb2]: high, rises with family history
- [TP53|li-fraumeni-syndrome]: very young, avoid radiotherapy if safe
- [PTEN|pten-hamartoma-tumour-syndrome]: macrocephaly, thyroid, uterus
- [CDH1|hereditary-diffuse-gastric-cancer]: lobular, with gastric cancer
- [STK11|peutz-jeghers-syndrome]: lentigines of the lips and polyps
# Moderate risk | dot
- [ATM and CHEK2|atm-and-chek2]: use CanRisk, not the gene alone
- [RAD51C and RAD51D|rad51c-rad51d-and-brip1]: more ovarian than breast
# Ovarian surgery (UKCGG) | care
- BRCA1: not before 35 to 40
- BRCA2: not before 40 to 45
- RAD51C, RAD51D, PALB2: about 50, if lifetime risk is 5% or more
- BRIP1: about 50
- [Lynch syndrome|lynch-syndrome]: 35 to 40 by gene, not for PMS2
# Who to test | test
- R208: breast cancer by age, type or CanRisk
- R207: high-grade ovarian cancer
- R430: prostate cancer in an affected man
- Test the affected relative first
# Common mix-ups | warn
- A negative test in a well woman does not clear the family
- Ovarian screening is not recommended
- Father’s side counts as much as mother’s
! Cover the ages for ovarian surgery and say them by gene. They are easy to mix up.

@bowel | cancer | Colorectal cancer and polyps | Count and type the polyps first
# Few or no polyps | gene
- [Lynch syndrome|lynch-syndrome]: tumour MSI or IHC first
- [Two copies: CMMRD|constitutional-mismatch-repair-deficiency]: child with brain, blood or colorectal cancer
- No gene: familial risk by age and number
# Many adenomas | eye
- [FAP|familial-adenomatous-polyposis]: hundreds, dominant, CHRPE, desmoids
- [MUTYH|mutyh-associated-polyposis]: 10 to a few hundred, recessive
- [NTHL1|base-excision-repair-disorders-nthl1-mutyh]: adds breast and uterus, recessive
- [AXIN2|missing-teeth-and-oligodontia]: with hypodontia
# Hamartomas | dot
- [Peutz-Jeghers|peutz-jeghers-syndrome]: lentigines of the lips, intussusception
- [Juvenile polyposis|juvenile-polyposis]: SMAD4 adds HHT
- [PTEN|pten-hamartoma-tumour-syndrome]: macrocephaly, cutaneous nodules
# When scopes start | care
- MLH1, MSH2: 25, every 2 years
- MSH6, PMS2: 35, every 2 years
- FAP: 12 to 14
- MUTYH: 18 to 20
- Juvenile polyposis: 15
- Peutz-Jeghers: 8
# Reading the tumour | test
- MLH1 and PMS2 lost: check BRAF and methylation
- MSH2 and MSH6 lost: think MSH2 or EPCAM
- MSH6 alone, or PMS2 alone: think of that gene
! Ask three things in order: how many polyps, what type, and what the tumour stain shows.

@endocrine-kidney | cancer | Endocrine and kidney tumours | One tumour, several possible genes
# Phaeochromocytoma or paraganglioma | gene
- [SDHx|hereditary-paraganglioma-sdhx]: SDHD only if from the father
- [VHL|von-hippel-lindau-syndrome]: with brain, eye and renal tumours
- [MEN2|multiple-endocrine-neoplasia-type-2]: with medullary thyroid cancer
- [NF1|neurofibromatosis-type-1]: skin tells you
# Renal cancer | eye
- Clear cell: [VHL|von-hippel-lindau-syndrome]
- Papillary type 1: [MET|hereditary-papillary-renal-cancer]
- Aggressive papillary, fibroids: [FH|hlrcc-fh-tumour-syndrome]
- Oncocytic, pulmonary cysts: [FLCN|birt-hogg-dube-syndrome]
- Fatty tumours: [TSC|tuberous-sclerosis]
# Thyroid | dot
- Medullary: [RET|multiple-endocrine-neoplasia-type-2]
- Follicular, macrocephaly: [PTEN|pten-hamartoma-tumour-syndrome]
- Goitre in a child: [DICER1|dicer1-syndrome]
- Cribriform papillary: [APC|familial-adenomatous-polyposis]
# Hypercalcaemia | test
- Several glands, pituitary, pancreas: [MEN1|multiple-endocrine-neoplasia-type-1]
- Jaw tumour: [CDC73|familial-primary-hyperparathyroidism]
- Low urine calcium: [CASR|familial-hypocalciuric-hypercalcaemia], do not operate
# Do not miss | warn
- Exclude phaeochromocytoma before surgery or birth
- FH renal tumours: operate early
- Blood pressure in every child at risk
! Start from the tumour and name three genes. Then find the one body sign that splits them.

@childhood-cancer-map | cancer | Cancer in children | Tumour type points to the gene
# Brain | idea
- SHH medulloblastoma: [SUFU, PTCH1|gorlin-syndrome], ELP1, [TP53|li-fraumeni-syndrome]
- Choroid plexus: [TP53|li-fraumeni-syndrome]
- Rhabdoid: [SMARCB1|rhabdoid-tumour-predisposition]
- Optic glioma: [NF1|neurofibromatosis-type-1]
- High-grade glioma with patches: [CMMRD|constitutional-mismatch-repair-deficiency]
# Kidney and liver | dot
- Wilms: [WT1|wt1-disorders-and-wilms-tumour], [Beckwith-Wiedemann|beckwith-wiedemann-syndrome]
- Hepatoblastoma: [APC|familial-adenomatous-polyposis], [Beckwith-Wiedemann|beckwith-wiedemann-syndrome]
# Eye, nerve and lung | eye
- [Retinoblastoma|retinoblastoma]: RB1
- [Neuroblastoma|neuroblastoma]: ALK, PHOX2B
- Pleuropulmonary blastoma: [DICER1|dicer1-syndrome]
# Bone and muscle | gene
- Osteosarcoma: TP53, RB1, [RECQL4|rothmund-thomson-syndrome]
- Rhabdomyosarcoma: TP53, NF1, DICER1, [HRAS|costello-syndrome]
# Repair disorders | warn
- [Fanconi|fanconi-anaemia], [Bloom|bloom-syndrome], [A-T|ataxia-telangiectasia], [XP|xeroderma-pigmentosum]
- Tell oncology before radiotherapy or strong chemotherapy
! Family history misses more than half of these. Let the tumour type decide.

@cardiac-map | cardiac | Heart and vessels | Start from muscle, rhythm or aorta
# Myocardium | care
- [HCM|hypertrophic-cardiomyopathy]: MYBPC3, MYH7; exclude [Fabry|fabry-disease] and [amyloid|hereditary-transthyretin-amyloidosis]
- [DCM|dilated-cardiomyopathy]: TTN; LMNA, FLNC, RBM20 need early defibrillator
- [Arrhythmogenic|arrhythmogenic-cardiomyopathy]: PKP2, DSP; no endurance sport
# Rhythm | dot
- [Long QT|long-qt-syndrome] 1: swimming, exercise
- Long QT 2: sudden noise
- Long QT 3: sleep
- [Brugada|brugada-syndrome]: fever, night
- [CPVT|cpvt]: exercise, normal resting ECG
# Aorta | gene
- [Marfan|marfan-syndrome]: lens up, root wide
- [Loeys-Dietz|loeys-dietz-syndrome]: bifid uvula, twisted arteries
- [Vascular EDS|vascular-ehlers-danlos-syndrome]: thin skin, no invasive tests
- [ACTA2, MYH11, MYLK|familial-thoracic-aortic-disease-non-syndromic]: no outward signs
# Structure | eye
- Outflow defect: [22q11.2|22q11-2-deletion-syndrome]
- AV septal defect: [trisomy 21|down-syndrome]
- Pulmonary stenosis: [Noonan|noonan-syndrome], [Alagille|alagille-syndrome]
- Above the aortic valve: [Williams|williams-syndrome]
- ASD with thumb: [Holt-Oram|holt-oram-syndrome]
# After a sudden death | warn
- Expert heart pathology and stored spleen or blood
- ECG, echo and exercise test in relatives
- “Drowning” or “epilepsy” may be long QT
! For each rhythm disorder, learn one trigger. It is often the best clue.

@neuro-map | neuro | Nerve, muscle and brain | Where is the problem?
# Repeat disorders | gene
- [Huntington|huntington-disease] CAG: 40 or more is full penetrance
- [Myotonic dystrophy 1|myotonic-dystrophy-type-1] CTG: over 50
- [Friedreich|friedreich-ataxia] GAA: recessive, inside an intron
- [Fragile X|fragile-x-syndrome] CGG: over 200
- [SCAs|spinocerebellar-ataxias] CAG: dominant
# Weak or hypotonic | dot
- [SMA|spinal-muscular-atrophy]: alert face, no reflexes, treat now
- [Duchenne|duchenne-and-becker-muscular-dystrophy]: very raised CK
- [Myotonic dystrophy|myotonic-dystrophy-type-1]: check the mother’s grip
- [Prader-Willi|prader-willi-syndrome]: poor suck, then hunger
- [CMT|charcot-marie-tooth-disease]: pes cavus, foot drop
# Movement | eye
- [Dopa-responsive dystonia|dopa-responsive-dystonia]: worse by evening
- [Wilson|wilson-disease]: treatable, test copper
- [PRRT2|paroxysmal-movement-disorders]: brief attacks on sudden movement
# Epilepsy that changes treatment | care
- [SCN1A|dravet-syndrome]: no sodium channel blockers
- [GLUT1|glut1-deficiency]: ketogenic diet
- [Vitamin B6|vitamin-b6-dependent-epilepsy]: pyridoxine
- [POLG|polg-disorders]: never valproate
- [Tuberous sclerosis|tuberous-sclerosis]: vigabatrin for spasms
# White matter | test
- [X-ALD|x-linked-adrenoleukodystrophy]: fatty acids, adrenal tests
- [Metachromatic|metachromatic-leukodystrophy]: arylsulfatase A
- [Krabbe|krabbe-disease]: irritable baby
- [CADASIL|cadasil]: migraine, strokes
! Place the problem first: brain, cord, nerve, junction or muscle. Then name the test.

@dysmorph-growth | dysmorph | Growth, large and small | Is the head large, small or spared?
# Tall or large | eye
- [Sotos|sotos-syndrome]: long face, pointed chin, macrocephaly
- [Beckwith-Wiedemann|beckwith-wiedemann-syndrome]: macroglossia, hypoglycaemia
- [Simpson-Golabi-Behmel|simpson-golabi-behmel-syndrome]: X-linked, supernumerary nipples
- [PTEN|pten-hamartoma-tumour-syndrome]: severe macrocephaly, autism
- [Marfan|marfan-syndrome]: long limbs, lens
# Small from birth | dot
- [Silver-Russell|silver-russell-syndrome]: head spared, uneven sides
- [Cornelia de Lange|cornelia-de-lange-syndrome]: synophrys, limb defects
- [Seckel|seckel-syndrome]: severe microcephaly
- [Fetal alcohol|fetal-alcohol-spectrum-disorder]: short palpebral fissures
# Short later | gene
- [Turner|turner-syndrome]: every short girl needs chromosomes
- [Noonan|noonan-syndrome]: pulmonary stenosis
- [SHOX|shox-deficiency]: Madelung wrist
- [Achondroplasia|achondroplasia]: short limbs, macrocephaly
# One side larger | test
- 11p15 methylation: R49
- [PIK3CA|pik3ca-overgrowth-spectrum]: test the affected tissue
- [Proteus|proteus-syndrome]: grows after birth, thromboses
# Tumour checks | warn
- Beckwith-Wiedemann: abdominal scans to 7, by group
- Unilateral overgrowth: think Wilms
! Plot height, weight and head circumference first. Which one is out of step tells you the branch.

@dysmorph-delay | dysmorph | Delay with a recognisable face | Match the hand, face and behaviour
# Hands | dot
- Broad thumbs: [Rubinstein-Taybi|rubinstein-taybi-syndrome]
- Finger pads: [Kabuki|kabuki-syndrome]
- Small fifth nails: [Coffin-Siris|coffin-siris-syndrome-and-arid1b]
- Hand wringing: [Rett|rett-syndrome]
- Toe syndactyly 2 and 3: [Smith-Lemli-Opitz|smith-lemli-opitz-syndrome]
# Face | eye
- Synophrys: [Cornelia de Lange|cornelia-de-lange-syndrome]
- Uplifted earlobes: [Mowat-Wilson|mowat-wilson-syndrome]
- Large upper front teeth: [KBG|kbg-syndrome]
- Tented upper lip: [ATRX|atrx-syndrome]
# Behaviour | ask
- Laughs, no speech: [Angelman|angelman-syndrome]
- Awake at night, self-hug: [Smith-Magenis|smith-magenis-syndrome]
- Always hungry: [Prader-Willi|prader-willi-syndrome]
- Friendly to strangers: [Williams|williams-syndrome]
- Shy, gaze avoidance: [Fragile X|fragile-x-syndrome]
# Test | test
- Known chromosome picture: R28
- Otherwise: R27
- Methylation for Prader-Willi and Angelman
- Repeat test for fragile X
# Do not miss | warn
- Developmental regression is not simple delay
- Smith-Lemli-Opitz needs a sterol test
! Learn one hand sign, one face sign and one behaviour for each syndrome.

@prenatal-map | prenatal | A scan finding in pregnancy | From finding to test
# Thick nuchal area | eye
- [Trisomies|down-syndrome], [45,X|turner-syndrome], [Noonan|noonan-syndrome], congenital heart defects
- [The clinic plan|approach-raised-nuchal-translucency]
# Abdominal wall | dot
- [Exomphalos|approach-exomphalos]: chromosomes and Beckwith-Wiedemann
- [Gastroschisis|approach-gastroschisis]: usually isolated
# Kidneys and fluid | care
- [Echogenic kidneys|approach-bright-fetal-kidneys]: HNF1B, PKHD1, PKD1
- [Too little fluid|approach-too-little-amniotic-fluid]: kidneys or ruptured membranes
- [Too much fluid|approach-too-much-amniotic-fluid]: bowel, muscle, diabetes
# Brain and heart | idea
- [Ventriculomegaly|approach-large-fetal-ventricles]: L1CAM, CMV, spina bifida
- [Posterior fossa|approach-fetal-posterior-fossa]: Dandy-Walker, Joubert
- [Congenital heart defects|approach-fetal-heart-defects]: 22q11.2
# Tests | test
- R401: rapid test for common trisomies
- R22: array
- R21: exome, by strict criteria
- CVS from 11 weeks, amniocentesis from 15
# Treatable now | warn
- Fetal anaemia, fast cardiac rhythm, congenital infection
! Say the order aloud: detailed scan, rapid test, array, then exome if criteria are met.

@metabolic-map | metabolic | Metabolic disease | Four blood tests split most of it
# Hypoglycaemia, few ketones | dot
- [MCADD|mcadd], [LCHAD, VLCAD|lchad-and-vlcad-deficiency], [carnitine|carnitine-disorders]
- [Hyperinsulinism|congenital-hyperinsulinism]: low fatty acids too
# Hyperammonaemia | warn
- No acidosis: [urea cycle|urea-cycle-disorders]
- Acidosis and ketones: [organic acid|organic-acidaemias]
# Smell or colour | ask
- Sweet: [maple syrup|maple-syrup-urine-disease]
- Dark urine, abdominal pain: [porphyria|acute-intermittent-porphyria]
- Orange nappy crystals: [Lesch-Nyhan|lesch-nyhan-syndrome]
# Storage | eye
- Coarse face, joint stiffness: [MPS|mucopolysaccharidoses]
- Splenomegaly, bone pain: [Gaucher|gaucher-disease]
- Burning feet: [Fabry|fabry-disease]
- Hypotonic, ventricular hypertrophy: [Pompe|pompe-disease]
- Cherry-red spot: [Tay-Sachs|tay-sachs-and-sandhoff-disease]
# Treat first | care
- Stop protein, give glucose, call the metabolic team
- [Galactosaemia|galactosaemia]: stop lactose before the result
- [Tyrosinaemia|tyrosinaemia-type-1]: nitisinone at once
# X-linked ones | gene
- OTC, Fabry, Hunter, Lesch-Nyhan, [X-ALD|x-linked-adrenoleukodystrophy], [Menkes|menkes-disease]
! Learn glucose, ketones, ammonia and acid as four switches. Each pattern gives one group.

@mito-map | mito | Mitochondrial disease | Any organ, any age, but clues repeat
# From the mother | family
- [MELAS|melas-and-m-3243a-g]: strokes, deafness, diabetes
- [MERRF|merrf]: myoclonic jerks, lipomas
- [LHON|leber-hereditary-optic-neuropathy]: painless visual loss, mostly men
- [NARP and Leigh|leigh-syndrome-and-narp]: level decides
# Usually de novo | dot
- [Single deletions|single-deletion-syndromes]: CPEO, Kearns-Sayre, Pearson
# Nuclear genes | gene
- [POLG|polg-disorders]: liver, epilepsy, extraocular muscles
- [Depletion|mitochondrial-dna-depletion-syndromes]: TK2, DGUOK, TYMP
- [PDH deficiency|pyruvate-dehydrogenase-deficiency]: ketogenic diet
# Which sample | test
- m.3243A>G: urine beats blood
- Deletions: muscle in adults
- A normal lactate does not exclude disease
# Do not miss | warn
- Valproate and POLG
- Heart block in Kearns-Sayre
- Aminoglycosides and [m.1555A>G|mitochondrial-deafness]
! Say who can pass it on: mother to all children, or two carrier parents.

@general-map | general | Children with several problems | Which organs go together?
# Kidney and eye | eye
- [Alport|alport-syndrome]: haematuria, deaf
- [Senior-Loken|senior-loken-syndrome]: retina
- [Bardet-Biedl|bardet-biedl-syndrome]: polydactyly, weight
- [Renal coloboma|renal-coloboma-syndrome]: PAX2
- [Cystinosis|cystinosis]: crystals
# Deafness plus | ask
- Retina: [Usher|usher-syndrome]
- Goitre: [Pendred|pendred-syndrome]
- White forelock: [Waardenburg|waardenburg-syndrome]
- Syncope: [Jervell and Lange-Nielsen|jervell-and-lange-nielsen-syndrome]
- Preauricular pits, kidneys: [branchio-oto-renal|branchio-oto-renal-syndrome]
# Diabetes plus | dot
- Optic atrophy: [Wolfram|wolfram-syndrome]
- Renal cysts: [HNF1B|hnf1b-disease]
- Deafness, mother’s line: [m.3243A>G|melas-and-m-3243a-g]
- Under 6 months: [neonatal diabetes|monogenic-diabetes-mody]
# Copy number changes | gene
- [22q11.2|22q11-2-deletion-syndrome]: heart, palate, calcium
- [16p11.2|16p11-2-deletion-and-duplication]: weight and speech
- [15q13.3|15q13-3-and-other-15q-microdeletions]: epilepsy
# Treat before you test | warn
- [SCID|severe-combined-immunodeficiency]: isolate, no live vaccines
- [Wilson|wilson-disease], [cystinosis|cystinosis], [hypothyroidism|congenital-hypothyroidism]
! Join two organs and name the syndrome. Two organs are often enough.

@lab-map | lab | Which test, and what does it miss? | Match the test to the change
# Array | test
- Finds: gains, losses, long identical regions
- Misses: balanced changes, single letters, low mosaics
# Exome or genome | gene
- Finds: small variants, many copy changes
- Misses: some repeats, methylation, low mosaics
- Trio finds [de novo variants|approach-inheritance-patterns]
# Special tests | dot
- Repeats: [Huntington|huntington-disease], [fragile X|fragile-x-syndrome], [myotonic dystrophy|myotonic-dystrophy-type-1]
- Methylation: [Prader-Willi, Angelman|topic-mosaic], [signatures|approach-methylation-signatures]
- Dosage: [SMN1|spinal-muscular-atrophy], PMP22
- Affected tissue: mosaic disease
# Reading a variant | idea
- [Class 1 to 5|topic-classify]: act on 4 and 5
- A VUS is never used to test relatives
- New, with parents confirmed: strong evidence
# Common traps | warn
- A normal test excludes only what it can see
- Blood can carry clonal or donor DNA
- Low read depth hides mosaics
! For any test in a question, say one thing it finds and one thing it misses.
`.trim().split(/\n\n(?=@)/).map(x => {
  const m = { rows: [] };
  for (const l of x.split('\n')) {
    const p = l.slice(l[0] === '@' ? 1 : 2).split(' | ').map(s => s.trim());
    if (l[0] === '@') [m.id, m.area, m.name, m.sub] = p; else if (l[0] === '#') m.rows.push([p[0], p[1], []]); else if (l[0] === '-') m.rows[m.rows.length - 1][2].push(l.slice(2)); else if (l[0] === '!') m.tip = l.slice(2);
  }
  return m;
});
