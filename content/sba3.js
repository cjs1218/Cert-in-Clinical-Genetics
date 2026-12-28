// Single best answer questions, part 3: cancer, general, neurology and heart. Format at the top of sba2.js.
Object.assign(FIGS, {
  paternal: ped('Family tree. A well woman, marked with an arrow, has a well mother. On her father’s side, her father is well, his sister had ovarian cancer at 49 and his mother had breast cancer at 41.', [['g1', 1, 1, 'm', {}], ['g2', 2, 1, 'f', { a: 1, l: 'Br 41' }], ['f', 1, 2, 'm', {}], ['a', 2, 2, 'f', { a: 1, l: 'Ov 49' }], ['m', 0, 2, 'f', {}], ['p', 0.5, 3, 'f', { me: 1 }]], [['g1', 'g2', ['f', 'a']], ['m', 'f', ['p']]]),
  skip: ped('Family tree. An affected man has a well daughter and an affected son. The well daughter has an affected son.', [['a', 1, 1, 'm', { a: 1 }], ['b', 2, 1, 'f', {}], ['d', 1, 2, 'f', {}], ['h', 0, 2, 'm', {}], ['s', 2, 2, 'm', { a: 1 }], ['k', 0.5, 3, 'm', { a: 1 }]], [['a', 'b', ['d', 's']], ['h', 'd', ['k']]]),
  ihcPMS2: { kind: 'ihc', alt: 'Four tumour stains. Tumour cells have lost PMS2 only. MLH1, MSH2 and MSH6 are kept. Normal cells nearby stain in all four.', lost: ['PMS2'] },
  fmr1: { kind: 'peaks', alt: 'Repeat sizing trace for FMR1 in a woman with two peaks, at 30 and 85 CGG repeats.', axis: 'FMR1, number of CGG repeats', max: 120, peaks: [[30, 1], [85, 0.7]] },
  dupX: { kind: 'bars', alt: 'Bar chart of PLP1 dosage in a boy. Control gene 1, PLP1 2.', unit: 'copies', max: 3, groups: ['Control gene', 'PLP1'], sets: [['Gene', [1, 2]]] }
});
addQuestions(`
@m-brca-1 | brca | paternal
? The woman marked with an arrow is 35 and well. Her GP says that she has no risk, as her mother’s side is clear. Her aunt is alive. What is the best next step?
= Offer testing to her aunt :: The risk comes through her well father. Testing an affected relative first gives the clearest answer.
- Agree with the GP, as only the mother’s side counts :: A father passes on half of his genes, including BRCA1 and BRCA2.
- Offer yearly ovarian screening to the woman :: UKCGG does not recommend ovarian screening.
- Test the woman first and discharge her if clear :: A negative test means little until the family variant is known.
- Wait until the woman is 40 :: Screening or surgery may need planning before then.

@m-brca-2 | brca | 
? A man of 62 has breast cancer. He has no family history of cancer. What is right?
= He meets R208 criteria :: Breast cancer in a man qualifies at any age.
- He needs a second affected relative first :: This is not required for men with breast cancer.
- He needs a CanRisk score over 10% :: He qualifies without a score.
- He should have R430 instead :: This is for prostate cancer.
- He is too old for testing to help his family :: His children and siblings may benefit.

@m-brca-3 | brca | 
? A BRCA1 carrier of 39 has had her ovaries and tubes removed. She has not had breast cancer. She has hot flushes. What is the usual UK advice on hormone treatment?
= Offer HRT until about 50 :: Early menopause harms bone and heart. Short-term HRT is advised if there has been no breast cancer.
- Never use HRT in a BRCA1 carrier :: This applies after breast cancer, not to every carrier.
- Use HRT only after mastectomy :: This is not a condition for HRT.
- Use HRT for life :: Treatment is reviewed at the usual age of menopause.
- Give tamoxifen for the flushes :: Tamoxifen can make flushes worse.

@m-brca-4 | brca | 
? A BRCA2 carrier and her husband plan a family. His mother had breast cancer at 45. Why might he be offered BRCA2 testing?
= Two variants can cause Fanconi anaemia :: If both parents carry a BRCA2 variant, each child has a 1 in 4 risk of a severe form.
- It would show whether her variant is harmful :: His result says nothing about hers.
- Men with BRCA2 variants are infertile :: This is not so.
- It decides the sex of the baby :: There is no link.
- It is needed before any pregnancy scan :: Scans do not depend on this.

@m-brca-5 | brca | 
? A woman with a CHEK2 truncating variant has a sister who tests negative for it. Their mother and aunt had breast cancer. What should the sister be told?
= Her risk may still be raised :: CHEK2 explains only part of the family risk, so use a full CanRisk assessment.
- She returns to population risk :: This is true for high-risk genes, not for moderate-risk genes such as CHEK2.
- She needs yearly MRI from 25 :: Her own assessed risk decides this.
- She should have her ovaries removed :: CHEK2 does not raise ovarian risk in a way that supports this.
- She must also carry a BRCA variant :: Nothing suggests this.

@m-brca-6 | brca | 
? A woman with advanced high-grade ovarian cancer has a pathogenic BRCA1 variant. Besides family testing, why does this matter for her now?
= It can guide PARP inhibitor treatment :: Cells that cannot repair DNA by homologous recombination are sensitive to these drugs.
- It means that chemotherapy will not work :: These tumours often respond well to platinum.
- It means that the cancer began in the breast :: BRCA1 raises ovarian risk directly.
- It rules out surgery :: Surgery is still central.
- It makes immunotherapy the first choice :: This is linked to mismatch repair deficiency.

@m-lynch-1 | lynch | ihcPMS2
? A man of 48 has colorectal cancer. His tumour stains are shown. What is the most likely germline finding?
= A PMS2 variant :: PMS2 is lost alone when PMS2 itself is defective. A few MLH1 variants can also look like this.
- An MSH2 variant :: MSH2 and MSH6 are both present.
- An MSH6 variant :: MSH6 is present.
- MLH1 promoter methylation :: This would remove both MLH1 and PMS2.
- An EPCAM deletion :: This would remove MSH2 and MSH6.

@m-lynch-2 | lynch | 
? A woman of 41 with an MSH2 variant has finished her family. Which operation should be discussed?
= Hysterectomy with bilateral salpingo-oophorectomy :: MSH2 raises both endometrial and ovarian cancer risk, and there is no proven screening.
- Removal of the whole colon :: Regular colonoscopy is the usual plan in a well carrier.
- Removal of both breasts :: Lynch syndrome does not call for this.
- Gastrectomy :: This is for CDH1.
- No operation, as yearly ultrasound is enough :: Ultrasound screening is not proven to work.

@m-lynch-3 | lynch | 
? A mismatch repair deficient colorectal cancer has metastasised. Germline tests are awaited. Which treatment does the tumour result point to?
= Immune checkpoint inhibitors :: Many mutations make the tumour visible to the immune system.
- PARP inhibitors :: These suit tumours with defective homologous recombination.
- Trastuzumab with chemotherapy :: This is for HER2-positive tumours.
- Imatinib :: This is for tumours such as GIST with KIT variants.
- Radio-iodine :: This is for some thyroid cancers.

@m-polyposis-1 | polyposis | 
? A woman of 24 with FAP had her colon removed 2 years ago. She now has a firm, growing mass in her abdominal wall. What is most likely?
= A desmoid tumour :: These often follow surgery or pregnancy in FAP. They do not metastasise, but they can invade.
- A lipoma :: Common, but a firm growing mass after surgery needs other thoughts first.
- Spread from a colorectal cancer :: This would be unusual at 24 after planned surgery.
- An osteoma :: This arises from bone, often in the jaw or skull.
- A hernia with no other meaning :: It would usually reduce or change with a cough.

@m-polyposis-2 | polyposis | 
? A man of 50 has 25 adenomas. R211 finds one MUTYH pathogenic variant only. No second variant is found after a full search. What does this mean?
= One variant does not explain his polyps :: MUTYH-associated polyposis needs two variants. About 1 in 50 to 100 people carry one.
- He has dominant polyposis from MUTYH :: The condition is recessive.
- His children each have a 1 in 2 risk of polyposis :: They may only carry one variant.
- He needs no more colonoscopies :: His own polyps decide his follow-up.
- He has Lynch syndrome :: This gives few polyps and a different tumour pattern.

@m-polyposis-3 | polyposis | 
? A girl of 7 with a hepatoblastoma in infancy has freckle-like spots in the retina at an ophthalmic examination. Her father had his colon removed at 30. Which gene explains all of this?
= APC :: Hepatoblastoma, retinal pigment spots (CHRPE) and early bowel surgery in a parent fit FAP.
- STK11 :: Dark spots are on the lips, not in the retina.
- MLH1 :: This does not cause retinal spots or hepatoblastoma.
- SMAD4 :: This causes juvenile polyps and telangiectases.
- PTEN :: This gives macrocephaly and cutaneous signs.

@m-polyposis-4 | polyposis | 
? A 9-year-old with Peutz-Jeghers syndrome has sudden colicky abdominal pain and vomiting. What must be excluded first?
= Intussusception :: A small bowel polyp can pull one part of the bowel into the next. This is an emergency.
- Appendicitis only :: Possible, but her condition points to another urgent cause.
- Pancreatic cancer :: This is a risk in adults.
- Desmoid tumour :: This is linked to FAP.
- Lactose intolerance :: This would not be sudden and severe.

@m-polyposis-5 | polyposis | 
? A woman has colorectal cancer at 47, breast cancer at 52 and 15 adenomas. Her parents are well and related. APC and MUTYH are negative. Which gene should be checked on the panel result?
= NTHL1 :: This recessive repair gene causes adenomas with bowel, breast and endometrial cancers.
- CDH1 :: This causes diffuse stomach and lobular breast cancer, not adenomas.
- BMPR1A :: This causes juvenile polyps.
- TP53 :: Adenomas are not the main feature.
- VHL :: This does not cause bowel adenomas.

@m-lfs-1 | lfs | 
? Which combination in one person should make you test TP53, whatever the family history?
= A sarcoma at 20 and breast cancer at 33 :: Two core cancers at young ages fit the criteria without any affected relatives.
- Colorectal cancer at 70 and prostate cancer at 74 :: These are common cancers at usual ages.
- Two basal cell cancers at 65 :: This is common with sun exposure.
- Thyroid nodules and macrocephaly :: This points to PTEN.
- Melanoma at 60 and a father with melanoma :: CDKN2A is more relevant.

@m-lfs-2 | lfs | 
? A child of 3 inherits a TP53 variant and is well. What does UK surveillance include at this age?
= MRI and abdominal ultrasound :: This means whole-body and brain MRI with regular ultrasound. Checks start at birth because brain, adrenal and soft tissue tumours can occur early.
- Nothing until 18 :: Many childhood tumours would be missed.
- Yearly whole-body CT from birth :: Radiation should be kept as low as possible.
- Colonoscopy from 5 :: This is not part of care at this age.
- Mammograms from 10 :: Breast MRI starts at 20 in women.

@m-pten-1 | pten | 
? A woman of 32 has a pathogenic PTEN variant. When does UKCGG advise that breast MRI should start?
= At 30 :: PTEN carriers have a high lifetime risk of breast cancer.
- At 20 :: This is for TP53.
- At 25 :: This is for BRCA1, BRCA2 and PALB2.
- At 50, with national screening :: This is too late for this risk.
- Only after a first cancer :: Screening aims to find the first cancer early.

@m-men-1 | men | 
? A man of 30 with MEN2A is due to have his thyroid removed. What must be checked before the anaesthetic?
= Plasma metanephrines :: An unknown phaeochromocytoma can cause a fatal rise in blood pressure during surgery.
- Prolactin :: This is relevant to MEN1.
- Gastrin :: This is relevant to MEN1.
- Alpha-fetoprotein :: This has no role here.
- Chromosome breakage :: This is for Fanconi anaemia.

@m-men-2 | men | 
? A woman with MEN1 has severe stomach ulcers and diarrhoea. Which tumour is most likely?
= Gastrinoma :: It makes too much gastrin, so the stomach makes too much acid.
- Medullary thyroid cancer :: This causes diarrhoea, but belongs to MEN2.
- Phaeochromocytoma :: This gives headache, sweating and hypertension.
- Prolactinoma :: This causes loss of periods and milk production.
- Insulinoma :: This causes hypoglycaemia.

@m-men-3 | men | 
? A man of 22 is 201 cm tall and has a growth hormone tumour. His uncle had acromegaly. MEN1 testing is negative. Which gene is next?
= AIP :: It causes large growth hormone tumours in young people, with low penetrance in families.
- RET :: This does not cause pituitary tumours.
- FBN1 :: Marfan syndrome causes height without a pituitary tumour.
- CDC73 :: This causes parathyroid and jaw tumours.
- SDHB :: Paraganglioma is the main tumour.

@m-men-4 | men | 
? A woman of 35 has hypercalcaemia from a parathyroid cancer. Her mother had bony nodules in the jaw. Which gene fits?
= CDC73 :: It causes parathyroid tumours, including cancers, with jaw and renal lesions.
- CASR :: This causes mild, benign hypercalcaemia.
- MEN1 :: Parathyroid cancer and jaw tumours are not typical.
- PTCH1 :: Jaw cysts occur, but calcium is normal.
- APC :: Osteomas occur, but calcium is normal.

@m-renal-1 | renal | 
? A woman of 32 has many painful cutaneous nodules and had fibroids removed at 27. Her brother died at 38 from renal cancer. Which gene is most likely?
= FH :: Skin and uterus leiomyomas with aggressive papillary renal cancer point to this gene.
- FLCN :: This gives painless facial papules, pulmonary cysts and slower renal tumours.
- MET :: This gives type 1 papillary tumours without cutaneous signs.
- VHL :: This gives clear cell cancer, with eye and brain tumours.
- TSC1 :: This gives fatty renal tumours and different cutaneous signs.

@m-renal-2 | renal | 
? A boy of 5 has inherited his father’s VHL variant. Which check should already be in place?
= A yearly ophthalmic examination :: Retinal haemangioblastomas can appear in childhood and threaten sight.
- Yearly brain MRI from birth :: Brain and spine MRI starts later, at about 16 in UK advice.
- Yearly colonoscopy :: Colorectal cancer is not part of VHL.
- Nephrectomy :: Tumours are watched, and treated by size.
- No checks until 18 :: Eye and adrenal tumours can come before this.

@m-renal-3 | renal | 
? A man with renal tumours on both sides has type 1 papillary cancer. His mother had the same. There are no other signs. Which gene is most likely?
= MET :: Activating variants cause many type 1 papillary renal tumours and little else.
- FH :: This causes aggressive papillary cancer, with skin and uterus leiomyomas.
- VHL :: This causes clear cell cancer.
- SDHB :: This usually comes with paraganglioma.
- PTEN :: This has skin and breast signs.

@m-renal-4 | renal | 
? A man of 26 has a pneumothorax. A CT scan shows several cysts low in both lungs. His father has renal cancer and skin-coloured papules on his nose. What advice helps him most, besides gene testing?
= Do not smoke, and start renal MRI :: Birt-Hogg-Dubé syndrome carries a renal tumour risk, and smoking harms the lungs further.
- Have yearly brain MRI :: Brain tumours are not part of this condition.
- Have the pulmonary cysts all removed :: Surgery is only for repeated collapse.
- Avoid all exercise :: Diving and flying need advice, but normal exercise is fine.
- Have a colonoscopy each year from now :: This is not advised.

@m-renal-5 | renal | skip
? The affected people in this family have phaeochromocytomas. The woman in the middle generation is 45 and well, with normal scans. What best explains the tree?
= She is a carrier without signs :: Her father and son are both affected, so she must carry it. This is reduced penetrance.
- Her son has a de novo variant, not hers :: The same rare disease in his grandfather makes this very unlikely.
- The condition is recessive :: An affected grandfather and grandson through a well daughter fits dominant better.
- The condition is mitochondrial :: Her father could not have passed it on.
- She is not her father’s child :: Her son’s disease shows that the variant came through her.

@m-gorlin-1 | gorlin | 
? A child of 4 with a PTCH1 variant has a medulloblastoma. Why is radiotherapy avoided where safe?
= It triggers many basal cell cancers :: Skin in the treated field can develop large numbers of tumours within a few years.
- It does not reach the cerebellum :: It does, and is often used in other children.
- These tumours never need treatment :: They do need treatment.
- It causes jaw cysts to burst :: This is not the reason.
- It destroys the PTCH1 gene in every cell :: This is not how the risk arises.

@m-gorlin-2 | gorlin | 
? A child of 9 has three meningiomas of the clear cell type in the spine. NF2 testing is negative. Which gene is most likely?
= SMARCE1 :: It is linked to clear cell meningiomas in children and young adults.
- PTCH1 or SUFU :: Medulloblastoma and skin cancers are the main tumours.
- RB1 :: This causes ocular tumours and sarcoma.
- MEN1 :: Meningioma can occur, but not as the main sign in childhood.
- APC :: This is linked to medulloblastoma, not meningioma.

@m-gorlin-3 | gorlin | 
? A man of 30 has several painful schwannomas on his limbs. Hearing and brain MRI are normal, with no vestibular tumours. Which genes should be considered?
= LZTR1 and SMARCB1 :: These cause schwannomatosis without the typical NF2 picture.
- NF1 and SPRED1 :: These cause café-au-lait macules, and the tumours are neurofibromas.
- TSC1 and TSC2 :: These do not cause schwannomas.
- VHL and SDHB :: These do not cause painful limb schwannomas.
- PTCH1, SUFU and PTCH2 :: These cause Gorlin syndrome.

@m-testing-1 | testing | 
? A TP53 variant is found at 48% of reads in a lung cancer sample. The patient is 72. What is the most likely origin?
= The tumour itself :: TP53 changes are very common in cancers, so most do not come from the germline.
- The germline, as it is near 50% :: The share alone cannot prove this, and TP53 is often changed in tumours.
- A sample swap :: Nothing suggests this.
- His mother :: This assumes that it is inherited.
- Clonal blood cells in every case :: This is possible at low levels, but not the likeliest here.

@m-testing-2 | testing | 
? A woman with breast cancer has a negative R208 panel. Her mother and sister had breast cancer in their 40s. What does the negative result mean for her daughters?
= Their risk is still raised by family history :: No gene has been found, but shared risk remains. Use CanRisk to plan screening.
- They are at population risk :: This applies only when a known family variant is absent.
- They should each have the same panel now :: Testing well relatives after a negative panel adds little.
- They need risk-reducing surgery :: The figures do not support this without assessment.
- The family’s cancers were caused by the environment :: This has not been shown.

@m-rare-1 | rare | 
? A baby’s father had retinoblastoma in both eyes. His RB1 variant is known. The mother is 20 weeks pregnant and declines invasive tests. What is the best plan?
= Test cord blood at birth :: Tumours can be present at birth, so the result is needed quickly.
- Wait until the child is 5 and then test :: Most tumours appear before this age.
- Examine the eyes only if leukocoria is seen :: Sight may already be lost.
- Give radiotherapy to both eyes at birth :: This would cause harm, including other cancers.
- Reassure, as the mother is well :: The child has a 1 in 2 risk from the father.

@m-rare-2 | rare | 
? A man of 28 has a CDH1 variant, found because three relatives had diffuse gastric cancer. His endoscopy is normal. Why is this not fully reassuring?
= Early cancers are hidden :: Small groups of signet ring cells are easily missed, so surgery is discussed in confirmed families.
- The cancer starts in the lung :: It starts in the stomach lining.
- Endoscopy cannot reach the stomach :: It reaches it well.
- Men have no stomach risk with CDH1 :: Both sexes are at risk.
- CDH1 causes only colorectal cancer :: Stomach and lobular breast cancer are the main risks.

@m-rare-3 | rare | 
? A man of 35 with Fanconi anaemia had a successful bone marrow transplant at 12. What is now his main cancer concern?
= Cancer of the mouth and throat :: Solid cancers rise sharply in adult life, above all after transplant. Regular checks are vital.
- Leukaemia from his own marrow only :: The transplant has greatly reduced this.
- Retinoblastoma :: This is an early childhood tumour with another cause.
- None, as the transplant is a full cure :: Other tissues still have the repair fault.
- Thyroid cancer from the donor :: This is not a known pattern.

@m-delay-1 | delay | 
? A man with a balanced 11;22 translocation has a child with delay, preauricular pits and a cleft palate. Which finding is most likely in the child?
= An extra small derivative chromosome 22 :: Emanuel syndrome follows 3 to 1 segregation of the common 11;22 translocation.
- A deletion of 22q11.2 :: This is a different condition with a new deletion in most.
- Trisomy 11 :: This is not compatible with life.
- Ring chromosome 22 :: This does not arise from this translocation.
- The same balanced translocation, which explains the delay :: Balanced carriers are usually well.

@m-delay-2 | delay | 
? A child with mild delay has a 22q11.2 duplication. Her well father has it too. What is best to say?
= It may add to her difficulties :: Many carriers are well, so keep looking for other causes.
- It explains everything :: This could stop the search too soon.
- It is the same as DiGeorge syndrome :: That is the deletion.
- Her father must be mistaken about his health :: Well carriers are common.
- Her siblings have a 1 in 4 risk :: Each has a 1 in 2 chance of inheriting it.

@m-delay-3 | delay | 
? A child is diagnosed with 22q11.2 deletion syndrome at 11 months. The MMR vaccine is due next month. What should be checked first?
= T cell numbers and function :: Live vaccines are safe only if immunity is good enough.
- Hearing :: This matters, but does not affect vaccine safety.
- Renal ultrasound :: This is needed, but not for this decision.
- Blood group :: This is not relevant.
- Nothing, as all vaccines are safe for every child :: Live vaccines can harm children with poor T cell immunity.

@m-delay-4 | delay | 
? First cousins have a child with severe delay and an array showing several long identical regions, 7% in total. What is the main use of this finding?
= It shows where a recessive gene may lie :: The total fits their known relationship, and genome testing can focus on these regions.
- It proves uniparental disomy :: This would affect one chromosome.
- It is the cause of the delay :: Identical regions are not harmful in themselves.
- It shows that the parents are brother and sister :: This would be about 25%.
- It rules out a dominant cause :: New dominant variants are still possible.

@m-delay-5 | delay | 
? A toddler has moderate delay, micrognathia and a high-arched palate. A 1p36 deletion is found. Which problem should be looked for?
= Seizures and cardiomyopathy :: Both are common in 1p36 deletion, with hearing loss and hypotonia.
- Liver failure :: This is not typical.
- Premature ageing of skin and arteries :: This is not typical.
- Early leukaemia :: This is not typical.
- Lens dislocation :: This suggests Marfan syndrome or homocystinuria.

@m-delay-6 | delay | 
? Trio genome testing in a child with severe delay is normal. What is the most useful long-term plan?
= Ask for the data to be reviewed in time :: New gene findings solve a useful share of old cases, often after 2 to 3 years or a new sign.
- Tell the family that the cause is not genetic :: A normal result does not prove this.
- Repeat blood sampling every month :: This adds nothing.
- Discharge with no route back :: The family needs a way to return.
- Test distant cousins :: This would not help.

@m-recessive-1 | recessive | 
? A newborn has a raised trypsinogen on screening and one CFTR variant. Sweat chloride is 42 mmol/l. The child is well. What is this called in the UK?
= CF screen positive, inconclusive diagnosis :: The sweat test is in the grey zone, so the child needs follow-up by a CF team.
- Cystic fibrosis :: This needs 60 mmol/l or more, or two proven disease-causing variants.
- A healthy carrier with a normal sweat test :: A normal result is under 30.
- A laboratory error :: Such results are well known.
- Primary ciliary dyskinesia :: This is not found by CF screening.

@m-recessive-2 | recessive | 
? A woman with sickle cell trait is 9 weeks pregnant. Which partner result gives a 1 in 4 risk of severe sickle disease in the baby?
= Haemoglobin C trait :: A child with both S and C has sickle cell disease of the HbSC type.
- A normal full blood count with normal HbA2 :: This partner carries nothing relevant.
- Hereditary spherocytosis :: This does not combine to cause sickle disease.
- Iron deficiency :: This is not inherited in this way.
- Alpha thalassaemia with one gene missing :: This does not cause sickle disease with HbS.

@m-recessive-3 | recessive | 
? A man with severe haemophilia B has a pregnant daughter. The fetus is male. Which advice on birth is right?
= Avoid ventouse, forceps and scalp clips :: The baby has a 1 in 2 risk, and these can cause bleeding in the head.
- No special plan, as she is only a carrier :: Carriers’ sons are at high risk.
- Give aspirin to the mother :: This raises bleeding risk.
- Give the baby an injection into muscle at once :: This can cause a large bruise. Use other routes until tested.
- Test the baby at 5 years :: Test cord blood at birth.

@m-recessive-4 | recessive | 
? A woman is a carrier of severe haemophilia A. Her factor VIII is 28%. She needs a tooth removed. What should be done?
= Plan it with the haemophilia centre :: Some carriers have low levels and bleed. She may need treatment before the procedure.
- Nothing, as carriers never bleed too much :: This is wrong and can lead to harm.
- Refuse to remove the tooth :: It can be done safely with a plan.
- Give factor IX :: This is for haemophilia B.
- Test her daughters first :: This does not help her now.

@m-recessive-5 | recessive | 
? A baby has Hb electrophoresis showing only HbF at birth and no HbA. Both parents have small red cells and HbA2 of 5%. What is most likely?
= Beta thalassaemia major :: No normal adult haemoglobin is made. Anaemia appears as HbF falls.
- Sickle cell disease :: HbS would be present.
- Hb Barts hydrops :: This causes severe illness before birth.
- Normal for a newborn :: Term babies have some HbA.
- Iron deficiency in the baby :: This does not remove HbA.

@m-recessive-6 | recessive | 
? A man of 45 is homozygous for p.Cys282Tyr with ferritin of 1,400 µg/l. What should be assessed before you say that the outlook is good?
= Hepatic fibrosis :: Ferritin over 1,000 raises the chance of cirrhosis, which carries a lasting cancer risk.
- Renal cysts and stones :: These are not linked.
- Pulmonary function :: This matters in alpha-1 antitrypsin deficiency.
- Bone marrow :: This is not needed.
- Colour vision :: This is not affected.

@m-recessive-7 | recessive | 
? Why do men with cystic fibrosis usually need help to have children?
= They have no vas deferens :: Sperm are made but cannot leave. Retrieval with ICSI often works.
- They make azoospermia at all :: Sperm production is usually normal.
- Their sperm carry an extra chromosome :: This is not so.
- They have low testosterone from birth :: Hormones are usually normal.
- Their treatment destroys sperm :: This is not the main cause.

@m-recessive-8 | recessive | 
? A newborn’s blood spot shows HbFS. His mother has HbAS. His father says that he was “tested and clear” in another country. What is right?
= Repeat the father’s haemoglobin tests :: He may have beta thalassaemia trait or HbS missed by a simple screen.
- Tell the couple that the baby is a carrier :: HbFS with no HbA suggests disease.
- Tell the mother that paternity is in doubt :: This is not the first step and may be wrong.
- Repeat the baby’s test at 5 years :: Penicillin should start by 3 months.
- Start the baby on iron :: This is not the treatment.

@m-multi-1 | multi | 
? A boy of 8 has blood in his urine with every cold. His mother has microscopic blood in her urine, and her brother has renal failure and hearing loss. Which treatment protects his kidneys?
= An ACE inhibitor :: Started early in Alport syndrome, it delays renal failure.
- Steroids for life :: They do not help Alport syndrome.
- Removal of the tonsils :: This does not treat the cause.
- Plasma exchange :: This is for other renal diseases.
- A gluten-free diet :: This has no role.

@m-multi-2 | multi | 
? A baby of 5 weeks has diabetes with a glucose of 32 mmol/l. Why is urgent genetic testing so useful?
= Tablets may replace insulin :: Most babies with KCNJ11 or ABCC8 variants respond to sulfonylureas, with better brain outcome.
- It shows that type 1 diabetes started early :: Autoimmune diabetes is rare before 6 months.
- It tells which insulin pump to buy :: Genetics does not decide this.
- It is needed before any insulin is given :: Insulin must not wait.
- It proves that the mother had diabetes :: This is a separate question.

@m-multi-3 | multi | 
? A man with HHT has a stroke. He has no hypertension or irregular pulse. What is the likely route?
= A thrombosis passed through a pulmonary vessel shunt :: Lung arteriovenous malformations let thromboses bypass the lung filter.
- A torn neck artery from fragile collagen :: This is typical of vascular Ehlers-Danlos syndrome.
- Narrow arteries from hypercholesterolaemia :: Possible, but his condition offers a clearer cause.
- Small vessel disease from NOTCH3 :: This is CADASIL.
- A thrombosis in the leg from factor V Leiden, with a normal heart and lungs :: It needs a route to the brain.

@m-multi-4 | multi | 
? A couple’s baby died with huge echogenic kidneys and pulmonary hypoplasia. Both parents have normal renal ultrasound. What is the risk for the next baby?
= 1 in 4 :: This fits autosomal recessive polycystic kidney disease (PKHD1).
- 1 in 2 :: This fits dominant disease, in which a parent usually has cysts.
- Under 1% :: This is wrong for a recessive disease.
- 1 in 4 for boys only :: Sex does not matter.
- Certain :: Most pregnancies are not affected.

@m-multi-5 | multi | 
? A man of 25 has renal failure. His urine has little protein, and his kidneys are normal in size. His father and aunt had gout in their teens. Which gene is most likely?
= UMOD :: Dominant tubulointerstitial kidney disease causes bland urine, early gout and slow renal failure.
- COL4A5 :: Haematuria and hearing loss are expected.
- PKD1 :: Large cystic kidneys are expected.
- NPHS1 :: Heavy protein loss from birth is expected.
- CTNS :: Fanconi syndrome in infancy is expected.

@m-multi-6 | multi | 
? A woman with a GCK variant is pregnant. The fetus is large on scan. What does this suggest about the fetus?
= It has not inherited the variant :: A fetus without it makes extra insulin in response to her glucose, and grows large.
- It has inherited the variant :: Its set point would match hers, and growth would be normal.
- It has Beckwith-Wiedemann syndrome :: Her glucose is the likelier cause.
- It has a fatal condition :: It does not.
- It will have type 1 diabetes :: There is no link.

@m-multi-7 | multi | 
? A child has tendon xanthomas and an LDL cholesterol of 15 mmol/l. Both parents have LDL of about 6. What is most likely?
= Homozygous familial hypercholesterolaemia :: Biallelic pathogenic variants give very high levels and heart disease in childhood.
- Simple dietary excess :: Diet does not cause this level or tendon xanthomas.
- Lipoprotein lipase deficiency :: This raises triglycerides, not LDL.
- Heterozygous familial hypercholesterolaemia :: Levels would be similar to the parents’.
- Abetalipoproteinaemia :: LDL is absent in this condition.

@m-sensory-1 | sensory | 
? A family tree shows deafness after antibiotics in a woman, her brother and her daughter. Which test should be done before planned gentamicin in another daughter?
= m.1555A>G :: This maternal variant makes the inner ear very sensitive to aminoglycosides.
- GJB2 sequencing :: This is recessive and not linked to drugs.
- SLC26A4 sequencing :: This is linked to a wide vestibular aqueduct.
- NF2 sequencing :: This causes vestibular tumours.
- No test, as gentamicin is always safe at normal levels :: Harm can occur even at normal levels in carriers.

@m-sensory-2 | sensory | 
? A couple are both deaf because of GJB2 variants on both copies. They ask about the hearing of their children. What do you say?
= All are expected to be deaf :: Each parent can pass on only a pathogenic variant.
- 1 in 4 will be deaf :: This is for two hearing carriers.
- 1 in 2 will be deaf :: This is for one deaf parent and one carrier.
- None will be deaf :: This is possible only if their causes were in different genes.
- It cannot be predicted at all :: The genes are known, so it can.

@m-sensory-3 | sensory | 
? A toddler has leukocoria in a family photograph. What is the right speed of referral?
= Urgent, within days :: Retinoblastoma must be excluded quickly to save sight and life.
- Routine, within 18 weeks :: This delay could be dangerous.
- After a gene test :: The eye must be seen first.
- Only if the child complains :: Toddlers do not report visual loss in one eye.
- None, as flash photographs always do this :: The usual flash effect is red, not white.

@m-sensory-4 | sensory | 
? A man of 28 with RPE65-related retinal disease asks about gene therapy. Which finding makes it possible for him?
= Enough living retinal cells :: The treatment adds a working gene to cells that are still alive.
- Complete loss of light perception :: By this stage there are too few cells.
- A single variant only :: Disease needs two variants, and so does eligibility.
- An affected parent :: The condition is recessive, and this does not matter.
- A cataract in both eyes :: This is not a condition for treatment.

@m-sensory-5 | sensory | 
? A baby has pale hair, pale irises, nystagmus and easy bruising. The family is from Puerto Rico. Which condition must be excluded?
= Hermansky-Pudlak syndrome :: Albinism with defective platelets. Pulmonary fibrosis can follow in adult life.
- Waardenburg syndrome type 2A :: This has patches of lost pigment and deafness, not bruising.
- Phenylketonuria :: Hair may be pale, but bruising and nystagmus are not typical.
- Vitiligo :: This is patchy and acquired.
- Congenital glaucoma :: Eyes are large and cloudy.

@m-sensory-6 | sensory | 
? A boy of 9 has poor central vision and a spoke-like pattern at the centre of the retina. His mother’s father had the same. Which inheritance fits?
= X-linked recessive :: X-linked retinoschisis (RS1) passes from an affected man through a well daughter to her son.
- Mitochondrial :: A man would not pass it on.
- Autosomal recessive :: Two generations linked by a well mother makes this less likely.
- Autosomal dominant with full penetrance :: His mother would be affected.
- Y-linked :: It would pass from father to son.

@m-behave-1 | behave | 
? A couple have one son with autism and normal genetic tests. What is the approximate chance for the next child?
= About 10 to 20% :: Studies of younger siblings give this range. It is higher for boys.
- Under 1% :: This is close to the figure for a de novo variant, not for autism without a known cause.
- 25%, as it is recessive :: Most autism does not follow this pattern.
- 50% :: This is too high for one affected child.
- It is no higher than for anyone else :: Family studies clearly show a raised risk.

@m-behave-2 | behave | 
? A woman’s brother has schizophrenia. She has no symptoms and asks for a gene test. What is best?
= Explain that no useful test exists for her :: Her risk is about 1 in 10 at most, and polygenic scores do not guide care.
- Offer a polygenic score :: This does not give a clinically useful answer.
- Offer 22q11.2 testing to her straight away :: Test her brother first if he has suggestive features.
- Tell her that she will be ill by 30 :: Most siblings are never affected.
- Tell her that there is no family risk :: The risk is raised.

@m-behave-3 | behave | 
? A man of 24 with psychosis has a nasal voice, a repaired congenital heart defect and mild intellectual disability. Which test is most useful?
= Microarray for 22q11.2 deletion :: About 1 in 4 adults with this deletion develop a psychotic illness.
- HTT repeat test :: His age and other features do not fit Huntington disease.
- FMR1 repeat test :: A congenital heart defect and nasal voice do not fit.
- No test, as psychosis is never genetic :: Some people have a clear chromosome cause.
- BRCA2 testing :: This has no link.

@m-behave-4 | behave | 
? A girl of 7 has severe constipation, seizures, little speech and little response to pain. Ring chromosome 22 is found. Besides seizures, which long-term risk is special to the ring?
= NF2-type tumours :: Loss of the ring from some cells removes a copy of NF2.
- Colorectal polyps :: These are not linked.
- Renal calculi :: These are not the special risk.
- Early menopause in women :: This is not the known risk.
- Retinoblastoma :: This is linked to 13q14.

@m-systems-1 | systems | 
? A term baby is dyspnoeic within hours. Lungs look hazy, and extra surfactant helps only briefly. A sister died in the same way. Which genes are most likely?
= SFTPB or ABCA3 :: These recessive surfactant disorders cause severe lung failure in term babies.
- CFTR :: Lung disease begins later.
- BMPR2 or EIF2AK4 :: This causes pulmonary hypertension, mostly in adults.
- SERPINA1 :: Lung disease begins in adult life.
- DNAH5 :: Respiratory complications are usually milder, with a lobar collapse.

@m-systems-2 | systems | 
? A 30-year-old has daily wet cough since birth, chronic sinus disease and a heart on the right side. He and his wife cannot conceive. What is the likely cause of the infertility?
= Sperm that do not swim :: Primary ciliary dyskinesia affects sperm tails as well as airway cilia.
- Absent vas deferens :: This is typical of cystic fibrosis, which does not reverse the heart.
- A 47,XXY karyotype :: This does not explain his chest or heart.
- A Y chromosome deletion :: This does not explain his chest or heart.
- Low pituitary hormones :: This does not explain his chest or heart.

@m-systems-3 | systems | 
? A boy of 2 has eczema, repeated otitis media and epistaxis that will not stop. Platelets are 30 and very small. Which gene is most likely?
= WAS :: Small platelets are the key clue to Wiskott-Aldrich syndrome.
- BTK :: Platelets are normal.
- GP1BA :: Platelets are giant.
- CYBB :: Abscesses and fungal infection are typical, and platelets are normal.
- RUNX1 :: Platelet size is normal, and eczema is less typical.

@m-systems-4 | systems | 
? A woman of 28 with one factor V Leiden variant has never had a thrombosis. She asks about contraception. Which is the best advice?
= Avoid the combined pill :: Oestrogen adds to her risk. Progestogen-only methods and coils are suitable.
- Take warfarin for life :: Her risk without a thrombosis does not justify this.
- Take the combined pill with aspirin :: Aspirin does not remove the risk.
- Avoid all hormones :: Progestogen-only methods are generally suitable.
- Have no children :: Most pregnancies go well, with an assessment of risk.

@m-systems-5 | systems | 
? A baby of 3 weeks is still jaundiced and has pale stools. Which test is most urgent?
= Split bilirubin :: A high conjugated share suggests biliary atresia, and surgery works best early.
- UGT1A1 sequencing :: This is for unconjugated jaundice.
- Blood group only :: This looks for haemolysis in the first days.
- Sweat test :: This can wait.
- No test, as breast milk jaundice is common :: Pale stools are never normal.

@m-systems-6 | systems | 
? A 14-year-old of Turkish origin has had fevers lasting 2 days with severe abdominal pain since the age of 5. She is well between attacks. Which treatment prevents the most serious complication?
= Colchicine :: It prevents attacks and amyloid renal disease in familial Mediterranean fever.
- Penicillin :: This is not an infection.
- Removal of the appendix :: Pain may lead to this, but it does not treat the cause.
- Antihistamines :: These do not help.
- Iron tablets :: These do not help.

@m-hd-1 | hd | 
? A 7-year-old has stiffness, seizures and falling school performance. His father has chorea at 32. What explains the early onset?
= A large expansion passed on by his father :: CAG repeats tend to grow in sperm. Juvenile disease often has over 60 repeats.
- A second de novo variant in the child :: This is not needed to explain it.
- Two copies from related parents :: One expanded copy is enough.
- An infection at birth :: This does not fit the family.
- A large expansion that always comes from mothers :: Large jumps are mostly from fathers.

@m-hd-2 | hd | 
? A man at 50% risk of Huntington disease wants embryo testing but does not want to know his own status. What is possible?
= Exclusion testing :: Embryos with a copy from the affected grandparent are not used. His own result is not revealed.
- Direct testing with the result hidden from the clinic :: This can disclose his status and is hard to keep secret.
- Nothing at all :: Options do exist.
- NIPT for chromosomes :: This does not detect HTT expansions.
- Testing the baby at birth instead :: Children are not tested for this adult-onset disease.

@m-hd-3 | hd | 
? A woman of 52 has had 2 years of rude behaviour, sweet cravings and loss of empathy. Memory is fair. Her father had the same at 58. What is most likely?
= Frontotemporal dementia :: Behaviour change comes before memory impairment. C9orf72, MAPT and GRN are key genes.
- Alzheimer disease from PSEN1 :: Memory impairment usually comes first.
- Huntington disease :: Movement signs are expected.
- CADASIL :: Migraine and strokes are expected.
- Prion disease :: This moves much faster.

@m-hd-4 | hd | 
? A family has Alzheimer disease starting at 40 to 48 in three generations. Which gene is most likely?
= PSEN1 :: It is the commonest cause of dominant early-onset Alzheimer disease.
- APOE :: This changes risk in common late-onset disease. It is not used for prediction.
- MAPT :: This causes frontotemporal dementia.
- NOTCH3 :: This causes CADASIL.
- SNCA :: This causes parkinsonism with dementia.

@m-hd-5 | hd | 
? A man with chorea has a normal HTT test. His sister has motor neurone disease. Which test is next?
= C9orf72 expansion :: It is the commonest look-alike of Huntington disease in the UK.
- Repeat HTT testing every year :: The result will not change.
- BRCA1 :: This has no link.
- FXN expansion alone :: This gives ataxia in most.
- Karyotype :: This would not help.

@m-hd-6 | hd | 
? A 21-year-old woman at 50% risk of Huntington disease asks for the result on the same day, before an interview for the army next week. What is best?
= Offer the usual steps :: Time and support lower the risk of harm. The choice stays with her.
- Test today, as she is an adult :: She has the right to be tested, but not without preparation.
- Refuse ever to test her for this :: She has a right to know.
- Tell the army of her risk :: This breaks confidentiality.
- Ask her mother to decide :: She is an adult who can decide.

@m-muscle-1 | muscle | 
? A boy of 4 with Duchenne muscular dystrophy has a DMD deletion that is not found in his mother’s blood. She is pregnant with a boy. What do you advise?
= Offer prenatal testing for the variant :: She may be mosaic in her eggs. The risk to the next child is several per cent.
- No test is needed, as her blood is clear :: This misses germline mosaicism.
- The risk is 1 in 2 :: This is for a proven carrier with a male fetus.
- End the pregnancy without tests :: The fetus is probably not affected.
- Test the father :: He passes a Y to his sons.

@m-muscle-2 | muscle | 
? A woman carries a DMD deletion and is well. Which check does she need over the years?
= Echocardiograms :: Some carriers develop dilated cardiomyopathy.
- Muscle biopsies :: These would not change care.
- Yearly sleep studies :: These are for people with weakness.
- Colonoscopy :: This is not linked.
- None :: This misses heart disease.

@m-muscle-3 | muscle | 
? A man with myotonic dystrophy type 1 needs a gallbladder operation. Which risk must the team know about?
= Respiratory failure :: Opioids and sedatives can cause this in myotonic dystrophy. He should have an anaesthetic alert, with close monitoring afterwards.
- Malignant colorectal polyps :: This is not the key risk for this operation.
- Severe bleeding from thrombocytopenia :: This is not a feature.
- Allergy to all antibiotics :: This is not a feature.
- Adrenal failure :: This is not a typical feature.

@m-muscle-4 | muscle | 
? A baby of 3 months has a bell-shaped thorax, no reflexes, tongue flicker and an alert face. What should happen today?
= Send an urgent SMN1 test :: This is likely SMA type 1. Each week without treatment costs motor neurons.
- Wait for a muscle biopsy :: It is not needed and causes delay.
- Repeat the examination in 3 months :: Permanent weakness would follow.
- Send a full exome and wait :: The result is slower, and SMN1 copy number may be missed.
- Give steroids :: These do not treat SMA.

@m-muscle-5 | muscle | 
? A man has weak shoulders and hips from 25, with very raised CK. He cannot stand on tiptoe. Which gene is most likely?
= DYSF :: Early calf weakness with very raised CK is typical of dysferlin disease.
- SMN1 :: CK is only mildly raised.
- PMP22 :: This affects nerves, with a normal or mildly raised CK.
- DMPK :: Hand and face weakness with grip myotonia are typical.
- PABPN1 :: This starts late, with ptosis and dysphagia.

@m-muscle-6 | muscle | 
? In a family with neuropathy, affected men have several affected daughters and no affected sons. Men are worse than women. Which gene fits?
= GJB1 :: X-linked Charcot-Marie-Tooth disease never passes from father to son.
- PMP22 :: Male-to-male transmission would be expected.
- MFN2 :: This is usually autosomal dominant.
- MPZ :: This is usually autosomal dominant.
- GDAP1 :: Father-to-son transmission is possible.

@m-muscle-7 | muscle | 
? A man of 58 has ptosis and dysphagia. His mother and grandfather were the same after 50. Which test is best?
= PABPN1 repeat size :: Oculopharyngeal muscular dystrophy starts late, with lids and swallowing.
- DMPK repeat size :: Grip myotonia and early cataract would be expected.
- Mitochondrial DNA from his father :: His father is not part of the affected line.
- SMN1 copy number :: This does not present like this.
- Dystrophin staining :: This is for Duchenne or Becker disease.

@m-child-1 | child | 
? A newborn is very hypotonic, with a weak cry and poor suck. Reflexes are present, CK is normal and methylation at 15q11 is abnormal. What should parents expect in later childhood?
= Constant hunger :: Prader-Willi syndrome changes from poor feeding to overeating.
- Loss of all muscle strength :: Tone improves with time.
- Blindness by 5 :: This is not a feature.
- A normal appetite for life :: This is not the usual course.
- Early death from heart failure :: Obesity-related problems are the main threat.

@m-child-2 | child | 
? A happy 3-year-old has no words, a broad-based gait, seizures and microcephaly. Methylation at 15q11 is normal. What is the next test?
= UBE3A sequencing :: About 1 in 10 people with Angelman syndrome have normal methylation and a UBE3A variant.
- Repeat the methylation test :: The first result is reliable.
- HTT repeat test :: This does not fit.
- MECP2 testing only :: Rett syndrome is possible, but UBE3A fits better.
- No test, as Angelman syndrome is excluded :: Normal methylation does not exclude it.

@m-child-3 | child | dupX
? A boy of 1 has roving eye movements from birth, hypotonia and slow progress. MRI shows very little myelin. His dosage chart is shown. What is the usual inheritance?
= X-linked :: A PLP1 duplication is the commonest cause of Pelizaeus-Merzbacher disease.
- Mitochondrial :: PLP1 lies on the X chromosome.
- Autosomal recessive :: This fits some similar conditions, but not PLP1.
- Autosomal dominant from the father :: A father passes a Y to his son.
- Not inherited :: Many mothers are carriers.

@m-child-4 | child | 
? A child of 2 has mirror movements, microcephaly and infantile spasms. MRI shows lissencephaly. The array shows a 17p13.3 deletion. Why test the parents’ chromosomes?
= One may carry a balanced translocation :: About 1 in 5 cases of Miller-Dieker syndrome come from a parental rearrangement, with a high recurrence risk.
- They may have the same deletion :: They would be severely affected.
- To confirm paternity :: This is not the purpose.
- To find uniparental disomy :: The array shows a deletion.
- It is never useful :: It can change the risk greatly.

@m-child-5 | child | 
? A girl of 4 stops talking over 3 months. She has rare seizures. A sleep EEG shows almost constant spikes. Which gene is linked to this picture?
= GRIN2A :: Landau-Kleffner syndrome is part of this group. Treating sleep spikes may help speech.
- SCN1A :: Early febrile seizures would be expected.
- MECP2 :: Hand use is lost, with hand wringing.
- CLN2 (TPP1) :: Loss of ambulation and vision follow quickly.
- FMR1 :: Regression with sleep spikes is not typical.

@m-child-6 | child | 
? A baby has seizures from day 1 that do not respond to three drugs. The mother felt jerking in pregnancy. What should be tried at once?
= Pyridoxine :: Vitamin B6-dependent epilepsy is treatable. Have respiratory support ready.
- A ketogenic diet before any other step :: This is for GLUT1 deficiency and is not the first emergency step.
- Valproate :: This can be dangerous in some newborn metabolic diseases.
- Levodopa :: This treats dopamine disorders.
- Watchful waiting :: Continuing seizures harm the brain.

@m-ataxia-1 | ataxia | 
? A man of 62 has slow walking problems, a burning feeling in his feet and a long-standing dry cough. Balance organs are weak bilaterally. Which test is best?
= RFC1 repeat test :: CANVAS combines ataxia, sensory nerve loss and vestibular failure. Cough is a common early clue.
- FMR1 repeat test alone :: Tremor and a family history of delay would be clues.
- ATM sequencing :: This starts in early childhood.
- HTT repeat test :: Chorea and behaviour change are expected.
- SMN1 copy number :: This does not cause ataxia.

@m-ataxia-2 | ataxia | 
? A woman of 40 with ataxia loses colour vision. Her father had ataxia, and her nephew died as an infant with a severe form. Which type is most likely?
= SCA7 :: It affects the retina, and the CAG repeat can grow greatly, above all from fathers.
- SCA6 :: This is late and mild, without visual loss.
- SCA3 :: Eye movement signs and proptosis are typical, not retinal loss.
- Friedreich ataxia :: This is recessive.
- Ataxia-telangiectasia :: This is recessive and starts in early childhood.

@m-ataxia-3 | ataxia | 
? A boy of 11 with autism-like behaviour has spastic legs and falls. Morning cortisol is low and ACTH is high. What does his mother’s carrier status mean for her own health?
= She may get spastic legs in later life :: Most women with an ABCD1 variant develop some spinal cord signs by 60.
- She will have adrenal failure in childhood :: This is rare in women.
- She has no risk, as she has two X chromosomes :: This is out of date.
- She will have childhood cerebral disease :: This is a risk for boys.
- She needs a bone marrow transplant now :: This is for early cerebral disease in boys.

@m-ataxia-4 | ataxia | 
? A child of 18 months stops walking and is irritable. MRI shows white matter disease. Arylsulfatase A is low, but urine sulfatides are normal. What is the best reading?
= A benign variant is possible :: Pseudodeficiency gives low enzyme without disease, so look for another cause.
- Metachromatic leukodystrophy is proven :: Raised sulfatides or gene results are needed.
- The laboratory has made an error :: This pattern is well known.
- Transplant should be booked :: The diagnosis is not made.
- White matter disease is excluded :: MRI shows it clearly.

@m-ataxia-5 | ataxia | 
? A man of 30 with Friedreich ataxia feels well in himself. Which two checks matter most each year?
= Heart and glucose :: Cardiomyopathy is the main cause of death, and diabetes is common.
- Liver and spleen :: These are not affected.
- Kidneys and bladder stones :: These are not typical.
- Thyroid and adrenal glands :: These are not typical.
- Skin and nails :: These are not affected.

@m-brain-1 | brain | 
? A baby has a head circumference 5 SD below average at birth and normal brain structure on MRI. The parents are first cousins. Infection tests are negative. Which gene is most likely?
= ASPM :: It is the commonest cause of recessive primary microcephaly.
- PTEN :: This causes macrocephaly.
- SHH :: This causes holoprosencephaly.
- DCX :: This causes abnormal layers in the cortex.
- NSD1 :: This causes Sotos syndrome with macrocephaly.

@m-brain-2 | brain | 
? A baby boy has ventriculomegaly, thumbs bent into the palms and a narrow aqueduct. His mother’s brother was the same. Which gene is most likely?
= L1CAM :: X-linked hydrocephalus with bent-in thumbs and spasticity.
- FOXG1 :: This causes microcephaly and movement disorder.
- FGFR2 :: Craniosynostosis and limb signs are expected.
- GFAP :: This causes Alexander disease with macrocephaly.
- ARX :: Abnormal genitals and severe epilepsy are typical.

@m-brain-3 | brain | 
? A 30-year-old man has focal seizures during sleep. His mother and sister have mild focal epilepsy, each from a different brain area. MRI is normal. Which gene is most likely?
= DEPDC5 :: Familial focal epilepsy with variable foci. Penetrance is about 60%.
- CSTB :: Myoclonic jerks and slow decline are typical.
- SCN1A :: Early febrile seizures are typical.
- MT-TK :: Muscle, ear and balance signs are expected.
- TSC2 :: Cutaneous signs and tubers on MRI are expected.

@m-brain-4 | brain | 
? A newborn has one optic nerve that is small, low glucose and jaundice. MRI shows no septum between the ventricles. What must be replaced before thyroxine?
= Hydrocortisone :: Thyroxine can bring on an adrenal crisis if cortisol is low.
- Growth hormone :: It is needed later, but not first for this reason.
- Insulin :: This would worsen the hypoglycaemia.
- Vitamin B6 :: This has no role here.
- Testosterone :: This can wait.

@m-brain-5 | brain | 
? A girl has seizures, agenesis of the corpus callosum and pale round gaps in the retina. What is the usual recurrence risk?
= Under 1% :: Aicardi syndrome is thought to be new in almost all girls.
- 1 in 4 :: This would fit a recessive cause.
- 1 in 2 :: This would fit a dominant cause in a parent.
- 1 in 2 for girls only :: Affected mothers are very rare.
- About 10% :: This is too high.

@m-brain-6 | brain | 
? A man of 34 has three cavernomas on brain MRI. His father had an intracranial haemorrhage. What is the best advice for his well sister?
= Offer a gene test if his is found :: Cavernomas are dominant with reduced penetrance. Find the family variant first.
- Offer her a brain MRI every year from birth :: This is not standard.
- Reassure, as she has no symptoms :: Many carriers have no symptoms.
- Tell her to avoid all exercise :: This is not advised.
- Offer brain surgery :: This is not for a well person without imaging.

@m-movement-1 | movement | 
? A 9-year-old has twenty brief attacks of twisting each day, set off by sudden movement. Each lasts 10 seconds. She stays awake. Which drug usually works very well?
= Low-dose carbamazepine :: Paroxysmal kinesigenic dyskinesia, often due to PRRT2, responds well.
- Levodopa :: This is for dopa-responsive dystonia.
- Haloperidol :: This may add side effects without helping.
- Vigabatrin :: This is for infantile spasms.
- Acetazolamide :: This is used in episodic ataxia type 2.

@m-movement-2 | movement | 
? A man of 38 has tremor and slowness since 32. Symptoms ease after sleep. His parents are cousins and well. Which gene is most likely?
= PRKN :: The commonest recessive cause of young-onset Parkinson disease.
- LRRK2 :: This is dominant and usually starts later.
- HTT :: Chorea and a dominant pattern are expected.
- SNCA :: This is dominant, with early dementia.
- GBA1 :: This is a risk factor, not a recessive cause of this picture.

@m-movement-3 | movement | 
? A child has myoclonic jerks of the arms and neck that improve when her father drinks alcohol, and he has them too. Her grandmother carries the variant and is well. Which gene fits?
= SGCE :: Myoclonus-dystonia shows mainly when the variant comes from the father.
- TOR1A :: Alcohol does not help, and jerks are not the main sign.
- GCH1 :: Signs vary through the day and respond to levodopa.
- PRRT2 :: Attacks are brief and set off by movement.
- ATP7B :: Liver and copper signs are expected.

@m-movement-4 | movement | 
? A 6-year-old has slow growth in learning, then seizures, loss of ambulation and visual loss. Which quick blood test may identify a type that has had enzyme treatment?
= TPP1 enzyme :: CLN2 disease has been treated with cerliponase alfa given into the brain fluid.
- Creatine kinase :: This is for myopathy.
- Alpha-fetoprotein :: This is for ataxia-telangiectasia.
- Caeruloplasmin :: This is for Wilson disease.
- Phenylalanine :: This is for phenylketonuria.

@m-movement-5 | movement | 
? A teenager has dysarthria, tremor and mood change. Caeruloplasmin is low. What is the most important advice for her well brother of 12?
= Test him now :: Wilson disease is recessive, and treatment before signs prevents harm.
- Test him at 18 :: Damage may be done by then.
- Test only if he has tremor :: Liver disease can be silent.
- Reduce chocolate, with no tests :: Diet alone is not enough.
- He is safe, as boys are not affected :: Both sexes are affected.

@m-aorta-1 | aorta | 
? A 14-year-old has upward lens dislocation and an aortic root Z score of 3. He has no family history. How do the revised Ghent criteria apply?
= He meets the criteria for Marfan syndrome :: Lens dislocation with a dilated root is enough, even without a family history.
- He needs an FBN1 result first :: This is not required with both of these signs.
- He needs a systemic score of 7 as well :: This is needed only without lens dislocation.
- He needs an affected parent :: About 1 in 4 cases are de novo.
- He cannot have it, as his arms look normal :: Long arms are not essential.

@m-aorta-2 | aorta | 
? A tall man of 20 has downward lens dislocation, learning difficulties and a leg venous thrombosis. Which test comes before FBN1?
= Plasma homocysteine :: Homocystinuria looks like Marfan syndrome but is treatable.
- Karyotype :: Klinefelter syndrome does not dislocate lenses.
- Creatine kinase :: This has no role.
- Transferrin glycoforms :: This has no role.
- Sweat test :: This has no role.

@m-aorta-3 | aorta | 
? A woman with Marfan syndrome has an aortic root of 47 mm and plans a pregnancy. What is the best advice?
= Discuss root surgery before pregnancy :: Above about 45 mm the risk of dissection in pregnancy is high.
- Go ahead, with one echocardiogram at 20 weeks :: She needs close checks and is above the usual threshold.
- Stop her beta blocker and conceive :: A beta blocker is protective and usually continued.
- Never have children by any route :: Other routes and planned surgery can be discussed.
- Have an MRI only after birth :: The months around birth are the highest-risk time.

@m-aorta-4 | aorta | 
? A man of 34 has premature osteoarthritis of the knees, an aneurysm in a leg artery and a dilated aorta. His father died suddenly at 45. Which gene is most likely?
= SMAD3 :: Aneurysms with premature osteoarthritis is typical of this Loeys-Dietz type.
- COL5A1 :: Skin is stretchy with wide scars, and aneurysms are rare.
- COL2A1 :: Premature osteoarthritis occurs, with eye and palate signs, not aneurysms.
- ABCC6 :: This causes pseudoxanthoma elasticum.
- TNXB :: Skin and joints are affected, not the aorta in this way.

@m-aorta-5 | aorta | 
? A woman of 30 has very stretchy, soft skin and wide atrophic scars over her knees. Her joints are loose. Which gene is most likely?
= COL5A1 :: Classical Ehlers-Danlos syndrome.
- COL3A1 :: Skin is thin with visible veins, but not very stretchy.
- FBN1 :: Skin is not very stretchy.
- PLOD1 :: This starts at birth with hypotonia and spine curves.
- No gene is known :: This is true for the hypermobile type only.

@m-aorta-6 | aorta | 
? A man of 40 with a TGFBR2 variant has had a normal echocardiogram. What further imaging does he need?
= Artery imaging :: Loeys-Dietz syndrome can affect any artery, not only the root.
- None for 10 years :: Disease can progress quickly.
- Only a chest X-ray each year :: This misses most aneurysms.
- Leg ultrasound only :: This misses the brain, chest and abdomen.
- A bone scan :: This does not show arteries.

@m-cardiomyopathy-1 | cardiomyopathy | 
? A man of 30 with HCM has a pathogenic MYBPC3 variant. His sister of 28 tests negative for it. What follow-up does she need?
= None for this condition :: A true negative result means that she can be discharged.
- Yearly echocardiograms for life :: This is for carriers and for families without a known variant.
- A defibrillator :: There is no reason for one.
- A repeat gene test in 5 years :: The result will not change.
- Screening of her children :: She cannot pass on a variant that she does not have.

@m-cardiomyopathy-2 | cardiomyopathy | 
? A woman of 36 has dilated cardiomyopathy diagnosed a month after birth. Her brother has dilated cardiomyopathy. Which gene is the most common cause?
= TTN :: Truncating variants are found in dilated, peripartum and alcohol-related cardiomyopathy.
- MYBPC3 :: This is mainly a cause of ventricular hypertrophy.
- KCNQ1 :: This causes long QT syndrome.
- PKP2 :: This is mainly a right ventricle disease.
- FBN1 :: This affects the aorta.

@m-cardiomyopathy-3 | cardiomyopathy | 
? A man with an LMNA variant has mild conduction disease and a nearly normal cardiac size. Why is specialist care urgent?
= Malignant arrhythmias :: In LMNA disease they can come before heart failure. A defibrillator may be advised even when the heart still pumps well.
- His aorta may dissect :: This is not a feature.
- He will need a liver transplant :: This is not a feature.
- Heart failure treatment always reverses it :: It helps, but does not remove the rhythm risk.
- LMNA affects only the legs :: Muscle can be affected, but so can the heart.

@m-cardiomyopathy-4 | cardiomyopathy | 
? A boy of 15 has severe ventricular hypertrophy, short PR interval, mild learning difficulties and raised CK. His mother has cardiomyopathy at 40. Which gene is most likely?
= LAMP2 :: Danon disease is X-linked dominant. Boys are affected early and severely.
- MYH7 :: Learning difficulty, raised CK and a short PR do not fit.
- TTR :: This begins in later life.
- GAA, adult form :: Weakness is the main problem, not severe ventricular hypertrophy.
- FXN :: Ataxia would be expected.

@m-cardiomyopathy-5 | cardiomyopathy | 
? A 24-year-old athlete has a wall thickness of 14 mm. Which finding most favours cardiomyopathy over athlete’s heart?
= Deep T wave inversion in the side leads :: This is not a normal effect of training.
- A slow resting pulse :: This is usual in athletes.
- A slightly large left ventricle :: This is usual in endurance athletes.
- Thickness that falls after 3 months of rest :: This supports athlete’s heart.
- High fitness on testing :: This does not suggest disease.

@m-cardiomyopathy-6 | cardiomyopathy | 
? A man of 45 with HCM has a VUS in MYH7. His daughter of 14 asks about testing. What is right?
= Offer her cardiac surveillance, not the VUS test :: Clinical screening protects her. A VUS cannot tell her if she is at risk.
- Test her for the VUS and discharge if clear :: She may still be at risk.
- Test her for the VUS and treat if present :: The variant is not proven to be harmful.
- Do nothing until she is 18 :: Disease can appear in the teens.
- Fit a defibrillator now :: She has no signs.

@m-cardiomyopathy-7 | cardiomyopathy | skip
? This family has arrhythmogenic cardiomyopathy. The woman in the middle generation is 44, with a normal ECG and MRI. What advice does she need?
= Regular cardiac surveillance :: Her father and son are affected, so she must carry it. Signs can appear later in life.
- None, as her tests are normal :: Normal tests now do not exclude later disease.
- Her son must have a de novo variant :: His grandfather has the same condition.
- She should take up marathon running :: Endurance sport speeds up the disease.
- Her other children are not at risk :: Each has a 1 in 2 risk.

@m-cardiomyopathy-8 | cardiomyopathy | 
? A man of 70 has hereditary TTR amyloidosis. His daughter is 35 and well. When should predictive testing be discussed?
= Now, in adult life, with counselling :: She can decide. Checks usually start some years before the age at which relatives fell ill.
- Never, as there is no treatment :: There are effective drugs.
- Only when she is dyspnoeic :: Early treatment works better.
- In her young children first :: This is an adult-onset disease.
- After a heart transplant in her father :: This is not relevant.

@m-arrhythmia-1 | arrhythmia | 
? A woman of 22 collapses when her telephone rings. Her QTc is 510 ms. Potassium is normal. Which gene is most likely?
= KCNH2 :: Sudden noise is the classic trigger in long QT syndrome type 2.
- KCNQ1 :: Exercise, above all swimming, is the usual trigger.
- SCN5A :: Events are more often at rest or in sleep.
- RYR2 :: The resting QT is normal.
- PKP2 :: This affects myocardium.

@m-arrhythmia-2 | arrhythmia | 
? A child has syndactyly, a very long QT and autism. Which advice before hand surgery is vital?
= A cardiac rhythm plan :: Timothy syndrome (CACNA1C) can cause fatal arrhythmias under anaesthetic.
- No plan beyond the usual fasting :: This could be fatal.
- Antibiotics for heart valves :: This is not the main risk.
- Steroid cover :: The adrenal glands are not affected.
- Factor VIII :: Coagulation is normal.

@m-arrhythmia-3 | arrhythmia | 
? A man of 35 has Brugada syndrome with a normal gene test. Which relatives should be screened, and how?
= First-degree relatives, by ECG :: Genes explain only a minority, so a negative gene test does not end family care.
- None, as the gene test was normal :: This would miss affected relatives.
- Only his sons, as it is X-linked :: It is not X-linked.
- All relatives, by gene panel :: Without a known variant this adds little.
- Only relatives who faint :: The first event can be fatal.

@m-arrhythmia-4 | arrhythmia | 
? A baby with long QT syndrome type 1 is prescribed treatment. Which drug group is standard?
= Beta blockers :: Nadolol or propranolol are preferred.
- Macrolide antibiotics :: These lengthen the QT interval.
- Digoxin :: This is not the treatment.
- Antihistamines :: Some lengthen the QT interval.
- Calcium supplements :: These do not treat it.

@m-arrhythmia-5 | arrhythmia | 
? A man of 40 died suddenly, and no DNA was kept. His heart was normal. Which stored item may still allow testing?
= Paraffin tissue blocks :: DNA can sometimes be recovered, although quality is lower than from frozen tissue.
- His death certificate :: This holds no DNA.
- His wife’s blood :: She does not share his variants.
- His adopted son’s blood :: They are not biologically related.
- His hospital wristband :: This is not a useful source.

@m-arrhythmia-6 | arrhythmia | 
? Which finding in a sudden death makes a coroner’s referral to an expert heart pathologist most valuable?
= A structurally subtle or normal heart :: Experts often change the diagnosis, and this decides what relatives need.
- A clear road traffic injury in an older man :: The cause is known.
- A known cancer with widespread metastases :: The cause is known.
- A stroke shown on a scan before death :: The cause is known.
- A high body weight alone :: This does not decide it.

@m-chd-1 | chd | 
? A newborn has an interrupted aortic arch and a small thymus. Surgery is planned tomorrow. Which blood product advice is right?
= Irradiated, until T cells are checked :: Poor T cell immunity in 22q11.2 deletion can let donor cells attack the baby.
- Blood only from the father :: This raises the risk of graft-versus-host disease.
- No blood under any circumstances at all :: Surgery may need it.
- Any standard unit without checks :: This may be unsafe.
- Plasma only :: This does not carry oxygen.

@m-chd-2 | chd | 
? A baby with Down syndrome looks well and has no murmur on day 2. What cardiac care is needed?
= An early echocardiogram :: About half have a congenital heart defect, and an AV septal defect can be silent early.
- None, as there is no murmur :: This misses serious defects.
- A chest X-ray at 1 year :: This is too late and not sensitive enough.
- An ECG at school age :: This is too late.
- Surgery before any scan :: A diagnosis is needed first.

@m-chd-3 | chd | 
? A baby has pulmonary artery stenosis, jaundice with pale stools and a butterfly-shaped vertebra. His father has a murmur. Which gene is most likely?
= JAG1 :: Alagille syndrome varies widely, so examine the father.
- ELN :: The aorta and arteries narrow, without liver disease.
- PTPN11 :: The valve is thick, but bile ducts are normal.
- TBX5 :: Thumb and forearm signs are expected.
- CHD7 :: Ear, eye and choanal signs are expected.

@m-chd-4 | chd | 
? A woman with repaired tetralogy of Fallot is 10 weeks pregnant. Her array is normal. What should she be offered?
= A detailed fetal echocardiogram :: The risk to her baby is raised, at about 3 to 6%.
- No extra scan, as her genes are normal :: Risk is still raised.
- Immediate amniocentesis :: This is not needed without another finding.
- Ending the pregnancy :: The likely outcome is a healthy baby.
- R27 testing of the fetus :: An isolated defect in a parent does not qualify.

@m-chd-5 | chd | 
? A child has the heart on the right, a midline liver, many small spleens and a congenital heart defect. Two uncles on his mother’s side died as babies with congenital heart defects. Which gene is most likely?
= ZIC3 :: X-linked heterotaxy affects boys through carrier mothers.
- NKX2-5 :: This causes ASD with heart block.
- DNAH5 :: This is recessive and usually gives a full mirror image.
- TBX1 :: This is the key gene in 22q11.2 deletion.
- GATA4 :: Septal defects without reversed organs are typical.
`);
