// Cancer genetics pilot content. See README.md for the format.
// SBA options: the FIRST option is always the correct one; the site shuffles them.
// Dates: "checked" is when sources were last checked. "reviewed" stays null until a named clinician approves the topic.
const REFS = {
  ngtd: ['National Genomic Test Directory criteria v9.2 (Nov 2026)', 'https://www.england.nhs.uk/wp-content/uploads/2018/08/rare-and-inherited-disease-eligibility-criteria-v9.2.pdf'],
  ng241: ['NICE NG241: ovarian cancer risk (some ages differ from UKCGG)', 'https://www.nice.org.uk/guidance/ng241/chapter/recommendations'],
  cg164: ['NICE CG164: familial breast cancer', 'https://www.nice.org.uk/guidance/cg164'],
  brca1: ['UKCGG BRCA1 guideline', 'https://www.ukcgg.org/media/12847/ukcgg_brca1_guideline_v2pt2-2025.pdf'],
  brca2: ['UKCGG BRCA2 guideline', 'https://www.ukcgg.org/media/12848/ukcgg_brca2_guideline_v2pt2-2025.pdf'],
  palb2: ['UKCGG PALB2 guideline', 'https://www.ukcgg.org/media/12665/ukcgg_palb2_guideline_v2_31032023.pdf'],
  chek2: ['UKCGG CHEK2 guideline', 'https://www.ukcgg.org/media/12726/ukcgg_chek2_guideline_version-2_feb-2025.pdf'],
  atm: ['UKCGG ATM guideline', 'https://www.ukcgg.org/media/12728/ukcgg_atm_guideline_version-1_feb-2025.pdf'],
  rad51c: ['UKCGG RAD51C guideline', 'https://www.ukcgg.org/media/12647/ukcgg_rad51c_guideline_v1_13122022.pdf'],
  rad51d: ['UKCGG RAD51D guideline', 'https://www.ukcgg.org/media/12648/ukcgg_rad51d_guideline_v1_13122022.pdf'],
  brip1: ['UKCGG BRIP1 guideline', 'https://www.ukcgg.org/media/12630/ukcgg_brip1_guideline_v2_31032023.pdf'],
  kuch: ['Kuchenbaecker 2017: BRCA1/2 cancer risks (JAMA)', 'https://doi.org/10.1001/jama.2017.7112'],
  mlh1: ['UKCGG MLH1 guideline', 'https://www.ukcgg.org/media/12839/mlh1-guidelines-v5_final.pdf'],
  msh2: ['UKCGG MSH2 guideline', 'https://www.ukcgg.org/media/12840/msh2-guidelines-v5_final.pdf'],
  msh6: ['UKCGG MSH6 guideline', 'https://www.ukcgg.org/media/12841/msh6-guidelines-v5_final.pdf'],
  pms2: ['UKCGG PMS2 guideline', 'https://www.ukcgg.org/media/12842/pms2-guidelines-v5_final.pdf'],
  plsd: ['Prospective Lynch Syndrome Database, risks to 75 (Bowel 2018)', 'https://pubmed.ncbi.nlm.nih.gov/28754778/'],
  capp3: ['CaPP3 trial: aspirin dose in Lynch syndrome (2026)', 'https://doi.org/10.1016/S2468-1253(26)00114-7'],
  dg27: ['NICE DG27: testing colorectal cancers for Lynch syndrome', 'https://www.nice.org.uk/guidance/dg27'],
  apc: ['UKCGG APC guideline', 'https://www.ukcgg.org/media/12625/ukcgg_apc_guideline_v1_15092023.pdf'],
  smad4: ['UKCGG SMAD4 guideline', 'https://www.ukcgg.org/media/12643/ukcgg_smad4_guideline_v1_15092023.pdf'],
  bsg: ['BSG/ACPGBI/UKCGG hereditary colorectal cancer guideline', 'https://www.ukcgg.org/media/11962/guidelines-for-the-management-of-hereditary-colorectal-cancerfull_.pdf'],
  tp53: ['UKCGG TP53 guideline', 'https://www.ukcgg.org/media/12649/ukcgg_tp53_guideline_v1_26012024.pdf'],
  tp53c: ['UKCGG consensus on TP53 carriers (J Med Genet)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7848057'],
  pten: ['UKCGG PTEN guideline', 'https://www.ukcgg.org/media/12988/ukcgg_pten_guideline_v1_26012024.pdf'],
  vhl: ['UKCGG VHL guideline', 'https://www.ukcgg.org/media/12650/ukcgg_vhl_guideline_v1_16082024.pdf'],
  sdhb: ['UKCGG SDHB guideline', 'https://www.ukcgg.org/media/12816/sdhb_version-1_june-2025.pdf'],
  sdhd: ['UKCGG SDHD guideline', 'https://www.ukcgg.org/media/12818/sdhd_version-1_june-2025.pdf'],
  fh: ['UKCGG FH guideline', 'https://www.ukcgg.org/media/12634/ukcgg_fh_guideline_v1_24012023.pdf'],
  flcn: ['UKCGG FLCN guideline', 'https://www.ukcgg.org/media/12801/final-version-for-website-ukcgg_flcn-version-for-cancer-leads.pdf'],
  nf2: ['Updated NF2 and schwannomatosis criteria (2022)', 'https://pubmed.ncbi.nlm.nih.gov/35674741/'],
  hol: ['SIOP Europe Wilms tumour surveillance (2021)', 'https://doi.org/10.1016/j.ejca.2021.05.014'],
  aacrbws: ['AACR surveillance for Wilms tumour (2017)', 'https://pubmed.ncbi.nlm.nih.gov/28674120/'],
  canvar: ['CanVar-UK: cancer variant evidence', 'https://canvaruk.org/'],
  g_brca: ['GeneReviews: BRCA1 and BRCA2', 'https://www.ncbi.nlm.nih.gov/books/NBK1247/'],
  g_lynch: ['GeneReviews: Lynch syndrome', 'https://www.ncbi.nlm.nih.gov/books/NBK1211/'],
  g_apc: ['GeneReviews: APC-associated polyposis', 'https://www.ncbi.nlm.nih.gov/books/NBK1345/'],
  g_map: ['GeneReviews: MUTYH polyposis', 'https://www.ncbi.nlm.nih.gov/books/NBK107219/'],
  g_pjs: ['GeneReviews: Peutz-Jeghers syndrome', 'https://www.ncbi.nlm.nih.gov/books/NBK1266/'],
  g_lfs: ['GeneReviews: Li-Fraumeni syndrome', 'https://www.ncbi.nlm.nih.gov/books/NBK1311/'],
  g_pten: ['GeneReviews: PTEN hamartoma tumour syndrome', 'https://www.ncbi.nlm.nih.gov/books/NBK1488/'],
  g_men1: ['GeneReviews: MEN1', 'https://www.ncbi.nlm.nih.gov/books/NBK1538/'],
  g_men2: ['GeneReviews: MEN2', 'https://www.ncbi.nlm.nih.gov/books/NBK1257/'],
  g_vhl: ['GeneReviews: Von Hippel-Lindau syndrome', 'https://www.ncbi.nlm.nih.gov/books/NBK1463/'],
  g_pgl: ['GeneReviews: hereditary paraganglioma', 'https://www.ncbi.nlm.nih.gov/books/NBK1548/'],
  g_gorlin: ['GeneReviews: Gorlin syndrome', 'https://www.ncbi.nlm.nih.gov/books/NBK1151/'],
  g_nf2: ['GeneReviews: NF2-related schwannomatosis', 'https://www.ncbi.nlm.nih.gov/books/NBK1201/'],
  g_wilms: ['GeneReviews: Wilms tumour predisposition', 'https://www.ncbi.nlm.nih.gov/books/NBK1294/'],
  g_wt1: ['GeneReviews: WT1 disorder', 'https://www.ncbi.nlm.nih.gov/books/NBK556455/']
};

