// Everyday, older and short names that the search should understand. "entry-id: name; name".
// Accents, UK/US spelling (ae/e, oe/e) and small typing mistakes are handled automatically. Names in links.js also work.
const SEARCH_NAMES = `
approach-family-history-of-breast-cancer: HBOC; hereditary breast and ovarian cancer; breast cancer; family breast cancer; breast cancer family history
approach-family-history-of-bowel-cancer: bowel cancer; colorectal cancer; colon cancer; CRC; polyps
approach-family-history-of-prostate-cancer: prostate cancer; prostate
approach-sarcoma: sarcomas; bone cancer
approach-brain-tumours: brain cancer; glioma; medulloblastoma
approach-childhood-cancer: paediatric cancer; child with cancer
lynch-syndrome: HNPCC; hereditary non-polyposis colorectal cancer; mismatch repair; MMR deficiency
pten-hamartoma-tumour-syndrome: Cowden syndrome; Cowden; Bannayan-Riley-Ruvalcaba; PHTS
hereditary-diffuse-gastric-cancer: stomach cancer; gastric cancer; lobular breast cancer; HDGC
melanoma-pancreatic-cancer-syndrome: melanoma; FAMMM; pancreatic cancer
gorlin-syndrome: basal cell naevus syndrome; BCC; basal cell carcinoma
hereditary-paraganglioma-sdhx: phaeochromocytoma; paraganglioma; SDH
hlrcc-fh-tumour-syndrome: leiomyomatosis; fumarate hydratase
wt1-disorders-and-wilms-tumour: Wilms; nephroblastoma; WAGR; Denys-Drash
approach-floppy-infant: floppy baby; hypotonia; hypotonic infant; low tone; neonatal hypotonia
approach-developmental-delay: GDD; global developmental delay; learning disability; intellectual disability; slow development
approach-related-parents: consanguinity; cousins; cousin marriage; first cousins
approach-parents-who-are-close-relatives: incest; first-degree parents
approach-unexpected-paternity: non-paternity; misattributed paternity; paternity
approach-inheritance-patterns: autosomal dominant; autosomal recessive; X-linked; Mendelian; pedigree patterns; penetrance
approach-adoption: adopted; looked-after children; fostering
approach-minor-anomalies: low set ears; single palmar crease; dysmorphic baby; dysmorphism; minor malformations
approach-unusual-facial-features: dysmorphic features; facial dysmorphism; facial gestalt
approach-cafe-au-lait-patches: cafe au lait spots; CALM; brown patches
approach-pale-skin-patches: hypopigmentation; ash leaf; depigmented patches
approach-lumps-and-bumps: skin lumps; lipomas
approach-deafness-in-a-child: deafness; hearing loss; deaf child; SNHL
approach-sight-loss: blindness; visual loss; visual impairment
approach-optic-nerve-loss: optic atrophy; pale disc; dominant optic atrophy; OPA1
approach-low-blood-glucose: hypoglycaemia; low sugar
approach-collapsed-newborn: neonatal collapse; hyperammonaemia; metabolic crisis; sick newborn
approach-sudden-unexplained-death: sudden death; sudden cardiac death; SADS; SUD; sudden arrhythmic death
approach-possible-marfan-syndrome: marfanoid; tall and thin; aortic dilatation
approach-heart-defect-in-a-child: congenital heart disease; CHD; hole in the heart; VSD; ASD; tetralogy of Fallot; heart block
approach-childhood-cardiomyopathy: thick heart; infantile cardiomyopathy
approach-repeated-infections: immunodeficiency; recurrent infections; primary immunodeficiency; CVID
approach-poor-weight-gain: failure to thrive; faltering growth
approach-small-or-large-head: microcephaly; macrocephaly; small head; big head; large head
approach-loss-of-skills: regression; developmental regression; neurodegeneration
approach-epilepsy-in-adults: adult epilepsy; epilepsy
approach-seizures-with-developmental-delay: DEE; epileptic encephalopathy; childhood epilepsy; seizures; fits
approach-newborn-encephalopathy-and-seizures: HIE; neonatal seizures; neonatal encephalopathy
approach-multiple-sclerosis-in-the-family: MS; multiple sclerosis
approach-stroke: young stroke; TIA; small vessel disease; moyamoya
approach-white-matter-disease-on-mri: leukodystrophy; white matter
approach-child-with-fractures: brittle bones; fractures
approach-suspected-non-accidental-injury: NAI; child abuse; non-accidental injury
approach-short-limbs-or-skeletal-dysplasia: skeletal dysplasia; dwarfism; short limbs
approach-recurrent-miscarriage: miscarriage; pregnancy loss; recurrent pregnancy loss
approach-stillbirth: intrauterine death; IUD; fetal death
approach-raised-nuchal-translucency: NT; nuchal; increased nuchal fold; cystic hygroma
approach-infertility: subfertility; azoospermia; no sperm
approach-early-ovarian-insufficiency: POI; premature ovarian failure; early menopause
approach-older-parents: maternal age; paternal age; advanced maternal age
approach-assisted-conception: IVF; ICSI
approach-hydrops: fetal hydrops; hydrops fetalis
approach-exposure-in-pregnancy: teratogen; teratogens; medicines in pregnancy; drugs in pregnancy
approach-short-fingers: brachydactyly
approach-joined-fingers-or-toes: syndactyly; webbed fingers
approach-broad-thumbs: big thumbs; wide thumbs
approach-thumb-side-arm-defects: radial ray defect; radial aplasia; absent thumb
approach-large-or-late-closing-fontanelle: soft spot; large fontanelle
approach-flat-or-uneven-head-shape: plagiocephaly; craniosynostosis; flat head
approach-wide-set-eyes: hypertelorism
approach-puffy-hands-and-feet: lymphoedema in a baby; swollen feet
approach-anal-anomalies: imperforate anus; anorectal malformation
approach-one-sided-overgrowth: hemihypertrophy; hemihyperplasia; lateralised overgrowth
approach-organs-on-the-wrong-side: situs inversus; heterotaxy; dextrocardia; isomerism
approach-absent-corpus-callosum-and-brain-cysts: ACC; agenesis of the corpus callosum
approach-methylation-signatures: episignature; EpiSign; episignatures
approach-too-much-amniotic-fluid: polyhydramnios
approach-too-little-amniotic-fluid: oligohydramnios; anhydramnios
approach-fetal-growth-restriction: IUGR; FGR; small for dates
approach-talipes: club foot; clubfoot
down-syndrome: Downs; Down's syndrome; trisomy 21; T21
edwards-syndrome: Edwards'; trisomy 18; T18
patau-syndrome: Patau's; trisomy 13; T13
turner-syndrome: Turners; 45,X; monosomy X
klinefelter-syndrome: Klinefelters; 47,XXY; XXY
47-xxx-and-47-xyy: triple X; XYY; XXX
22q11-2-deletion-syndrome: DiGeorge; di George; velocardiofacial; VCFS; 22q
smith-magenis-syndrome: SMS; 17p11.2 deletion
williams-syndrome: 7q11.23 deletion; Williams-Beuren
prader-willi-syndrome: PWS
angelman-syndrome: AS
beckwith-wiedemann-syndrome: BWS
silver-russell-syndrome: SRS; Russell-Silver
neurofibromatosis-type-1: NF1; neurofibromatosis; von Recklinghausen
nf2-related-schwannomatosis: NF2; vestibular schwannoma; acoustic neuroma
tuberous-sclerosis: TSC; tuberose sclerosis
fetal-alcohol-spectrum-disorder: FAS; FASD; FADS; fetal alcohol syndrome
fetal-valproate-syndrome: sodium valproate; Epilim
fetal-akinesia: FADS; fetal akinesia deformation sequence; Pena-Shokeir
hypermobility-and-hypermobile-eds: hEDS; EDS type 3; joint hypermobility
vascular-ehlers-danlos-syndrome: vEDS; EDS type 4; COL3A1
classical-ehlers-danlos-syndrome: cEDS
long-qt-syndrome: LQTS; Romano-Ward
hypertrophic-cardiomyopathy: HCM; HOCM
dilated-cardiomyopathy: DCM
arrhythmogenic-cardiomyopathy: ARVC; ACM
cpvt: catecholaminergic polymorphic ventricular tachycardia
familial-hypercholesterolaemia: high cholesterol; FH cholesterol; LDLR
hereditary-haemorrhagic-telangiectasia: HHT; Osler-Weber-Rendu; nosebleeds
polycystic-kidney-disease-dominant: ADPKD; polycystic kidneys; PKD
polycystic-kidney-disease-recessive: ARPKD
huntington-disease: HD; Huntington's; Huntingtons; chorea
spinal-muscular-atrophy: SMA; Werdnig-Hoffmann
duchenne-and-becker-muscular-dystrophy: DMD; BMD; Duchenne; Becker
myotonic-dystrophy-type-1: DM1; dystrophia myotonica
charcot-marie-tooth-disease: CMT; HMSN; peroneal muscular atrophy
friedreich-ataxia: FRDA; Friedreich's; Freidreich
familial-dementia-and-motor-neurone-disease: FTD; early dementia; Alzheimer
amyotrophic-lateral-sclerosis: ALS; MND; motor neurone disease
hereditary-spastic-paraplegia: HSP; stiff legs
cystic-fibrosis: CF
haemochromatosis-hfe: iron overload
alpha-1-antitrypsin-deficiency: A1AT; alpha 1
sickle-cell-disease: sickle cell; SCD; HbSS
mcadd: MCAD; medium chain acyl-CoA dehydrogenase deficiency
phenylketonuria: PKU
osteogenesis-imperfecta: brittle bone disease; OI; blue sclera; blue sclerae
lens-dislocation: ectopia lentis; dislocated lens
congenital-adrenal-hyperplasia: CAH; ambiguous genitalia; unclear genitals
androgen-insensitivity-syndrome: AIS; CAIS
tay-sachs-and-sandhoff-disease: cherry red spot
monogenic-diabetes-mody: neonatal diabetes; diabetes
hereditary-breast: 
x-linked-adrenoleukodystrophy: ALD; X-ALD; Lorenzo
wilson-disease: Wilsons; copper
topic-classify: VUS; ACMG; ACGS; variant classification; variant of uncertain significance
topic-pnd: NIPT; NIPD; amniocentesis; CVS; chorionic villus sampling
topic-repro: PGT; PGT-M; preimplantation
topic-minors: Gillick; predictive testing in children; insurance
topic-confid: confidentiality; ABC v St George's; consent
topic-mosaic: mosaicism; imprinting
topic-therapy: gene therapy
approach-related-parents: Related parents
approach-unexpected-paternity: Unexpected paternity
approach-sight-loss: Sight loss
approach-optic-nerve-loss: Optic nerve loss
approach-family-history-of-bowel-cancer: Family history of bowel cancer
approach-heart-defect-in-a-child: Heart defect in a child
approach-floppy-infant: Floppy infant
approach-small-or-large-head: Small or large head
approach-loss-of-skills: Loss of skills
approach-newborn-encephalopathy-and-seizures: Newborn encephalopathy and seizures
approach-hydrocephalus-and-large-ventricles: Hydrocephalus and large ventricles
approach-calcium-in-the-brain: Calcium in the brain
approach-absent-corpus-callosum-and-brain-cysts: Absent corpus callosum and brain cysts
approach-cloudy-cornea: Cloudy cornea
approach-wide-set-eyes: Wide-set eyes
approach-ear-differences: Ear differences
approach-nose-differences: Nose differences
approach-large-or-late-closing-fontanelle: Large or late-closing fontanelle
approach-flat-or-uneven-head-shape: Flat or uneven head shape
approach-short-fingers: Short fingers
approach-thumb-side-arm-defects: Thumb-side arm defects
approach-joined-fingers-or-toes: Joined fingers or toes
approach-one-sided-overgrowth: One-sided overgrowth
approach-poor-weight-gain: Poor weight gain
approach-puffy-hands-and-feet: Puffy hands and feet
approach-low-blood-glucose: Low blood glucose
approach-organs-on-the-wrong-side: Organs on the wrong side
approach-repeated-infections: Repeated infections
approach-anal-anomalies: Anal anomalies
approach-pale-skin-patches: Pale skin patches
approach-lumps-and-bumps: Lumps and bumps
approach-hair-teeth-and-nails: Hair teeth and nails
approach-too-much-amniotic-fluid: Too much amniotic fluid
approach-too-little-amniotic-fluid: Too little amniotic fluid
approach-large-fetal-ventricles: Large fetal ventricles
approach-fetal-heart-defects: Fetal heart defects
approach-bright-fetal-bowel: Bright fetal bowel
approach-bright-fetal-kidneys: Bright fetal kidneys
approach-blocked-fetal-bladder: Blocked fetal bladder
approach-older-parents: Older parents
approach-early-ovarian-insufficiency: Early ovarian insufficiency
approach-chickenpox-in-pregnancy: Chickenpox in pregnancy
approach-exposure-in-pregnancy: Exposure in pregnancy
approach-unusual-facial-features: Unusual facial features
approach-short-limbs-or-skeletal-dysplasia: Short limbs or skeletal dysplasia
approach-cafe-au-lait-patches: Café-au-lait patches
approach-collapsed-newborn: Collapsed newborn
missing-teeth-and-oligodontia: Missing teeth and oligodontia
extra-teeth: Extra teeth
kidney-agenesis-and-urinary-tract-anomalies: Kidney agenesis and urinary tract anomalies
nephrocalcinosis-and-kidney-stones: Nephrocalcinosis and kidney stones
other-bent-bone-disorders: Other bent bone disorders
`.trim().split('\n').map(l => { const i = l.indexOf(':'); return [l.slice(0, i), l.slice(i + 1).split(';').map(s => s.trim()).filter(Boolean)]; }).filter(x => x[1].length);
