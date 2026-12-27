// UK consensus statements in cancer genetics, mostly from UK Cancer Genetics Group (UKCGG) meetings.
// c(year, links to entries or topics, title, citation, link, agreed [..], open [..], use, basis)
// basis: 'paper' = read as a full article; 'abstract' = from the abstract only; 'geneRoute' = from the GeneRoute summary and the abstract.
const CONSENSUS = [];
const c$ = (year, links, title, cite, url, agreed, open, use, basis) => CONSENSUS.push({ year, links: links.split(' '), title, cite, url, agreed, open, use, basis });

c$(2024, 'ref-atm-and-chek2 ref-palb2 ref-brca1 ref-brca2 ref-rad51c-rad51d-and-brip1 topic-brca topic-riskcomm', 'Using CanRisk in clinical practice', 'Tsoulaki, British Journal of Cancer, 2024. Joint with the Association of Breast Surgery', 'https://doi.org/10.1038/s41416-024-02733-4',
  ['CanRisk is the preferred tool for breast cancer risk (100%).', 'Use it to set breast screening for unaffected women with a family history and no known gene, where services allow (91%). Assess near 40 (87%).', 'Use it for carriers of moderate-risk gene variants.', 'Give 5-year, 10-year and lifetime risk to women considering risk-reducing mastectomy (98%).', 'Use it when the Manchester score is borderline for genetic testing (98%). Round up to the nearest whole number for test eligibility (83%).', 'Enter at least three generations, with all available and verified information. Explain that risk can change as the information changes.'],
  ['Rounding up for screening decisions.', 'Which advice to follow when the 10-year risk at 40 to 50 and the lifetime risk point to different screening.', 'Using it to set screening for BRCA1, BRCA2 or PALB2 carriers, who already qualify.', 'Always adding breast density. Only 10% voted for this.'],
  'Polygenic scores are not used routinely in the NHS. Do not enter scores from unvalidated commercial tests.', 'paper');

c$(2025, 'ref-brca1 ref-brca2 ref-palb2 ref-atm-and-chek2 ref-rad51c-rad51d-and-brip1 ref-lynch-syndrome topic-brca topic-lynch topic-clinic', 'When to recontact carriers', 'Christopher, Journal of Medical Genetics, 2025', 'https://doi.org/10.1136/jmg-2025-110979',
  ['BRCA1, BRCA2 and PALB2: recontact at 25 to 30 about breast risk.', 'Ovarian surgery: recontact at 35 to 40 (BRCA1), 40 to 45 (BRCA2), and 50 (PALB2 if lifetime ovarian risk is 5% or more; RAD51C, RAD51D and BRIP1).', 'MLH1, MSH2 and MSH6: recontact at 35 to 40 about womb and ovarian surgery. PMS2: at 40 to 50, about hysterectomy only.', 'Men with BRCA2: recontact at 40 about prostate screening.', 'Children found to carry a high-risk variant: offer an appointment at 18.', 'Write by letter or email. Cover surgery, screening, medicines, reproductive choices, family testing and research.'],
  ['Active recontact about breast screening for moderate-risk genes.', 'A last routine contact at 50 for BRCA1, BRCA2 and mismatch repair carriers.', 'The best national system for doing this.'],
  'A good answer to “your patient is 23 and has just tested positive: what happens over her lifetime?”', 'paper');

c$(2024, 'ref-lynch-syndrome topic-lynch', 'Unexplained mismatch repair deficiency', 'McVeigh, Journal of Medical Genetics, 2024', 'https://doi.org/10.1136/jmg-2024-109886',
  ['Say “unexplained mismatch repair deficiency”, not “Lynch-like syndrome”.', 'Match the effort to the suspicion. Weigh family history, age, tumour type, which proteins are lost, and how much testing has been done.', 'Further tumour testing is not required when an inherited cause is unlikely.', 'Lynch-type colonoscopy for the patient and first-degree relatives is not required when suspicion is low.', 'Discuss with the MDT and clinical genetics.'],
  [], 'Do not put a whole family into yearly or two-yearly colonoscopy because of one unexplained tumour result.', 'geneRoute');

c$(2026, 'ref-lynch-syndrome topic-lynch', 'Lynch testing for mismatch repair deficient cancers outside bowel and womb', 'McVeigh, Journal of Medical Genetics, 2026', 'https://doi.org/10.1136/jmg-2026-111623',
  ['Go straight to germline testing for deficient urothelial, pancreatic, small bowel, adrenocortical and glioma tumours. At least 10% have Lynch syndrome. MLH1 methylation testing is not needed first.', 'Sebaceous carcinoma: one tumour is enough for germline testing, even without tumour tests.', 'Stomach cancer: test MLH1 methylation first, as for bowel and womb.', 'Other tumour types: test only if personal or family history meets the usual criteria.', 'Glioma: use protein staining, because microsatellite testing can miss it.', 'A single sebaceous adenoma: not routine. Consider with young onset, several lesions, a site away from the eye or family history.'],
  [],
  'Check the current R210 criteria. They did not include upfront testing for sebaceous carcinoma when GeneRoute was last checked.', 'geneRoute');