const TOPICS = [
  { id: 'brca', area: 'cancer', name: 'Breast and ovarian', genes: 'BRCA1, BRCA2, PALB2, ATM, CHEK2', codes: ['R208', 'R207', 'R444', 'R430'], checked: '2026-12-27', reviewed: null,
    points: [
      ['Risks', 'Breast cancer risk to 80 is about 72% for BRCA1 and 69% for BRCA2. Ovarian risk is about 44% and 17%.'],
      ['Pathology', 'BRCA1 tumours are often triple negative. BRCA2 tumours are more often oestrogen receptor positive.'],
      ['Who to test', 'R208 covers breast cancer under 40, triple negative under 60, bilateral with onset under 60, any male breast cancer, and a CanRisk score of 10% or more. With Ashkenazi Jewish ancestry, or a grandparent from Westray or Whalsay, breast cancer at any age is enough.'],
      ['Breast screening', 'BRCA1, BRCA2 and PALB2 carriers join the NHS very high risk programme: annual MRI from 25, with mammography added from 40.'],
      ['Ovarian surgery', 'UKCGG: discuss once family is complete. Not before 35 to 40 for BRCA1, or 40 to 45 for BRCA2. For RAD51C, RAD51D and PALB2, consider from 50 if lifetime risk is 5% or more. For BRIP1, consider at 50.'],
      ['Ovarian screening', 'UKCGG does not recommend it. Surgery is the effective way to lower risk.'],
      ['Moderate-risk genes', 'For most ATM and CHEK2 carriers, screening follows a personalised CanRisk estimate, not the gene result alone.']
    ],
    trap: 'A negative result in an unaffected woman does not exclude a variant in the family. Test an affected relative first wherever possible.',
    refs: ['brca1', 'brca2', 'palb2', 'atm', 'chek2', 'rad51c', 'rad51d', 'brip1', 'cg164', 'ng241', 'kuch', 'g_brca'] },
  { id: 'lynch', area: 'cancer', name: 'Lynch syndrome', genes: 'MLH1, MSH2, MSH6, PMS2, EPCAM', codes: ['R210'], checked: '2026-12-27', reviewed: null,
    points: [
      ['Start with the tumour', 'All new colorectal and endometrial cancers should have mismatch repair testing by IHC or MSI.'],
      ['Read the IHC', 'MLH1 and PMS2 are lost together in MLH1 disease. MSH2 and MSH6 are lost together in MSH2 disease. Isolated MSH6 or PMS2 loss points to that gene.'],
      ['Exclude sporadic loss', 'MLH1 loss with a BRAF V600E variant or MLH1 promoter hypermethylation is usually sporadic.'],
      ['Risks to 75', 'UKCGG figures. Colorectal (men, women): MLH1 56%, 48%; MSH2 56%, 43%; MSH6 16 to 17%. Endometrial: MLH1 37%, MSH2 44%, MSH6 46%. PMS2 risks are lower.'],
      ['Colonoscopy', 'Every two years, from 25 for MLH1 and MSH2, and from 35 for MSH6 and PMS2, until 75.'],
      ['Other measures', 'Aspirin from 20 (MLH1, MSH2) or 30 (MSH6, PMS2), after H. pylori testing: 75 mg daily; consider 150 mg if BMI is 30 or more. Discuss hysterectomy with BSO for MLH1, MSH2 and MSH6, not before 35 to 40. For PMS2, discuss hysterectomy after the menopause.']
    ],
    trap: 'Two carriers of variants in the same mismatch repair gene have a 1 in 4 chance of a child with constitutional mismatch repair deficiency.',
    refs: ['mlh1', 'msh2', 'msh6', 'pms2', 'dg27', 'capp3', 'bsg', 'plsd', 'g_lynch'] },
  { id: 'polyposis', area: 'cancer', name: 'Polyposis', genes: 'APC, MUTYH, STK11, SMAD4, BMPR1A', codes: ['R211', 'R414', 'R212'], checked: '2026-12-27', reviewed: null,
    points: [
      ['FAP', 'Autosomal dominant, APC. Hundreds to thousands of adenomas. About 20 to 25% of cases are de novo variants.'],
      ['Clues outside the bowel', 'CHRPE, osteomas, desmoid tumours, dental anomalies, hepatoblastoma and cribriform-morular thyroid cancer.'],
      ['MAP', 'Autosomal recessive, biallelic MUTYH. Siblings carry the main risk, not parents or children.'],
      ['Peutz-Jeghers', 'STK11. Mucocutaneous pigmentation, hamartomas and intussusception. Start gastrointestinal surveillance at 8.'],
      ['Juvenile polyposis', 'SMAD4 or BMPR1A. SMAD4 also causes hereditary haemorrhagic telangiectasia, so look for AVMs.'],
      ['FAP surveillance', 'Colonoscopy from 12 to 14 and upper GI endoscopy from 25.']
    ],
    trap: 'One MUTYH variant does not cause polyposis. UK guidance does not recommend extra colonoscopy for monoallelic carriers.',
    refs: ['apc', 'smad4', 'bsg', 'g_apc', 'g_map', 'g_pjs'] },
  { id: 'lfs', area: 'cancer', name: 'Li-Fraumeni syndrome', genes: 'TP53', codes: ['R216'], checked: '2026-12-27', reviewed: null,
    points: [
      ['Core tumours', 'Sarcoma, premenopausal breast cancer, brain tumours and adrenocortical carcinoma.'],
      ['Test on one tumour', 'Adrenocortical or choroid plexus cancer at any age, breast cancer at 30 or under, or HER2 positive breast cancer at 35 or under.'],
      ['Children', 'Abdominal ultrasound every 3 to 4 months from birth to 18, with clinical examination.'],
      ['All ages', 'Annual whole-body MRI and annual brain MRI from birth.'],
      ['Breast', 'Annual MRI from 20 to 70, without mammography. Discuss risk-reducing mastectomy from 20.'],
      ['Treatment', 'Avoid radiotherapy where there is a safe alternative, because of radiation-induced cancers.']
    ],
    trap: 'A low-level TP53 variant in blood may be clonal haematopoiesis, not inherited. Check another tissue before calling it Li-Fraumeni syndrome.',
    refs: ['tp53', 'tp53c', 'g_lfs'] },
  { id: 'pten', area: 'cancer', name: 'PTEN hamartoma syndrome', genes: 'PTEN', codes: ['R213'], checked: '2026-12-27', reviewed: null,
    points: [
      ['Spectrum', 'Includes Cowden and Bannayan-Riley-Ruvalcaba syndromes.'],
      ['Measure the head', 'Macrocephaly is the most useful sign. Look for trichilemmomas, oral papillomas and acral keratoses.'],
      ['Cancers', 'Breast, thyroid (non-medullary), endometrial, renal and colorectal.'],
      ['Child presentation', 'Macrocephaly with autism or developmental delay.'],
      ['Thyroid and breast', 'Annual thyroid ultrasound from 18. Very high risk breast programme from 30.'],
      ['Kidney and bowel', 'Renal ultrasound every two years from 40. Baseline colonoscopy at 35 to 40.']
    ],
    trap: 'Lhermitte-Duclos disease in an adult is enough on its own to test PTEN.',
    refs: ['pten', 'g_pten'] },
  { id: 'men', area: 'cancer', name: 'Endocrine neoplasia', genes: 'MEN1, RET', codes: ['R217', 'R218'], checked: '2026-12-27', reviewed: null,
    points: [
      ['MEN1', 'Parathyroid, pituitary and pancreatic neuroendocrine tumours. Hyperparathyroidism is usually first.'],
      ['MEN2A', 'Medullary thyroid cancer, phaeochromocytoma and hyperparathyroidism.'],
      ['MEN2B', 'Early medullary thyroid cancer, phaeochromocytoma, mucosal neuromas and marfanoid build. No hyperparathyroidism.'],
      ['Mechanism', 'MEN1 is a tumour suppressor. MEN2 is due to activating RET variants.'],
      ['Genotype guides surgery', 'RET codon 918 is highest risk, and codon 634 is high risk. Timing of thyroidectomy follows the codon.'],
      ['Test on one tumour', 'Any medullary thyroid cancer, at any age, qualifies for RET testing.']
    ],
    trap: 'Exclude phaeochromocytoma before any surgery in MEN2. Operating on an unrecognised one can be fatal.',
    refs: ['g_men1', 'g_men2'] },
  { id: 'renal', area: 'cancer', name: 'VHL, phaeo and renal', genes: 'VHL, SDHx, FH, FLCN', codes: ['R225', 'R223', 'R224'], checked: '2026-12-27', reviewed: null,
    points: [
      ['VHL', 'Haemangioblastomas, retinal angiomas, clear cell renal cancer, phaeochromocytoma and pancreatic lesions.'],
      ['VHL surveillance', 'Eyes yearly from 5, metanephrines yearly from 10, abdominal imaging yearly from 11, brain and spine MRI every three years from 16.'],
      ['SDHB', 'Paragangliomas often outside the adrenal, with a higher chance of metastasis.'],
      ['SDHD', 'Tumours occur almost only when the variant is inherited from the father.'],
      ['FH', 'Skin and uterine leiomyomas with aggressive renal cancer. Annual renal MRI from 10.'],
      ['FLCN', 'Birt-Hogg-Dube syndrome: fibrofolliculomas, pulmonary cysts, pneumothorax and renal tumours.']
    ],
    trap: 'A man who inherits an SDHD variant from his mother is at low risk himself. His children are at high risk if they inherit it from him.',
    refs: ['vhl', 'sdhb', 'sdhd', 'fh', 'flcn', 'g_vhl', 'g_pgl'] },
  { id: 'gorlin', area: 'cancer', name: 'Gorlin, NF2 and Wilms', genes: 'PTCH1, SUFU, NF2, WT1', codes: ['R214', 'R221'], checked: '2026-12-27', reviewed: null,
    points: [
      ['Gorlin syndrome', 'Early basal cell carcinomas, jaw keratocysts, palmar pits and falx calcification.'],
      ['PTCH1 or SUFU', 'Medulloblastoma risk is much higher with SUFU. Brain MRI in early childhood is advised for SUFU, not routinely for PTCH1.'],
      ['NF2 has a new name', 'Now NF2-related schwannomatosis. Bilateral vestibular schwannomas are enough for diagnosis.'],
      ['Mosaicism', 'Common in people with new NF2 variants, so a negative blood test does not exclude it.'],
      ['WT1', 'WAGR is an 11p13 deletion including PAX6. Denys-Drash has nephropathy, genital differences and Wilms tumour.'],
      ['Wilms surveillance', 'Renal ultrasound every 3 months until the 7th birthday in WT1 disorders and higher-risk Beckwith-Wiedemann syndrome.']
    ],
    trap: 'Avoid radiotherapy in Gorlin syndrome where possible: basal cell carcinomas appear in the field.',
    refs: ['g_gorlin', 'nf2', 'g_nf2', 'hol', 'aacrbws', 'g_wilms', 'g_wt1'] },
  { id: 'testing', area: 'cancer', name: 'Tests and variants', genes: 'Choosing and reading a test', codes: ['R240', 'R242'], checked: '2026-12-27', reviewed: null,
    points: [
      ['Who first?', 'Test the affected relative most likely to carry a variant. It makes a negative result in others meaningful.'],
      ['Diagnostic or predictive', 'R240 tests an affected person for a known family variant. R242 is predictive testing in an unaffected relative.'],
      ['Classification', 'Pathogenic, likely pathogenic, uncertain significance (VUS), likely benign, benign.'],
      ['Points', 'Supporting 1, moderate 2, strong 4, very strong 8. Likely pathogenic is 6 to 9 and pathogenic is 10 or more.'],
      ['Act on 4 and 5', 'Do not use a VUS for predictive testing or to change management.'],
      ['Tumour findings', 'A variant found only in a tumour needs a germline test before relatives are offered testing.']
    ],
    trap: 'A true negative needs a known family variant. Without one, a negative result is uninformative.',
    refs: ['ngtd', 'canvar'] }
];

