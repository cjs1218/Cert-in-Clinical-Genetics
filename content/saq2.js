// The second RCPath-style short answer paper, and the order of questions in both papers.
// Parts are [question, marks, model points]; marks must equal the number of points.
SAQ.push(
  { id: 'saq-men', t: 'men', title: 'A mass in the neck', stem: 'A 34-year-old woman has medullary thyroid cancer. Her father died suddenly during a hernia operation at 41. She has two children, aged 1 and 6.', p: [
    ['Which gene should be tested, and which code applies?', 2, ['RET', 'R218, for medullary thyroid cancer at any age']],
    ['What may explain her father’s death?', 1, ['An unrecognised phaeochromocytoma']],
    ['What must she have before thyroid surgery?', 1, ['Plasma or urine metanephrines']],
    ['She has a variant at codon 634. Name the condition and two tumours or gland problems to watch for besides thyroid cancer.', 3, ['MEN2A', 'Phaeochromocytoma', 'Primary hyperparathyroidism']],
    ['Should her children be tested now? Explain.', 2, ['Yes, each has a 1 in 2 risk', 'Thyroidectomy is advised by about 5 for this codon']],
    ['How do the mechanisms of RET disease differ in MEN2 and Hirschsprung disease?', 2, ['MEN2: gain of function', 'Hirschsprung disease: loss of function']]], r: ['g_men2', 'ngtd'] },
  { id: 'saq-nf2', t: 'gorlin', title: 'Hearing loss bilaterally', stem: 'A 22-year-old man has bilateral vestibular schwannomas. Nobody else in the family is affected. NF2 testing on blood is normal.', p: [
    ['What is the diagnosis?', 1, ['NF2-related schwannomatosis']],
    ['Give the best explanation for the normal blood test.', 1, ['Mosaicism for an NF2 variant']],
    ['How could this be confirmed?', 2, ['Test DNA from two separate tumours', 'Look for the same NF2 variant in both']],
    ['A shared variant is found. How does this affect the risk to his children?', 2, ['The risk is below 1 in 2, because not all sperm carry it', 'A child who inherits it has it in every cell, so may be more severely affected']],
    ['Name three other features to look for.', 3, ['Meningioma', 'Ependymoma or spinal tumour', 'Early cataract (skin schwannoma or neuropathy also accepted)']],
    ['Name two parts of his care.', 2, ['Referral to a national NF2 service', 'Regular MRI and hearing tests']]], r: ['nf2', 'g_nf2'] },
  { id: 'saq-hd', t: 'hd', title: 'A predictive test request', stem: 'A 26-year-old man asks for a Huntington disease test. His maternal grandmother had the condition. His mother is 50, well, and has not been tested.', p: [
    ['What is his risk before testing, ignoring his mother’s age?', 1, ['1 in 4']],
    ['What does a positive result reveal about his mother?', 1, ['She carries the expansion too']],
    ['Name three topics to cover before he decides.', 3, ['His reasons, and why now', 'The effect of either result on him and his family, including his mother', 'Support and coping (work, insurance and reproductive plans also accepted)']],
    ['Interpret results of 24, 37 and 44 CAG repeats.', 3, ['24: normal', '37: reduced penetrance, so he may or may not develop it', '44: full penetrance']],
    ['Can 44 repeats tell him when symptoms will start?', 1, ['No, repeat size gives only a rough guide for one person']],
    ['He decides not to go ahead. What do you offer?', 2, ['Support his choice, with an open invitation to return', 'Reproductive options, such as exclusion testing, without learning his status']]], r: ['hd'] },
  { id: 'saq-dmd', t: 'muscle', title: 'A sister’s risk', stem: 'A boy with Duchenne muscular dystrophy died with no DNA stored. He was the only affected person in the family. His sister, Kate, has two healthy sons and is planning another pregnancy. Ignore germline mosaicism.', p: [
    ['What was the chance that their mother was a carrier, and why?', 2, ['2 in 3', 'About one third of cases are de novo variants']],
    ['What was Kate’s risk before counting her sons?', 1, ['1 in 3']],
    ['Calculate her risk after two healthy sons. Show the joint probabilities.', 3, ['Carrier: 1/3 × 1/4 = 1/12', 'Not a carrier: 2/3 × 1 = 8/12', 'Posterior: 1 in 9']],
    ['What is the chance that her next baby is an affected boy?', 1, ['1 in 36 (1/9 × 1/4)']],
    ['Name two tests that could help Kate.', 2, ['Creatine kinase, though a normal result does not exclude carrier status', 'DMD copy number and sequencing (best if her mother is tested too)']],
    ['If she is a carrier, what does she need for her own health?', 1, ['Cardiac surveillance: ECG and echocardiogram']]], r: ['dmd'] },
  { id: 'saq-as', t: 'child', title: 'A happy child who does not speak', stem: 'A 3-year-old girl has severe delay, no words, jerky walking, seizures and frequent laughter. Methylation testing at 15q11-q13 is abnormal, showing loss of the maternal pattern.', p: [
    ['Name the condition and the gene involved.', 2, ['Angelman syndrome', 'UBE3A']],
    ['Why does loss of the maternal copy matter more than the paternal copy?', 1, ['UBE3A is imprinted: only the maternal copy is active in neurones']],
    ['Name three mechanisms that give an abnormal methylation result.', 3, ['Deletion of maternal 15q11-q13', 'Paternal uniparental disomy', 'Imprinting defect']],
    ['Which cause gives a normal methylation result, and how is it found?', 2, ['A UBE3A variant', 'Sequencing']],
    ['Give the recurrence risk for a new deletion, and for a UBE3A variant carried by the mother.', 2, ['New deletion: under 1%', 'Maternal UBE3A variant: 1 in 2']],
    ['Why might a mother with a UBE3A variant be well?', 1, ['She inherited it from her father, or it is new on her paternal copy']]], r: ['ang'] },
  { id: 'saq-store', t: 'storage', title: 'A sample for the family', stem: 'A 48-year-old woman with ovarian cancer is in a hospice. She is too tired to discuss genetic testing but wants to help her daughters. She has capacity.', p: [
    ['What can you offer, and under which code?', 2, ['DNA storage', 'R346']],
    ['Name three points to cover when seeking consent.', 3, ['Why it is stored, and that no result is planned now', 'Who may use it, including testing to help relatives after her death', 'How long it is kept, and that she can change her mind']],
    ['She dies before a sample is taken. What other material could help?', 1, ['Stored tumour or normal tissue in pathology']],
    ['Who can consent to use tissue after death if she left no wishes?', 2, ['A representative she nominated', 'Otherwise the closest qualifying relative']],
    ['Testing finds a BRCA1 variant. What is each daughter’s risk, and which code applies?', 2, ['1 in 2', 'R242 predictive testing']],
    ['One daughter does not want to know. What do you do?', 1, ['Respect her choice, and leave the offer open']]], r: ['conf', 'hta3', 'ngtd'] },
  { id: 'saq-marfan', t: 'aorta', title: 'Tall, with visual impairment', stem: 'A 19-year-old man is 196 cm tall. His lens is displaced upwards in both eyes. His mother is tall and had a retinal detachment. Learning is normal.', p: [
    ['What is the most likely diagnosis, and the gene?', 2, ['Marfan syndrome', 'FBN1']],
    ['Which condition with a dislocated lens needs excluding by a blood test, and which test?', 2, ['Homocystinuria', 'Plasma homocysteine']],
    ['Name the most important investigation today.', 1, ['Echocardiogram to measure the aortic root']],
    ['His root Z score is 3.1. Does he meet the revised Ghent criteria without a family history? Explain.', 2, ['Yes', 'Aortic root dilation (Z of 2 or more) with lens dislocation is enough']],
    ['Name two treatments or precautions for his aorta.', 2, ['Beta blocker or angiotensin receptor blocker', 'Yearly imaging with planned surgery at a set size (avoiding contact sport or heavy lifting also accepted)']],
    ['His sister carries the variant and plans a pregnancy. Name two things she needs.', 2, ['Aortic imaging before conception', 'Specialist cardiac and obstetric care, with a 1 in 2 risk explained']]], r: ['marfan'] },
  { id: 'saq-cf', t: 'recessive', title: 'A brother with cystic fibrosis', stem: 'Sarah is well. Her brother has cystic fibrosis. Her partner, Tom, is of north European ancestry and has no family history. The carrier frequency is 1 in 25.', p: [
    ['What is Sarah’s carrier risk, and why?', 2, ['2 in 3', 'She is known to be unaffected, so three outcomes remain and two are carriers']],
    ['What is the risk to their first child before any testing?', 1, ['1 in 150 (2/3 × 1/25 × 1/4)']],
    ['Tom’s test detects 90% of variants and is clear. What is his remaining carrier risk?', 2, ['(1/25 × 1/10) ÷ (1/25 × 1/10 + 24/25)', '1 in 241']],
    ['What is the risk to a child now, if Sarah is not tested?', 1, ['About 1 in 1,450 (2/3 × 1/241 × 1/4)']],
    ['Why is it better to test Sarah for her brother’s variants first?', 2, ['The family variants are known, so her result is almost certain', 'If she is clear, the risk to a child is very low and Tom needs no test']],
    ['Both are found to be carriers. Name three options.', 3, ['Preimplantation genetic testing', 'Prenatal diagnosis by NIPD, CVS or amniocentesis', 'Testing after birth (donor gametes or adoption also accepted)']]], r: ['cf', 'ngtd'] },
  { id: 'saq-pkd', t: 'multi', title: 'A possible kidney donor', stem: 'A 52-year-old man has renal failure due to autosomal dominant polycystic kidney disease. His 27-year-old daughter wants to donate a kidney. Her ultrasound is normal.', p: [
    ['Name the two main genes, and say which is usually more severe.', 2, ['PKD1 and PKD2', 'PKD1 is more severe']],
    ['What is her risk before the scan?', 1, ['1 in 2']],
    ['Why is a normal ultrasound at 27 not enough before donation?', 1, ['Small cysts may be missed, especially in PKD2 disease']],
    ['What is the best next step?', 2, ['Find the variant in her father (R193)', 'Then offer her a targeted test']],
    ['Name three problems outside the kidney.', 3, ['Hepatic cysts', 'Brain aneurysm', 'Heart valve disease (pancreatic cysts or hernias also accepted)']],
    ['Which relatives should be considered for aneurysm screening?', 1, ['Affected people with a family history of aneurysm or brain haemorrhage']]], r: ['pkd', 'ngtd'] },
  { id: 'saq-deaf', t: 'sensory', title: 'A failed newborn hearing screen', stem: 'A 4-week-old girl has severe hearing loss in both ears. Pregnancy and birth were normal. Her parents hear normally and are not related.', p: [
    ['Name the commonest single gene cause and its inheritance.', 2, ['GJB2', 'Autosomal recessive']],
    ['Which infection needs a time-critical test, and why?', 2, ['Congenital cytomegalovirus', 'Samples within 21 days are diagnostic; after that, use the stored newborn blood spot']],
    ['Name three examinations or tests that look for a syndrome.', 3, ['ECG for long QT', 'Ophthalmic examination', 'Preauricular pits, neck and pigment check (renal ultrasound also accepted)']],
    ['Which code covers monogenic hearing loss?', 1, ['R67']],
    ['She has two pathogenic GJB2 variants, one from each parent. What is the risk to the next child?', 1, ['1 in 4']],
    ['As an adult, she has children with a man who has GJB2 deafness. What do you tell them?', 2, ['All their children are expected to be deaf', 'Use neutral language, as many couples do not see this as a problem']]], r: ['hear', 'ngtd'] },
  { id: 'saq-fragx', t: 'fragx', title: 'Early menopause at 33', stem: 'A 33-year-old woman has premature ovarian insufficiency. Her nephew, her sister’s son, has intellectual disability. Her father, 70, has a tremor and is ataxic.', p: [
    ['Which condition links all three people?', 1, ['FMR1-related disease']],
    ['Name the condition in her, her nephew and her father.', 3, ['Premutation ovarian insufficiency (FXPOI)', 'Fragile X syndrome (full mutation)', 'Tremor-ataxia syndrome (FXTAS)']],
    ['Give the repeat ranges for a premutation and a full mutation.', 2, ['55 to 200', 'Over 200']],
    ['Why did her father’s daughters not inherit a full mutation?', 1, ['Expansion to a full mutation occurs only through the mother']],
    ['What is the chance that her other sister carries a premutation?', 1, ['Certain: he passes his X to every daughter']],
    ['Name two reproductive points for a sister with 90 repeats.', 2, ['1 in 2 chance of passing it on, and it is very likely to expand to a full mutation', 'Prenatal or preimplantation testing is possible (early fertility advice also accepted)']]], r: ['fmr1'] },
  { id: 'saq-bws', t: 'growth', title: 'Macroglossia and hypoglycaemia', stem: 'A newborn boy weighs 4.7 kg. He has macroglossia, exomphalos, ear creases and hypoglycaemia.', p: [
    ['What is the diagnosis, and which test is first?', 2, ['Beckwith-Wiedemann syndrome', 'Methylation testing at 11p15 (R49)']],
    ['Name two molecular causes.', 2, ['Loss of methylation at IC2', 'Gain of methylation at IC1 (paternal UPD11 or a CDKN1C variant also accepted)']],
    ['Blood testing is normal. What do you do, and why?', 2, ['Test another tissue, such as cheek or skin', 'The change is often mosaic']],
    ['Which molecular group has the highest Wilms tumour risk?', 1, ['Gain of methylation at IC1']],
    ['Describe tumour surveillance for a higher-risk child.', 2, ['Abdominal or renal ultrasound every 3 months', 'Until the 7th birthday']],
    ['When is the recurrence risk as high as 1 in 2?', 1, ['When the mother carries a CDKN1C variant']]], r: ['bws', 'hol'] },
  { id: 'saq-skel', t: 'skeletal', title: 'Short limbs on a scan', stem: 'At 30 weeks, a fetus has shortened long bones and macrocephaly. The 20-week scan was normal. Both parents are of average height. The father is 46.', p: [
    ['What is the most likely diagnosis, and the gene?', 2, ['Achondroplasia', 'FGFR3']],
    ['Why was the 20-week scan normal?', 1, ['Limb shortening usually appears in the third trimester']],
    ['How could it be confirmed without a miscarriage risk?', 1, ['NIPD for FGFR3 variants on maternal blood (R309)']],
    ['Explain the origin of the variant and the recurrence risk.', 2, ['De novo variant, more often from an older father', 'Under 1%, allowing for germline mosaicism']],
    ['Name three health problems to plan for in infancy.', 3, ['Foramen magnum compression', 'Sleep apnoea', 'Otitis media and hearing loss (hydrocephalus or scoliosis also accepted)']],
    ['Two adults with achondroplasia plan a family. Give the outcomes.', 3, ['1/4 lethal, with two copies', '1/2 achondroplasia', '1/4 average height']]], r: ['ach', 'ngtd'] },
  { id: 'saq-fabry', t: 'lysosomal', title: 'Ventricular hypertrophy and tingling hands', stem: 'A 44-year-old man has ventricular hypertrophy, protein in his urine and a small stroke. He has had burning pain in his hands and feet since childhood.', p: [
    ['What is the diagnosis, and the gene?', 2, ['Fabry disease', 'GLA']],
    ['What is the first test in a man, and why does it differ in a woman?', 2, ['Alpha-galactosidase A activity', 'Women can have normal activity, so they need GLA gene testing']],
    ['Name two other signs to look for.', 2, ['Angiokeratomas', 'Corneal changes (cornea verticillata)']],
    ['What do you tell his two daughters and his son?', 2, ['Both daughters inherit the variant and need follow-up', 'His son does not inherit it']],
    ['Name two types of specific treatment.', 2, ['Enzyme replacement', 'Migalastat, for suitable variants']],
    ['Which other relatives should be offered testing first?', 1, ['His mother, brothers and sisters']]], r: ['fab'] },
  { id: 'saq-nipt', t: 'pnd', title: 'A high chance NIPT result', stem: 'A 25-year-old is 12 weeks pregnant. Her combined test gave a higher chance result. NIPT shows a high chance of trisomy 18. The early scan looked normal.', p: [
    ['What does NIPT measure?', 1, ['Cell-free DNA in maternal blood, which comes mainly from the placenta']],
    ['Why is this result not diagnostic?', 2, ['It is a screening test, and false positives occur', 'Placental and fetal chromosomes can differ']],
    ['Give two other reasons for a false positive result.', 2, ['A vanished twin', 'A chromosome change or cancer in the mother']],
    ['Which two diagnostic tests can be offered, and from when?', 2, ['CVS from 11 weeks', 'Amniocentesis from 15 weeks']],
    ['When might amniocentesis be better than CVS here?', 1, ['When confined placental mosaicism is a concern, as with a normal scan']],
    ['Trisomy 18 is confirmed. Name three parts of good care.', 3, ['Clear, balanced information about the condition', 'All options, without steering: continuing or ending the pregnancy', 'Continuing support, such as ARC or SOFT UK']]], r: ['fasp', 'arc'] },
  { id: 'saq-rob', t: 'loss', title: 'Three miscarriages', stem: 'A couple have had three miscarriages at 7 to 10 weeks. No tissue was tested. Her karyotype is 45,XX,der(13;14)(q10;q10). His is normal.', p: [
    ['Why was testing offered to the parents, and under which code?', 2, ['There was no pregnancy tissue to test', 'R464']],
    ['Name this type of rearrangement, and explain why she is well.', 2, ['Balanced Robertsonian translocation', 'Only the short arms are lost, and these have no essential genes']],
    ['Which trisomy could occur in a liveborn child, and how likely is it?', 2, ['Trisomy 13', 'About 1% or less']],
    ['What is the added concern if a child has a balanced karyotype?', 1, ['Uniparental disomy of chromosome 14']],
    ['Name two options in the next pregnancy.', 2, ['NIPT, CVS or amniocentesis', 'Preimplantation testing for structural rearrangements']],
    ['Give two messages for the couple.', 2, ['The chance of a healthy baby without treatment is good', 'Her relatives can be offered karyotyping']]], r: ['uniq2', 'ngtd'] },
  { id: 'saq-som', t: 'mosaic', title: 'An unexpected inheritance', stem: 'A girl has a severe recessive condition and was very small at birth. She is homozygous for a pathogenic variant on chromosome 7. Her mother is a carrier. Her father is not, and paternity is confirmed.', p: [
    ['What is the likely mechanism?', 2, ['Maternal uniparental disomy of chromosome 7', 'Isodisomy: two copies of the same maternal chromosome']],
    ['Which test shows this?', 1, ['SNP array, or trio genome, showing loss of heterozygosity (R263 also accepted)']],
    ['Which second condition could explain her size?', 1, ['Silver-Russell syndrome']],
    ['How can this happen? Outline one mechanism.', 2, ['The embryo starts with trisomy or monosomy 7', 'One chromosome is then lost or duplicated']],
    ['What is the recurrence risk, compared with 1 in 4 for two carrier parents?', 1, ['Very low, as it is a chance event']],
    ['Name another reason why a child looks homozygous when only one parent is a carrier, and how to check.', 2, ['A deletion on the other copy', 'Copy number testing in the child and father']]], r: ['mosaic', 'srs'] },
  { id: 'saq-risk', t: 'riskcomm', title: 'Making sense of a number', stem: 'A couple have a son with a ventricular septal defect and no other problems. Testing is normal. They have read that the risk is “three times higher” for their next baby.', p: [
    ['What is the usual background risk of a congenital heart defect?', 1, ['Just under 1 in 100']],
    ['Give their approximate recurrence risk, using the same base.', 1, ['About 2 to 3 in 100']],
    ['Rewrite the risk so that it gives both sides.', 2, ['About 3 in 100 babies would have a congenital heart defect', 'About 97 in 100 would not']],
    ['Why is “three times higher” unhelpful?', 1, ['It gives relative risk without the starting point']],
    ['Name two facts in the family history that would raise the risk.', 2, ['An affected parent, especially the mother', 'More than one affected child']],
    ['Name three things to offer or do before they leave.', 3, ['Fetal echocardiogram in the next pregnancy', 'Check what they have understood', 'A clear letter with a contact (folic acid advice also accepted)']]], r: ['gec', 'chdq'] }
);
const PAPERS = [
  ['saq-brca', 'saq-cnv', 'saq-nf1', 'saq-vus', 'saq-scd', 'saq-nt', 'saq-mcad', 'saq-lynch', 'saq-dsd', 'saq-dm', 'saq-ethics', 'saq-chrom', 'saq-rb', 'saq-mito', 'saq-micro', 'saq-therapy', 'saq-malform', 'saq-counsel'],
  ['saq-cf', 'saq-men', 'saq-fragx', 'saq-nipt', 'saq-hd', 'saq-marfan', 'saq-bws', 'saq-som', 'saq-fabry', 'saq-dmd', 'saq-store', 'saq-deaf', 'saq-rob', 'saq-nf2', 'saq-as', 'saq-skel', 'saq-pkd', 'saq-risk']
];