c$(2024, 'ref-mutyh-associated-polyposis ref-base-excision-repair-disorders-nthl1-mutyh topic-polyposis topic-basics', 'Testing partners for MUTYH', 'McVeigh, Journal of Medical Genetics, 2024', 'https://doi.org/10.1136/jmg-2024-109910',
  ['Offer testing to the partner of someone with two MUTYH variants, whatever their ethnicity.', 'If the partner cannot be tested, offer full testing to the children.', 'Sequence the whole gene. Do not test only p.Tyr179Cys and p.Gly396Asp.', 'Do not routinely test partners of people with one variant, unless the couple are related or there is polyposis or bowel cancer in the partner’s family.'],
  [], 'About 1 to 2% of White European people carry one variant, so the chance matters. One variant alone does not clearly raise cancer risk.', 'paper');

c$(2026, 'ref-mutyh-associated-polyposis topic-polyposis', 'MUTYH testing in people of Gujarati heritage', 'McVeigh, Journal of Medical Genetics, 2026', 'https://doi.org/10.1136/jmg-2025-111212',
  ['UKCGG has published specific advice for this group. It adds to the 2024 partner testing statement.'], [], 'This is a short letter with no abstract, and we have not read the text. Read it before advising a family of Gujarati heritage.', 'title');

c$(2023, 'ref-palb2 ref-rad51c-rad51d-and-brip1 topic-brca', 'RAD51C, RAD51D, BRIP1 and PALB2', 'Hanson, Journal of Medical Genetics, 2023', 'https://doi.org/10.1136/jmg-2022-108898',
  ['Sets national advice on ovarian and breast risk for these four genes.', 'Consider risk-reducing salpingo-oophorectomy around 50 when lifetime ovarian risk is 5% or more. Individual assessment decides earlier surgery.', 'RAD51C and RAD51D are now treated as breast as well as ovarian risk genes.'],
  [], 'The basis for the UKCGG gene leaflets. Do not copy BRCA1 surgery ages to these genes.', 'abstract');

c$(2020, 'ref-li-fraumeni-syndrome topic-lfs', 'Surveillance for TP53 carriers', 'Hanson, Journal of Medical Genetics, 2020', 'https://doi.org/10.1136/jmedgenet-2020-106876',
  ['Whole-body MRI and a separate brain MRI every year from birth.', 'Breast MRI every year from 20 in women.', 'Abdominal ultrasound every 3 to 4 months in children.', 'Care in a dedicated clinic.'],
  [], 'The first UK protocol. Use it with the current UKCGG TP53 guideline.', 'abstract');

c$(2023, 'topic-brca topic-clinic topic-talks topic-confid', 'Care for transgender and gender-diverse patients', 'Giblin, BJC Reports, 2023', 'https://doi.org/10.1038/s44276-023-00002-0',
  ['Use the name, title, pronouns and family terms the person prefers. Ask if unsure.', 'Get consent before recording or sharing gender history.', 'Pedigree: square for a trans man, circle for a trans woman, with sex assigned at birth written below (AFAB or AMAB). Use a hexagon for non-binary people for now.', 'Offer breast screening to trans men who have breast tissue, and to trans women after 5 or more years of hormones, as for a cisgender woman with the same inherited risk.', 'Discuss prostate screening with anyone who has a prostate and a high inherited risk.', 'Risk-reducing surgery can be considered earlier if it fits the person’s transition plans.', 'Genetic testing must not be a condition or a barrier for gender-affirming care.'],
  ['Breast screening for trans men who have had chest surgery.'],
  'Pedigree symbols and organ-based screening are likely viva topics.', 'paper');

c$(2023, 'ref-inherited-leukaemia-and-lymphoma-risk topic-rare', 'Inherited risk of blood cancers', 'Speight, British Journal of Haematology, 2023', 'https://doi.org/10.1111/bjh.18675',
  ['Covers DDX41, CEBPA, RUNX1, ANKRD26, ETV6 and GATA2.', 'Strong agreement on standard reports, variant classification, joint working between haematology and genetics, and patient support.'],
  ['How to follow up healthy carriers, and what to monitor in affected people. There was too little evidence.'],
  'Say openly that no proven screening exists. Give symptom advice and a clear contact.', 'abstract');