const SBA = [
  // From the UK consensus papers
  { id: 'tst-c1', t: 'testing', q: 'Tumour testing of a lung cancer reports four variants, each likely pathogenic at 45% allele fraction. Which one should have germline follow-up whatever the tumour type?', o: [
    ['PALB2', 'It is in the top UK tier, with BRCA1, BRCA2, MLH1, MSH2, MSH6, RAD51C, RAD51D and BRIP1.'],
    ['TP53', 'Usually acquired, even at a high fraction. Follow up only with strong clinical suspicion.'],
    ['APC', 'Usually acquired. A polyposis history would change this.'],
    ['RB1', 'Usually acquired in adult cancers.'],
    ['PTEN', 'Usually acquired. Macrocephaly and cutaneous signs would change this.']], r: ['ngtd'] },
  { id: 'lyn-c1', t: 'lynch', q: 'A pancreatic cancer is mismatch repair deficient. What is the next step in the 2026 UK consensus?', o: [
    ['Germline mismatch repair gene testing', 'Lynch syndrome is found in about 14%, above the 10% line.'],
    ['MLH1 promoter methylation testing', 'This comes first for bowel, uterus and gastric cancers.'],
    ['BRAF V600E testing', 'This is a stand-in for methylation in colorectal cancer only.'],
    ['Tumour sequencing for two acquired variants', 'This is considered only after a clear germline test, and rarely outside colorectal cancer.'],
    ['No further testing', 'This would miss treatable families.']], r: ['ngtd'] },
  // Breast and ovarian
  { id: 'brca-1', t: 'brca', q: 'A 44-year-old woman has ER-positive breast cancer. Her sister had breast cancer at 42. Nobody else is affected. What is the best next step?', o: [
    ['Offer her R208 panel testing', 'She was diagnosed under 45 and has a first-degree relative diagnosed under 45, which meets R208.'],
    ['Offer testing only if CanRisk is over 10%', 'A 10% score is a separate route into R208. She already qualifies on age and family history.'],
    ['Offer testing only if triple negative', 'Triple negative disease under 60 is another criterion, but it is not required here.'],
    ['Offer TP53 testing under R216', 'Two breast cancers alone do not meet Li-Fraumeni criteria, and neither was at 30 or under.'],
    ['Reassure her and offer no testing', 'This would miss a woman who meets current criteria.']], r: ['ngtd'] },
  { id: 'brca-2', t: 'brca', q: 'A 36-year-old BRCA2 carrier has completed her family and asks when she can have risk-reducing surgery on her ovaries. What does UKCGG advise?', o: [
    ['Salpingo-oophorectomy, not before 40 to 45', 'Ovarian cancer starts later with BRCA2 than BRCA1, so surgery can wait.'],
    ['Salpingo-oophorectomy, not before 35 to 40', 'This is the BRCA1 age.'],
    ['Salpingo-oophorectomy, not before 50 to 55', 'Surgery from about 50 is considered for RAD51C, RAD51D, PALB2 and BRIP1.'],
    ['Hysterectomy with oophorectomy, from 35 to 40', 'This is discussed for MLH1, MSH2 and MSH6. Hysterectomy is not routine for BRCA2.'],
    ['Regular CA125 tests in place of surgery', 'UKCGG does not recommend ovarian screening. It does not lower risk.']], r: ['brca2'] },
  { id: 'brca-3', t: 'brca', q: 'An unaffected 38-year-old has a mother alive with breast cancer at 48 (Manchester score 22). She asks for a BRCA test. What should be offered first?', o: [
    ['Testing for her mother', 'A living affected relative should be tested first. Only then can a negative result in the daughter be interpreted.'],
    ['Panel testing for the daughter', 'Unaffected testing needs there to be no living affected relative available.'],
    ['Testing of the mother’s tumour block', 'Tumour tissue is used when the affected relative has died and no blood is stored.'],
    ['Predictive testing under R242', 'Predictive testing needs a known family variant, and none has been found.'],
    ['No test, with annual mammography', 'Screening depends on assessed risk, and the mother qualifies on score.']], r: ['ngtd'] },
  { id: 'brca-4', t: 'brca', q: 'A 27-year-old woman is found to carry a familial PALB2 pathogenic variant. What breast screening should she be offered now?', o: [
    ['Annual MRI in the very high risk programme', 'PALB2 carriers join the NHS very high risk programme from 25, with MRI alone until 40.'],
    ['Annual mammography from now until age 50', 'MRI is used before 40. Mammography is added from 40.'],
    ['Screening decided by CanRisk score alone', 'That is the approach for most ATM and CHEK2 carriers. PALB2 qualifies without it.'],
    ['No screening until she reaches 40', 'She would miss 13 years of recommended MRI.'],
    ['Annual breast ultrasound until age 30', 'Ultrasound is not the programme’s routine screening test.']], r: ['palb2'] },
  { id: 'brca-5', t: 'brca', q: 'A man carries a BRCA2 pathogenic variant. He is 42 and well. Which surveillance is recommended for him?', o: [
    ['Annual PSA from 40', 'UKCGG advises annual PSA from 40 for BRCA2, with referral if it is over 3.0 ng/ml. A national programme, every 2 years from 45 to 61 for men who also have a family history, is expected from 2027.'],
    ['Annual breast MRI from 40', 'Men with BRCA2 variants should be breast aware. They are not in the MRI programme.'],
    ['Annual pancreatic MRI from 40', 'Pancreatic surveillance is offered through research, such as EUROPAC, usually with a family history.'],
    ['Colonoscopy every two years', 'BRCA2 does not carry Lynch-type colonoscopy advice.'],
    ['No checks before the age of 50', 'He would miss the recommended start of PSA testing at 40.']], r: ['brca2'] },
  // Lynch
  { id: 'lynch-1', t: 'lynch', q: 'A 71-year-old woman has a colon cancer with loss of MLH1 and PMS2. BRAF V600E is present. What does this most likely mean?', o: [
    ['Sporadic mismatch repair deficiency', 'BRAF V600E with MLH1 loss strongly suggests acquired MLH1 promoter methylation.'],
    ['Lynch syndrome due to MLH1', 'Germline MLH1 disease is unlikely when BRAF V600E is present.'],
    ['Lynch syndrome due to PMS2', 'PMS2 disease usually shows isolated PMS2 loss. PMS2 is lost here because it needs MLH1 for stability.'],
    ['Constitutional mismatch repair deficiency', 'This presents in childhood or early adult life, often with café-au-lait macules.'],
    ['A germline BRAF pathogenic variant', 'Tumour BRAF V600E is a somatic event. Germline BRAF variants cause RASopathies.']], r: ['ngtd', 'dg27'] },
  { id: 'lynch-2', t: 'lynch', q: 'A 49-year-old has endometrial cancer with loss of MSH2 and MSH6. Sequencing of MSH2 and MSH6 is normal. Which germline cause is most important to exclude?', o: [
    ['A deletion at the 3′ end of EPCAM', 'It causes read-through and silences the neighbouring MSH2 gene, so sequencing of MSH2 can look normal.'],
    ['An MLH1 promoter methylation change', 'This would cause loss of MLH1 and PMS2.'],
    ['A PMS2 whole-gene deletion', 'This would cause isolated PMS2 loss.'],
    ['A single MUTYH pathogenic variant', 'Monoallelic MUTYH does not explain MSH2 loss.'],
    ['A truncating variant in BRCA2', 'BRCA2 variants do not cause mismatch repair deficiency.']], r: ['g_lynch'] },
  { id: 'lynch-3', t: 'lynch', q: 'A healthy 26-year-old man has a familial MSH6 pathogenic variant. When should colonoscopic surveillance start?', o: [
    ['At 35, every two years', 'UK guidance starts at 35 for MSH6 and PMS2.'],
    ['At 25, every two years', 'This is the starting age for MLH1 and MSH2.'],
    ['At 30, every five years', 'Neither the age nor the interval matches Lynch guidance.'],
    ['At 40, every five years', 'This is too late and too infrequent for an MSH6 carrier.'],
    ['At 50, as part of national screening', 'Population colorectal screening alone is not enough for an MSH6 carrier.']], r: ['msh6'] },
  { id: 'lynch-4', t: 'lynch', q: 'A 4-year-old has a high-grade glioma and several café-au-lait macules. NF1 testing is normal. The parents are first cousins. What is the most likely mechanism?', o: [
    ['Biallelic germline variants in PMS2', 'This is constitutional mismatch repair deficiency. PMS2 is the gene most often involved, and it can look like NF1.'],
    ['A heterozygous germline MSH2 variant', 'One variant causes Lynch syndrome, with adult-onset cancers.'],
    ['A heterozygous germline SPRED1 variant', 'Legius syndrome explains the patches, but not a high-grade glioma.'],
    ['Biallelic germline variants in MUTYH', 'This causes adult polyposis, not childhood glioma with café-au-lait macules.'],
    ['A mosaic somatic variant in GNAS', 'McCune-Albright syndrome does not typically cause high-grade glioma.']], r: ['g_lynch'] },
  { id: 'lynch-5', t: 'lynch', q: 'Which gene carries a markedly raised endometrial cancer risk with a much lower colorectal risk than MLH1?', o: [
    ['MSH6', 'Risks to 75 are about 46% for endometrial and 16 to 17% for colorectal cancer.'],
    ['MSH2', 'MSH2 carries high risks of both, about 44% for endometrial and 43% for colorectal cancer in women.'],
    ['EPCAM', 'Deletions confined to EPCAM give a high colorectal risk and a lower endometrial risk.'],
    ['APC', 'APC causes polyposis, with very high colorectal cancer risk.'],
    ['CDH1', 'CDH1 is linked to diffuse gastric and lobular breast cancer.']], r: ['plsd'] },
  // Polyposis
  { id: 'poly-1', t: 'polyposis', q: 'A 47-year-old man has 40 colonic adenomas. His parents had normal colonoscopies, and his brother has 25 adenomas. Which diagnosis fits best?', o: [
    ['MUTYH-associated polyposis', 'Affected siblings with unaffected parents suggest recessive inheritance, and the polyp number fits.'],
    ['Classic familial adenomatous polyposis', 'Classic FAP has hundreds of adenomas from the teens, usually with an affected parent.'],
    ['Peutz-Jeghers syndrome', 'This gives hamartomas with mucocutaneous pigmentation, not adenomas.'],
    ['Juvenile polyposis syndrome', 'The polyps would be hamartomatous.'],
    ['Lynch syndrome due to PMS2', 'Lynch syndrome does not usually cause this many adenomas.']], r: ['g_map', 'bsg'] },
  { id: 'poly-2', t: 'polyposis', q: 'A 12-year-old with juvenile polyps and a SMAD4 variant has recurrent epistaxis. What should be assessed next?', o: [
    ['Pulmonary arteriovenous malformations', 'SMAD4 variants cause juvenile polyposis with HHT. Silent pulmonary AVMs can cause stroke or abscess.'],
    ['Phaeochromocytoma', 'This is not a feature of SMAD4 disease.'],
    ['Retinal haemangioblastoma', 'This suggests VHL.'],
    ['Factor VIII deficiency', 'HHT explains the epistaxis and polyps with one diagnosis.'],
    ['Medullary thyroid cancer', 'This suggests a RET variant.']], r: ['smad4'] },
  { id: 'poly-3', t: 'polyposis', q: 'A child of a man with a known APC pathogenic variant is found to carry it. When does UK guidance advise starting colonoscopy?', o: [
    ['Between 12 and 14', 'UK guidance starts at 12 to 14, or earlier with symptoms, then every one to three years by polyp burden.'],
    ['Between 5 and 7', 'This is earlier than advised for a child with no symptoms.'],
    ['Between 18 and 20', 'This is the age for MUTYH-associated polyposis.'],
    ['Between 25 and 27', 'This is the age for MLH1 and MSH2, and for upper GI endoscopy in FAP.'],
    ['Between 35 and 37', 'Untreated classic FAP carries a very high cancer risk by this age.']], r: ['apc', 'bsg'] },
  { id: 'poly-4', t: 'polyposis', q: 'A well 6-year-old has dark macules on the lips and buccal mucosa. Her father has a pathogenic STK11 variant. What gastrointestinal surveillance should be planned?', o: [
    ['Endoscopy and small bowel imaging from 8', 'This is Peutz-Jeghers syndrome. Surveillance starts at 8, or earlier with symptoms.'],
    ['Colonoscopy alone starting from age 25', 'This misses the small bowel, where childhood complications occur.'],
    ['Upper GI endoscopy alone from age 18', 'This is too late and does not cover the small bowel.'],
    ['No gastrointestinal surveillance during childhood', 'Small bowel polyps can cause intussusception in childhood.'],
    ['Prophylactic colectomy during the teenage years', 'This is not how Peutz-Jeghers syndrome is managed.']], r: ['bsg', 'g_pjs'] },
  // LFS
  { id: 'lfs-1', t: 'lfs', q: 'A 3-year-old has an adrenocortical carcinoma. There is no family history of cancer. What is the best genetic test?', o: [
    ['TP53 testing now', 'Adrenocortical cancer at any age meets R216. De novo variants and mild family histories are common.'],
    ['TP53 only with a second tumour', 'One adrenocortical cancer is enough.'],
    ['TP53 only if a parent has cancer', 'Family history is not required.'],
    ['RET testing before TP53', 'RET is linked to medullary thyroid cancer and phaeochromocytoma of the medulla.'],
    ['Storage of DNA without testing', 'The result would change this child’s care now.']], r: ['ngtd'] },
  { id: 'lfs-2', t: 'lfs', q: 'Which investigation is part of UK surveillance for an adult woman of 35 with a pathogenic TP53 variant?', o: [
    ['Annual whole-body MRI', 'Annual whole-body MRI is recommended from birth and through adult life.'],
    ['Annual mammography', 'Breast MRI is used, without mammography, to avoid radiation.'],
    ['Annual CT of chest and abdomen', 'CT adds avoidable radiation.'],
    ['Three-monthly abdominal ultrasound', 'This is for adrenocortical cancer in children, to 18.'],
    ['Routine upper GI endoscopy', 'This is not advised routinely. A one-off H. pylori test is.']], r: ['tp53', 'tp53c'] },
  { id: 'lfs-3', t: 'lfs', q: 'A 68-year-old woman has a TP53 variant at 12% allele fraction in blood on a cancer panel. She has had chemotherapy. What is the most likely explanation?', o: [
    ['Clonal haematopoiesis', 'A low fraction in an older person after chemotherapy suggests an acquired blood clone. Test another tissue, such as cultured fibroblasts.'],
    ['Germline Li-Fraumeni syndrome', 'An inherited heterozygous variant should be near 50%.'],
    ['Homozygous germline inheritance', 'This would be near 100%.'],
    ['Contamination by placental DNA', 'This is not relevant at 68.'],
    ['Uniparental disomy of chromosome 17', 'Constitutional disomy would not give a 12% fraction.']], r: ['g_lfs'] },
  { id: 'lfs-4', t: 'lfs', q: 'A 29-year-old with breast cancer has an R216 test showing a pathogenic TP53 variant before surgery. How does this most affect treatment planning?', o: [
    ['Mastectomy may be preferred, to avoid radiotherapy', 'Radiotherapy can cause second cancers in TP53 carriers, so avoid it where it is safe to do so.'],
    ['Radiotherapy should be given at a higher dose', 'This would increase the risk of radiation-induced cancer.'],
    ['Surgery should be replaced by breast MRI every year', 'MRI is surveillance, not treatment.'],
    ['Platinum chemotherapy becomes mandatory', 'TP53 status alone does not require platinum treatment.'],
    ['The result should not alter her treatment', 'It has direct bearing on surgery and radiotherapy choices.']], r: ['tp53'] },
  // PTEN
  { id: 'pten-1', t: 'pten', q: 'A 41-year-old woman with breast cancer has a head circumference of 61 cm, facial papules and a multinodular goitre. Which gene is most likely?', o: [
    ['PTEN', 'Macrocephaly with skin papules, breast cancer and thyroid disease fits PTEN hamartoma tumour syndrome.'],
    ['TP53', 'Li-Fraumeni syndrome does not cause macrocephaly or trichilemmomas.'],
    ['STK11', 'Peutz-Jeghers syndrome causes pigmented macules and hamartomas.'],
    ['FLCN', 'Facial fibrofolliculomas occur, but with pulmonary cysts and renal tumours.'],
    ['CDH1', 'CDH1 is linked to lobular breast and diffuse gastric cancer, without macrocephaly.']], r: ['pten'] },
  { id: 'pten-2', t: 'pten', q: 'Which surveillance is recommended from 18 for a person with a pathogenic PTEN variant?', o: [
    ['Annual thyroid ultrasound', 'UK guidance starts at 18, or earlier with a family history of thyroid cancer under 16.'],
    ['Annual brain MRI', 'Brain MRI is only for symptoms suggesting Lhermitte-Duclos disease.'],
    ['Two-yearly colonoscopy', 'A baseline colonoscopy is advised at 35 to 40.'],
    ['Annual renal ultrasound', 'Renal ultrasound is every two years from 40.'],
    ['Annual endometrial biopsy', 'Endometrial surveillance is not routine outside research.']], r: ['pten'] },
  { id: 'pten-3', t: 'pten', q: 'A 5-year-old boy has autism, a head circumference more than 4 SD above the mean and freckling of the penis. What is the most useful gene test?', o: [
    ['PTEN', 'Penile freckling and marked macrocephaly are classic for PTEN disease in a boy with autism.'],
    ['FMR1', 'Fragile X may cause macrocephaly, but not to this degree or with penile freckling.'],
    ['NSD1', 'Sotos syndrome causes overgrowth with a typical face, without penile freckling.'],
    ['NF1', 'NF1 freckling is in the axillae and groin, with café-au-lait macules.'],
    ['MECP2', 'MECP2 duplication and Rett syndrome do not fit this picture.']], r: ['g_pten'] },
  // MEN
  { id: 'men-1', t: 'men', q: 'A baby has a pathogenic RET variant at codon 918. Which feature would NOT be expected in this condition?', o: [
    ['Primary hyperparathyroidism', 'This occurs in MEN2A. Codon 918 causes MEN2B, where the parathyroids are spared.'],
    ['Mucosal neuromas', 'These are typical of MEN2B.'],
    ['Medullary thyroid cancer', 'This occurs very early, so thyroidectomy is advised in the first year.'],
    ['Phaeochromocytoma', 'This affects about half of people with MEN2B.'],
    ['Marfanoid body build', 'This is a recognised feature of MEN2B.']], r: ['g_men2'] },
  { id: 'men-2', t: 'men', q: 'A 28-year-old has hypercalcaemia from four-gland parathyroid disease, and a prolactinoma. What is the most likely diagnosis?', o: [
    ['MEN1', 'Multigland parathyroid disease with a pituitary tumour is typical of MEN1.'],
    ['MEN2A', 'MEN2A causes medullary thyroid cancer and phaeochromocytoma, not pituitary tumours.'],
    ['MEN2B', 'Hyperparathyroidism is not a feature.'],
    ['Hyperparathyroidism-jaw tumour syndrome', 'CDC73 disease causes jaw fibromas and parathyroid carcinoma.'],
    ['Familial hypocalciuric hypercalcaemia', 'This does not cause pituitary tumours or multigland adenomas.']], r: ['g_men1'] },
  { id: 'men-3', t: 'men', q: 'A 63-year-old has apparently sporadic medullary thyroid cancer and no family history. What should happen?', o: [
    ['Offer RET testing', 'Medullary thyroid cancer at any age meets R218, because a minority of apparently sporadic cases are inherited.'],
    ['Offer RET testing only to his children', 'Test the affected person first.'],
    ['Offer MEN1 testing', 'MEN1 does not cause medullary thyroid cancer.'],
    ['No testing, because he is over 60', 'There is no age limit.'],
    ['No testing without phaeochromocytoma', 'A second tumour is not required.']], r: ['ngtd'] },
  { id: 'men-4', t: 'men', q: 'What is the usual molecular basis of MEN2?', o: [
    ['Gain-of-function missense variants in RET', 'Activating variants switch on the receptor. RET loss of function causes Hirschsprung disease.'],
    ['Loss-of-function frameshift variants in RET', 'These cause Hirschsprung disease.'],
    ['Loss-of-function variants in MEN1', 'These cause MEN1.'],
    ['Imprinting defects on chromosome 11', 'These cause Beckwith-Wiedemann and Silver-Russell syndromes.'],
    ['Triplet repeat expansion in the RET gene', 'MEN2 is not a repeat disorder.']], r: ['g_men2'] },
  // Renal / VHL / PGL
  { id: 'ren-1', t: 'renal', q: 'A healthy woman inherited an SDHD pathogenic variant from her mother. What should she be told about her own tumour risk?', o: [
    ['Her risk is low, and routine surveillance is not advised', 'SDHD risk depends on the parent of origin. UKCGG puts risk after maternal transmission at 5% or less.'],
    ['Her risk is high, and she needs yearly checks from 10', 'This applies when the variant comes from the father.'],
    ['Her risk is zero, and so is that of her children', 'Rare tumours occur. Her children would also be at low risk, but not zero.'],
    ['Her risk is high only if she becomes pregnant', 'Pregnancy does not alter the parent-of-origin effect.'],
    ['Her risk cannot be estimated without a tumour test', 'The parent of origin already gives a useful answer.']], r: ['sdhd'] },
  { id: 'ren-2', t: 'renal', q: 'A 34-year-old man has a cerebellar haemangioblastoma. His mother had renal cancer at 45. What is the most appropriate test?', o: [
    ['VHL under R225', 'A cerebellar haemangioblastoma under 60 is enough to test VHL.'],
    ['FH under R224', 'FH disease causes leiomyomas and renal cancer, not haemangioblastoma.'],
    ['FLCN under R224', 'Birt-Hogg-Dube syndrome does not cause haemangioblastoma.'],
    ['NF2 under R221', 'NF2 disease causes schwannomas, meningiomas and ependymomas.'],
    ['TP53 under R216', 'Haemangioblastoma is not a Li-Fraumeni tumour.']], r: ['ngtd'] },
  { id: 'ren-3', t: 'renal', q: 'A 38-year-old has fibrous facial papules, a previous pneumothorax and bilateral renal tumours. Which gene is most likely?', o: [
    ['FLCN', 'Fibrofolliculomas, pneumothorax and renal tumours make up Birt-Hogg-Dube syndrome.'],
    ['TSC1', 'Tuberous sclerosis causes angiofibromas and angiomyolipomas, often with seizures.'],
    ['PTEN', 'PTEN disease causes macrocephaly and trichilemmomas, not pneumothorax.'],
    ['VHL', 'VHL causes renal cancer, but not facial papules or pneumothorax.'],
    ['MET', 'MET causes papillary renal cancer without skin or lung features.']], r: ['flcn'] },
  { id: 'ren-4', t: 'renal', q: 'Which gene is most strongly linked to metastatic paraganglioma?', o: [
    ['SDHB', 'SDHB carries the highest risk of metastatic disease among the common paraganglioma genes.'],
    ['RET', 'Phaeochromocytomas in MEN2 are rarely metastatic.'],
    ['SDHAF2', 'This is linked to head and neck paragangliomas, with parent-of-origin effects.'],
    ['VHL', 'Phaeochromocytomas in VHL are usually benign.'],
    ['TMEM127', 'This is linked mainly to adrenal phaeochromocytoma, and rarely to metastasis.']], r: ['g_pgl'] },
  // Gorlin / NF2 / Wilms
  { id: 'gor-1', t: 'gorlin', q: 'A 2-year-old has a desmoplastic SHH medulloblastoma and a germline SUFU variant. Why does the gene matter for relatives?', o: [
    ['Young carriers need brain MRI surveillance', 'SUFU carries a much higher medulloblastoma risk than PTCH1, so MRI is advised in early childhood.'],
    ['Young carriers need colonoscopic surveillance', 'Colorectal cancer is not a main feature.'],
    ['Young carriers need prophylactic craniotomy', 'There is no such practice.'],
    ['Relatives cannot carry a germline SUFU variant', 'Variants can be inherited from an unaffected parent.'],
    ['Relatives need screening for deafness only', 'This would miss the medulloblastoma risk.']], r: ['g_gorlin'] },
  { id: 'gor-2', t: 'gorlin', q: 'A 24-year-old has bilateral vestibular schwannomas. NF2 testing in blood is normal. What is the best interpretation?', o: [
    ['Mosaic NF2-related schwannomatosis is likely', 'Bilateral tumours are diagnostic. Look for a shared NF2 variant in two separate tumours.'],
    ['NF2-related schwannomatosis is excluded', 'A blood test can miss mosaicism.'],
    ['NF1 should be diagnosed from the tumours', 'NF1 does not cause bilateral vestibular schwannomas.'],
    ['LZTR1-related schwannomatosis is now confirmed', 'LZTR1 disease needs its own evidence.'],
    ['The tumours must be unrelated by chance', 'Bilateral tumours at 24 are not a coincidence.']], r: ['nf2'] },
  { id: 'gor-3', t: 'gorlin', q: 'A newborn has aniridia. An array shows an 11p13 deletion including PAX6 and WT1. What surveillance is needed?', o: [
    ['Renal ultrasound every 3 months', 'Deletion of WT1 gives a high Wilms tumour risk. Scans continue to the 7th birthday.'],
    ['Annual renal ultrasound from 10', 'This is too late for Wilms tumour.'],
    ['Whole-body MRI every year', 'This is used for Li-Fraumeni syndrome.'],
    ['Alpha-fetoprotein every 3 months only', 'AFP is for hepatoblastoma risk, as in Beckwith-Wiedemann syndrome.'],
    ['No surveillance if kidneys look normal', 'Tumours develop after birth.']], r: ['g_wt1', 'aacrbws'] },
  { id: 'gor-4', t: 'gorlin', q: 'A 19-year-old has two jaw keratocysts and pits on the palms. Which additional finding would best support the diagnosis?', o: [
    ['Calcification of the falx', 'Early falx calcification is a major criterion for Gorlin syndrome.'],
    ['Subungual fibromas', 'These suggest tuberous sclerosis.'],
    ['Multiple osteomas', 'These suggest familial adenomatous polyposis.'],
    ['Lisch nodules of the iris', 'These suggest NF1.'],
    ['Retinal angiomas', 'These suggest VHL.']], r: ['ngtd', 'g_gorlin'] },
  // Testing
  { id: 'tst-1', t: 'testing', q: 'A family’s breast cancers are linked to a BRCA1 VUS. An unaffected daughter asks for a predictive test for it. What is the best advice?', o: [
    ['Do not offer predictive testing for the VUS', 'The result could not be used to raise or lower her risk. Manage her on family history and review the VUS.'],
    ['Offer it, and discharge her if it is clear', 'A negative result would be falsely reassuring.'],
    ['Offer it, and advise surgery if positive', 'A VUS must not be used to guide surgery.'],
    ['Offer it, because the family is affected', 'Family history alone does not turn a VUS into a pathogenic variant.'],
    ['Offer it, but only after she has had a mammogram', 'A mammogram does not change the meaning of the variant.']], r: ['canvar'] },
  { id: 'tst-2', t: 'testing', q: 'Using the points-based ACMG system, a variant scores one strong, one moderate and one supporting pathogenic criterion. How is it classified?', o: [
    ['Likely pathogenic', 'Strong 4, moderate 2 and supporting 1 add to 7. Likely pathogenic is 6 to 9.'],
    ['Pathogenic', 'This needs 10 or more points.'],
    ['Uncertain significance', 'This is 0 to 5 points.'],
    ['Likely benign', 'This needs a negative score.'],
    ['Benign', 'This needs a score of -7 or lower.']], r: ['canvar'] },
  { id: 'tst-3', t: 'testing', q: 'An unaffected man’s father has a known pathogenic BRCA2 variant. He wants to know if he carries it. Which test code applies?', o: [
    ['R242 predictive testing', 'This is for unaffected relatives when the family variant is known.'],
    ['R208 breast and ovarian panel', 'A full panel is not needed when the variant is known.'],
    ['R240 diagnostic testing', 'This is for people already affected by the condition.'],
    ['R444 PARP inhibitor testing', 'This supports treatment decisions in people with cancer.'],
    ['R430 inherited prostate cancer', 'This is for men with prostate cancer.']], r: ['ngtd'] },
  { id: 'tst-4', t: 'testing', q: 'A woman’s sister carries a pathogenic BRCA1 variant. Her own targeted test is negative. Her father’s side has no cancer, and the variant came from her mother. What does the result mean?', o: [
    ['A true negative: her risk is near population level', 'The cause in the family is known and she does not have it. Other family history and risk factors still count.'],
    ['An uninformative result: the family needs a panel', 'This would be true if no variant had been found.'],
    ['A false negative: she has a 50% chance of carrying it', 'The 50% was her risk before testing.'],
    ['A positive for her children, who need testing', 'She cannot pass on a variant she does not carry.'],
    ['A reason to keep very high risk MRI for life', 'This programme is for carriers and others who meet its criteria.']], r: ['brca1'] }
];

const SAQ = [
  { id: 'saq-lynch', t: 'lynch', title: 'Mismatch repair loss at 46', stem: 'A 46-year-old woman has endometrial cancer. IHC shows loss of MSH6 only. Her father had colorectal cancer at 63 and a paternal aunt had endometrial cancer at 58.', p: [
    ['What is the most likely gene involved, and why?', 2, ['MSH6', 'Isolated MSH6 loss: MSH6 needs MSH2 for stability, but MSH2 remains stable without MSH6']],
    ['Is BRAF or MLH1 methylation testing useful here? Explain.', 2, ['No', 'These tests look for a sporadic cause of MLH1 loss, and MLH1 is present']],
    ['Give two ways the cancer risks for this gene differ from MLH1.', 2, ['Lower colorectal cancer risk (about 16 to 17% by 75)', 'Similar or higher endometrial risk (about 46% by 75), or later onset']],
    ['The variant is confirmed. What colonoscopy advice would you give a carrier?', 2, ['Every two years', 'From 35 to 75']],
    ['Name two other risk-reducing measures to discuss with a female carrier.', 2, ['Aspirin from 30, after H. pylori testing: 75 mg daily (consider 150 mg if BMI is 30 or more)', 'Hysterectomy with bilateral salpingo-oophorectomy once family complete, not before 35 to 40']],
    ['Her brother and his partner both carry a variant in this gene. What is the reproductive risk?', 2, ['1 in 4 for each child', 'Constitutional mismatch repair deficiency, with childhood brain, blood and colorectal cancers']]], r: ['msh6', 'plsd'] },
  { id: 'saq-brca', t: 'brca', title: 'Unaffected with a strong family history', stem: 'A 34-year-old unaffected woman is referred. Her mother died of high-grade serous ovarian cancer at 52, and her maternal aunt is alive after breast cancer at 39.', p: [
    ['Who should be tested first, and why?', 2, ['The aunt', 'She is living and affected, so a result is informative for the family']],
    ['Which criterion does the aunt meet for R208?', 1, ['Breast cancer under 40']],
    ['The aunt’s panel is negative. Name two reasons the family could still have an inherited cause.', 2, ['The aunt may be a phenocopy (sporadic cancer)', 'A variant missed by the test, or in a gene not on the panel']],
    ['What sample could still be used to test the mother?', 2, ['Stored blood or DNA', 'Tumour or normal tissue from pathology, if criteria are met']],
    ['A BRCA1 variant is found in the mother’s sample. What is the patient’s chance of carrying it, and which code is used?', 2, ['1 in 2', 'R242 predictive testing']],
    ['She carries the variant. Outline breast and ovarian management at 34.', 3, ['Annual breast MRI through the very high risk programme', 'Discuss risk-reducing mastectomy', 'Discuss salpingo-oophorectomy once family complete, not before 35 to 40, with HRT to 50 if no breast cancer']]], r: ['ngtd', 'brca1'] },
  { id: 'saq-tp53', t: 'lfs', title: 'TP53 in a young family', stem: 'A 28-year-old woman with HER2 positive breast cancer has a pathogenic TP53 variant. She has a 2-year-old son. Her parents, aged 55 and 57, are well.', p: [
    ['Which testing criterion did she meet for R216?', 1, ['Breast cancer at 30 or under (or HER2 positive breast cancer at 35 or under)']],
    ['Give two explanations for her parents being well.', 2, ['A de novo variant in the patient', 'Reduced penetrance in a carrier parent (or parental germline mosaicism)']],
    ['Should her son be offered testing now? Explain.', 2, ['Yes', 'Surveillance starts from birth, so the result has direct benefit in childhood']],
    ['Her son carries the variant. List three parts of his surveillance.', 3, ['Abdominal ultrasound every 3 to 4 months', 'Annual brain MRI', 'Annual whole-body MRI (clinical examination every 3 to 4 months also accepted)']],
    ['Name one cancer treatment to avoid where possible, and why.', 2, ['Radiotherapy', 'Risk of radiation-induced second cancers']],
    ['Give two reproductive options for a future pregnancy.', 2, ['Preimplantation genetic testing', 'Prenatal diagnosis (donor gametes or accepting the risk also accepted)']]], r: ['ngtd', 'tp53c'] },
  { id: 'saq-fap', t: 'polyposis', title: 'Teenager with a family history of FAP', stem: 'A 13-year-old girl is well. Her father has familial adenomatous polyposis due to an APC pathogenic variant and had a colectomy at 22.', p: [
    ['What is her chance of carrying the variant?', 1, ['1 in 2']],
    ['Why is testing in childhood appropriate here?', 2, ['Surveillance starts in childhood, at 12 to 14', 'A negative result spares her colonoscopy']],
    ['Name three features outside the bowel.', 3, ['CHRPE', 'Osteomas or dental anomalies', 'Desmoid tumours (thyroid cancer, hepatoblastoma, epidermoid cysts also accepted)']],
    ['She carries the variant. What colorectal surveillance is advised?', 2, ['Colonoscopy from 12 to 14', 'Every one to three years, by polyp burden']],
    ['After colectomy, what surveillance continues?', 2, ['Rectum or pouch endoscopy, every 6 to 12 months', 'Upper GI endoscopy from 25, interval by Spigelman stage']],
    ['If her father’s variant were unknown, how would you approach testing the family?', 2, ['Test the affected father first (R211 or APC analysis)', 'Offer her targeted testing if a variant is found; otherwise surveillance on clinical grounds']]], r: ['apc', 'bsg'] },
  { id: 'saq-pgl', t: 'renal', title: 'Paraganglioma and parent of origin', stem: 'A 31-year-old man has a carotid body paraganglioma. Testing finds a pathogenic SDHD variant. His paternal grandfather had a neck tumour.', p: [
    ['Describe the inheritance of SDHD-related disease.', 2, ['Autosomal dominant', 'Tumours occur almost only with paternal inheritance']],
    ['From which parent did he most likely inherit it?', 1, ['His father']],
    ['His sister carries the variant too. What is the risk to her children?', 2, ['Each has a 1 in 2 chance of inheriting it', 'Tumour risk is low because transmission is maternal']],
    ['What about the grandchildren through her carrier sons?', 1, ['They would be at high tumour risk if they inherit it, because transmission is then paternal']],
    ['Outline surveillance for his daughter if she carries it.', 3, ['Annual symptom review and blood pressure from 10', 'Annual plasma metanephrines with 3-methoxytyramine from 10', 'MRI head and neck to pelvis every two to three years from 13 to 16']],
    ['What must be checked before any surgery in a carrier?', 1, ['Metanephrines, to exclude a secreting tumour']]], r: ['sdhd'] },
  { id: 'saq-var', t: 'testing', title: 'A variant in a tumour', stem: 'Tumour sequencing in a 58-year-old man with prostate cancer finds a truncating BRCA2 variant at 54% allele fraction.', p: [
    ['Can this result be used to offer testing to his children? Explain.', 2, ['No', 'It may be somatic, so germline confirmation is needed first']],
    ['What sample is needed to clarify it?', 1, ['Blood or saliva (constitutional DNA)']],
    ['Give two reasons why allele fraction alone is unreliable.', 2, ['Tumour purity alters the fraction', 'Copy number change or loss of heterozygosity alters the fraction']],
    ['It is confirmed in the germline. Name two effects on his own care.', 2, ['PARP inhibitor treatment may be an option', 'Family and other cancer risk advice, including male breast cancer awareness']],
    ['Which relatives should be offered predictive testing?', 2, ['First-degree relatives first', 'Cascade outward through the side the variant came from']],
    ['His daughter, 26, carries it. What breast screening is advised?', 2, ['Annual MRI', 'Through the NHS very high risk programme, from 25']]], r: ['brca2', 'ngtd'] }
];