c$(2023, 'ref-inherited-leukaemia-and-lymphoma-risk topic-rare', 'Bone marrow transplant when risk is inherited', 'Clark, British Journal of Haematology, 2023', 'https://doi.org/10.1111/bjh.18682',
  ['Find out quickly whether the variant is inherited, because it affects who can donate.', 'Relatives being considered as donors may learn about their own risk. They need counselling as well as a test.', 'Haematology, clinical genetics and the laboratory should work as one rapid team.'],
  [], 'Think of the donor as a patient too.', 'abstract');

c$(2026, 'ref-inherited-leukaemia-and-lymphoma-risk ref-li-fraumeni-syndrome topic-rare topic-testing', 'Blood cancer panels: second national meeting', 'Speight, British Journal of Haematology, 2026', 'https://doi.org/10.1111/bjh.70404',
  ['Updates the 2023 advice after a meeting in April 2025.', 'Covers TP53, DDX41, myeloproliferative driver genes, copy number changes, and adding carriers to the National Inherited Cancer Predisposition Register.'],
  [], 'Many TP53 variants in blood are acquired. Confirm on another tissue before diagnosing Li-Fraumeni syndrome.', 'abstract');

c$(2026, 'topic-testing topic-classify topic-tests', 'Variants found in tumour or circulating tumour DNA', 'McVeigh, Journal of Medical Genetics, November 2026', 'https://doi.org/10.1136/jmg-2026-111648',
  ['Sorts genes into four tiers by usefulness, using how often a tumour finding proves to be inherited.', 'Gives clear entry rules for germline follow-up.', 'Uses the same approach for sequence and copy number variants.'],
  [], 'A tumour result is not a germline result. Use the tier, tumour type and age to decide whether to confirm it in blood. Read the paper for the gene lists.', 'abstract');

c$(2019, 'topic-classify topic-tests topic-delay topic-confid', 'Cancer genes found by chance on an array', 'Talukdar, Journal of Medical Genetics, 2019. Joint with ACGS and BSGM', 'https://doi.org/10.1136/jmedgenet-2018-105820',
  ['In 18,622 arrays done for other reasons, 106 (about 0.6%) involved a cancer gene.', 'Places these findings in four groups, by type of change and level of cancer risk.', 'Each group has advice on testing parents and managing risk.'],
  [], 'Mention this possibility when taking consent for an array.', 'abstract');

c$(2018, 'topic-testing topic-brca', 'Which genes belong on a cancer panel?', 'Taylor, Journal of Medical Genetics, 2018', 'https://doi.org/10.1136/jmedgenet-2017-105188',
  ['Panels should hold only genes with enough evidence to change care.', 'The clinician still chooses the test, based on the person and the family.'],
  [], 'Of historical interest. The National Genomic Test Directory now sets the genes, but the principle is worth quoting.', 'abstract');

c$(2024, 'topic-talks topic-clinic topic-riskcomm topic-testing', 'Writing patient leaflets with patients', 'Kohut, Journal of Medical Genetics, 2024. Joint with CanGene-CanVar and AGNC', 'https://doi.org/10.1136/jmg-2023-109440',
  ['Offer a leaflet for diagnostic testing, after a positive result and for predictive testing.', 'Leaflets should be easy to use, designed with patients and checked with patients.', 'Lynch syndrome and blood cancer risk were the worked examples.'],
  [], 'Name patient co-design when asked how you would improve a service.', 'abstract');

c$(2023, 'ref-bap1-tumour-predisposition topic-rare', 'BAP1: testing and surveillance', 'Lalloo, European Journal of Human Genetics, 2023. CanGene-CanVar with European experts', 'https://doi.org/10.1038/s41431-023-01448-z',
  ['Gives European advice agreed by 34 experts through a Delphi survey.', 'Lifetime risk of at least one linked tumour is quoted as up to 85%, but this is probably too high because of how families were found.'],
  [], 'Evidence that surveillance helps is limited. Say this in clinic.', 'abstract');

c$(2021, 'ref-dicer1-syndrome topic-rare', 'DICER1: surveillance', 'Bakhuizen, Familial Cancer, 2021. SIOPE with CanGene-CanVar', 'https://doi.org/10.1007/s10689-021-00264-y',
  ['Yearly examination from birth to 20.', 'Chest X-ray and kidney ultrasound every 6 months from birth to 6.', 'Thyroid ultrasound every 3 years from 8 to 40.', 'Offers a longer programme for families who want it, plus a leaflet on symptoms.'],
  [], 'Penetrance is lower than first thought. Help families choose the programme that suits them. Check the 2024 UKCGG guideline too.', 'abstract');
CONSENSUS.sort((a, b) => b.year - a.year);