const CASES = [
  { id: 'case-brca', t: 'brca', title: 'Priya’s mother', steps: [
    { s: 'Priya is 32 and well. Her mother Meena had breast cancer at 38 and is alive at 60. Priya’s GP asks you to “test Priya for BRCA”.', q: 'What do you do first?', o: [['Offer Meena testing', 'Meena is alive, affected and was under 40, so she meets R208.'], ['Test Priya with a full panel', 'A negative result in Priya would tell you little without knowing Meena’s result.'], ['Start Priya on annual MRI', 'You need a risk assessment before screening decisions.']] },
    { s: 'Meena’s panel finds a pathogenic BRCA1 variant. Priya comes back to clinic.', q: 'What is Priya’s chance of carrying it?', o: [['1 in 2', 'BRCA1 inheritance is autosomal dominant.'], ['1 in 4', 'This is the recurrence risk for a recessive condition.'], ['About 72%', 'This is a carrier’s breast cancer risk to 80, not the chance of being a carrier.']] },
    { s: 'Priya carries the variant. She hopes to have children in the next few years.', q: 'Which plan fits best?', o: [['MRI now, and discuss ovarian surgery at 35 to 40 once family complete', 'This matches the screening programme and UKCGG advice for BRCA1.'], ['Ovarian surgery now, then MRI from 40', 'She is under 35 and has not completed her family. MRI should start now.'], ['CA125 every four months from now', 'UKCGG does not recommend ovarian screening.']] },
    { s: 'Priya’s brother Arun, 29, says the result “does not matter for men”.', q: 'What is the best reply?', o: [['It affects his own risks and his children’s', 'He has a 1 in 2 chance of carrying it. He could pass it on, and has some raised cancer risk himself.'], ['He is right, as only women are affected', 'Men can carry the variant, pass it on and develop cancer.'], ['He needs annual breast MRI from 30', 'MRI is not used for male carriers.']] }] },
  { id: 'case-lynch', t: 'lynch', title: 'Colorectal cancer at 41', steps: [
    { s: 'Tom, 41, has a right-sided colorectal cancer. IHC shows loss of MLH1 and PMS2.', q: 'What is the next laboratory step?', o: [['BRAF V600E, then MLH1 methylation if negative', 'This separates sporadic MLH1 loss from possible Lynch syndrome.'], ['Germline APC sequencing', 'There is no polyposis.'], ['Sequencing of MSH2 alone', 'The IHC pattern points to MLH1.']] },
    { s: 'BRAF is normal and there is no promoter methylation. Germline testing finds a pathogenic MLH1 variant.', q: 'His sister Ana, 27, carries it too. What colonoscopy plan does she need?', o: [['Start now, every two years', 'MLH1 surveillance starts at 25.'], ['Start at 35, every two years', 'This is for MSH6 and PMS2.'], ['Start at 41, every year', 'Do not wait until her brother’s age at diagnosis.']] },
    { s: 'Ana asks what else can lower her risk.', q: 'What do you discuss now?', o: [['Aspirin after H. pylori testing', 'Aspirin is advised from 20 for MLH1 carriers, if there is no reason to avoid it.'], ['Annual endometrial biopsy', 'Gynaecological surveillance is not advised outside research.'], ['Hysterectomy this year', 'UKCGG advises not before 35 to 40, and after her family is complete.']] }] },
  { id: 'case-phaeo', t: 'renal', title: 'Hypertension at 24', steps: [
    { s: 'Sam, 24, has bilateral phaeochromocytomas. There is no known family history.', q: 'Which test fits?', o: [['R223 phaeochromocytoma panel', 'Phaeochromocytoma under 60, or bilateral at any age, meets R223.'], ['No test without a family history', 'Up to about 40% of people with these tumours have an inherited cause.'], ['R208 breast and ovarian panel', 'These genes are not the likely cause.']] },
    { s: 'A pathogenic VHL variant is found. Sam has no other symptoms.', q: 'Which checks does Sam need?', o: [['Eyes, brain and spine, abdomen and metanephrines', 'VHL needs lifelong checks at all these sites.'], ['Metanephrines alone, every year', 'Phaeochromocytoma-only follow-up is for some type 2C families, and needs specialist advice.'], ['Colonoscopy every two years', 'Colorectal cancer is not a VHL feature.']] },
    { s: 'Sam’s sister is 9 weeks pregnant. She has never been tested. She feels well.', q: 'What is most urgent?', o: [['Offer her prompt testing and check for phaeochromocytoma', 'An unrecognised phaeochromocytoma is dangerous in pregnancy and labour.'], ['Wait until after delivery to raise it', 'Delay could put her and the baby at risk.'], ['Offer testing only for the fetus', 'Her own status comes first.']] }] }
];

const ORAL = [
  { id: 'oral-1', title: 'A negative BRCA result', brief: 'You are seeing Joanne, 45. Her sister carries a pathogenic BRCA2 variant, inherited from their mother. Joanne’s own test is negative. She is tearful and says she still wants a double mastectomy.', patient: 'You are Joanne. You feel guilty that your sister has “the bad gene” and you do not. You do not trust the result, because your aunt died young. If the doctor listens before explaining, you become calmer.',
    d: [['Genetic principles', ['Explains why this is a true negative', 'States that her risk returns close to population level', 'Checks for other family history, including the father’s side', 'Notes she cannot pass the variant on']], ['Clinical, ethical and legal', ['Explains that very high risk screening is not needed', 'Advises routine NHS breast screening from 50, adjusted for other risk factors', 'Respects autonomy without endorsing unnecessary surgery', 'Protects her sister’s confidentiality']], ['Communication', ['Recognises survivor guilt', 'Lets her speak before giving information', 'Uses plain words and natural frequencies', 'Offers follow-up or counselling support']]] },
  { id: 'oral-2', title: 'He will not tell his family', brief: 'Mr Hall, 50, has Lynch syndrome due to MSH2. His sister, 38, is pregnant and is a patient at your hospital. He refuses to let you tell her. You have eight minutes with him.', patient: 'You are Mr Hall. You and your sister fell out over money. You worry about being blamed. You soften if the doctor offers a letter that does not name you.',
    d: [['Genetic principles', ['States his sister’s 1 in 2 risk', 'Explains MSH2 cancer risks', 'Explains that surveillance starts at 25, so she could benefit now']], ['Clinical, ethical and legal', ['Weighs confidentiality against preventable harm', 'Refers to GMC guidance and the ABC v St George’s judgment (2020)', 'Plans discussion with colleagues or an ethics group', 'Would tell him before any disclosure, and record the reasoning']], ['Communication', ['Explores why he does not want to share', 'Avoids blame or threats', 'Offers practical help, such as a family letter', 'Agrees a next step and a date']]] },
  { id: 'oral-3', title: 'Testing a two-year-old', brief: 'The parents of Leo, 2, attend. His father has Li-Fraumeni syndrome due to TP53. They disagree: the father wants Leo tested, and the mother does not.', patient: 'You are Leo’s mother. You fear that a result would change how you see him. You want to know what the scans involve. You do not want to be rushed.',
    d: [['Genetic principles', ['States Leo’s 1 in 2 risk', 'Explains variable age of onset and incomplete penetrance', 'Names the main childhood tumours']], ['Clinical, ethical and legal', ['Explains the direct childhood benefit, unlike adult-onset conditions', 'Describes ultrasound every 3 to 4 months and yearly MRI, with sedation at his age', 'Uses the child’s best interests', 'Plans what to do if parents continue to disagree']], ['Communication', ['Gives both parents time', 'Acknowledges the mother’s fear', 'Avoids taking sides', 'Offers a further appointment before a decision']]] }
];
addContent('cancer', {
  refs: {
    cdh1: ['UKCGG CDH1 guideline', 'https://www.ukcgg.org/media/12631/ukcgg_cdh1_guideline_v2_20022024.pdf'], bap1: ['UKCGG BAP1 guideline', 'https://www.ukcgg.org/media/12626/ukcgg_bap1_guideline_v1_06102023.pdf'], dicer: ['UKCGG DICER1 guideline', 'https://www.ukcgg.org/media/12633/ukcgg_dicer1_guideline_v1_26012024.pdf'], rb: ['GeneReviews: retinoblastoma', 'https://www.ncbi.nlm.nih.gov/books/NBK1452/'], mel: ['GeneReviews: melanoma-pancreatic cancer', 'https://www.ncbi.nlm.nih.gov/books/NBK616232/']
  },
  topics: [{ id: 'rare', name: 'Rare cancers and rare syndromes', genes: 'CDH1, RB1, CDKN2A, BAP1, DICER1', codes: ['R215', 'R219', 'R254', 'R422', 'R364', 'R367'],
    points: [['Family history of rare cancers', 'Confirm the pathology first. One rare tumour can outweigh several common ones.'], ['CDH1', 'Diffuse gastric cancer and lobular breast cancer. Discuss gastrectomy at 20 to 30 in confirmed families, and breast MRI from 30.'], ['Retinoblastoma', 'Bilateral disease means a germline RB1 variant. About 15% of unilateral cases are also germline. Radiotherapy raises later sarcoma risk.'], ['CDKN2A', 'Melanoma and pancreatic cancer. Skin checks every 6 months.'], ['BAP1', 'Uveal and skin melanoma, mesothelioma and renal cancer. Yearly eye, skin and renal checks.'], ['DICER1', 'Pulmonary cysts or pleuropulmonary blastoma, goitre in childhood, and Sertoli-Leydig tumours.']],
    trap: 'A child with unilateral retinoblastoma still needs RB1 testing. Siblings need ophthalmic surveillance from birth until the family variant is excluded.', refs: ['cdh1', 'rb', 'mel', 'bap1', 'dicer', 'ngtd'] }],
  sba: [
    { id: 'rar-1', t: 'rare', q: 'A 36-year-old woman has diffuse gastric cancer. Her mother had lobular breast cancer at 48. Which gene is most likely?', o: [['CDH1', 'This is hereditary diffuse gastric cancer. Under 50 is enough to test (R215).'], ['BRCA1', 'This causes ductal, often triple negative, breast cancer.'], ['MLH1', 'Lynch gastric cancer is usually intestinal type.'], ['STK11', 'Pigmentation and polyps are expected.'], ['TP53', 'Gastric cancer occurs, but lobular breast cancer is not typical.']], r: ['cdh1', 'ngtd'] },
    { id: 'rar-2', t: 'rare', q: 'A baby has retinoblastoma in both eyes. Neither parent is affected. What is true?', o: [['He has a germline RB1 variant', 'Bilateral disease means the first hit is constitutional. It is usually de novo, or mosaic in a parent.'], ['He has two chance tumours', 'This is extremely unlikely.'], ['His children have a 1 in 4 risk', 'The risk of inheriting the variant is 1 in 2.'], ['His siblings need no ophthalmic surveillance', 'They do until parental mosaicism is addressed.'], ['His later cancer risk is normal', 'Sarcoma and melanoma risks are raised.']], r: ['rb'] },
    { id: 'rar-3', t: 'rare', q: 'A man has uveal melanoma. His brother has mesothelioma, without asbestos exposure, and his mother had renal cancer. Which gene fits?', o: [['BAP1', 'This combination is typical of BAP1 tumour predisposition.'], ['CDKN2A', 'Skin melanoma and pancreatic cancer are expected.'], ['VHL', 'Mesothelioma and uveal melanoma are not features.'], ['FH', 'Leiomyomas and renal cancer are expected.'], ['POT1', 'Skin melanoma, angiosarcoma and glioma are expected.']], r: ['bap1'] },
    { id: 'rar-4', t: 'rare', q: 'A 14-year-old has a multinodular goitre. Her brother had pleuropulmonary blastoma at 3. What other tumour should she be aware of?', o: [['Ovarian Sertoli-Leydig tumour', 'This is part of DICER1 disease. She should know the symptoms.'], ['Medullary thyroid cancer', 'This is due to RET.'], ['Phaeochromocytoma', 'This is due to RET, VHL or SDHx.'], ['Diffuse gastric cancer', 'This is due to CDH1.'], ['Desmoid tumour', 'This is due to APC.']], r: ['dicer'] }],
  saq: [{ id: 'saq-rb', t: 'rare', title: 'Leukocoria', stem: 'A 14-month-old girl has retinoblastoma in one eye. Her parents are well. Her mother is 20 weeks pregnant.', p: [
    ['What is the chance that this is a germline case?', 1, ['About 15%']],
    ['Which samples give the most complete answer?', 2, ['Tumour, to find both RB1 changes', 'Blood, to see if either is germline']],
    ['Explain the two-hit model.', 2, ['Both copies of RB1 must be lost for a tumour', 'In germline cases one hit is present in every cell']],
    ['A germline variant is found, and both parents test negative. What is the risk to the fetus?', 2, ['Low, but not zero', 'Because of possible germline mosaicism']],
    ['Name two things to plan for the baby.', 2, ['Targeted RB1 testing before or at birth', 'Ophthalmic examination soon after birth']],
    ['Name two long-term risks for the girl.', 2, ['Second cancers, such as sarcoma and melanoma', '1 in 2 chance of passing it on']]], r: ['rb', 'ngtd'] }]
});
