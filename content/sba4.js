// Single best answer questions, part 4: dysmorphology, prenatal, laboratory, metabolic, mitochondrial, ethics and counselling. Format at the top of sba2.js.
Object.assign(FIGS, {
  bwsIC2: { kind: 'bars', alt: 'Bar chart of methylation on 11p15. At IC1 control and baby are both 50 per cent. At IC2 the control is 50 and the baby is 12 per cent.', unit: '% methylated', max: 100, groups: ['IC1', 'IC2'], sets: [['Control', [50, 50]], ['Baby', [50, 12]]] },
  srsIC1: { kind: 'bars', alt: 'Bar chart of methylation on 11p15. At IC1 the control is 50 and the child is 15 per cent. At IC2 both are 50 per cent.', unit: '% methylated', max: 100, groups: ['IC1', 'IC2'], sets: [['Control', [50, 50]], ['Child', [15, 50]]] },
  trio22: { kind: 'bars', alt: 'Bar chart of the share of reads for two variants in the same gene. Variant A: child 51, mother 49, father 0. Variant B: child 48, mother 52, father 0.', unit: '% of reads', max: 60, groups: ['Child', 'Mother', 'Father'], sets: [['Variant A', [51, 49, 0]], ['Variant B', [48, 52, 0]]] }
});
addQuestions(`
@p-growth-1 | growth | bwsIC2
? A baby has macroglossia, an exomphalos and hypoglycaemia. The methylation chart is shown. What does it mean for tumour risk?
= Loss at IC2 carries a lower tumour risk :: Risk is highest with IC1 gain. Follow the plan for the molecular group.
- It carries the highest risk of Wilms tumour :: This is IC1 gain of methylation.
- It rules out Beckwith-Wiedemann syndrome :: IC2 loss is the commonest cause.
- It proves that a parent carries a CDKN1C variant :: This would leave methylation normal.
- It shows a deletion of the whole of chromosome 11 :: This would not be survivable.

@p-growth-2 | growth | srsIC1
? A child of 2 is small, with a prominent forehead, a normal head circumference and one shorter leg. The methylation chart is shown. What is the diagnosis?
= Silver-Russell syndrome :: Loss of methylation at IC1 lowers IGF2. It is the mirror image of one Beckwith-Wiedemann change.
- Beckwith-Wiedemann syndrome :: This would show IC1 gain or IC2 loss.
- Prader-Willi syndrome :: This is tested at 15q11.
- Temple syndrome :: This is tested at 14q32.
- Sotos syndrome :: This causes large size and is due to NSD1.

@p-syndromes-1 | syndromes | 
? A boy of 4 is tall, with macrocephaly, a long face, a pointed chin and learning difficulties. His parents are of average height. Which gene is most likely?
= NSD1 :: Sotos syndrome. Most variants are de novo.
- PTEN :: Head circumference is very large, but the face and height differ.
- FBN1 :: Learning is usually normal, and the head is not large.
- GPC3 :: Coarse features and congenital anomalies are typical.
- EZH2 :: Weaver syndrome is similar but rarer, with a different jaw and hands.

@p-syndromes-2 | syndromes | 
? A girl has synophrys, long lashes, severe growth deficiency, reflux and small hands. Blood testing of NIPBL is normal. What is a useful next step?
= Test a cheek swab :: Mosaic NIPBL variants are well known and can be missed in blood.
- Exclude the diagnosis :: The clinical picture is typical.
- Repeat blood testing each year :: This will not find a variant that blood lacks.
- Test for fragile X :: This does not fit the picture.
- Test the parents’ blood for NIPBL :: This would not help if the child’s variant is unknown.

@p-syndromes-3 | syndromes | 
? A child has large upper front teeth, short stature, mild delay and hearing loss. Her mother has similar teeth and struggled at school. Which gene is most likely?
= ANKRD11 :: KBG syndrome. About a third of cases are inherited, often from a mildly affected parent.
- KMT2D :: Eyelids and finger pads are the clues in Kabuki syndrome.
- CREBBP or EP300 :: Broad thumbs are the clue.
- ARID1B :: Small fifth nails and sparse hair are the clues.
- NSD1 :: Children are tall with macrocephaly.

@p-syndromes-4 | syndromes | 
? A child of 5 wakes for hours each night, is sleepy by day, bites his wrists and is fascinated by adults. The array is normal. What is the next test?
= RAI1 sequencing :: About 1 in 10 people with Smith-Magenis syndrome have a RAI1 variant and not a deletion.
- MECP2 duplication testing :: This would be seen on the array.
- 15q11 methylation :: Overeating, not this sleep pattern, is typical of Prader-Willi syndrome.
- FMR1 only :: Sleep reversal is not typical.
- No more tests :: A normal array does not exclude the condition.

@p-syndromes-5 | syndromes | 
? A girl with Noonan syndrome has a PTPN11 variant. Her baby brother has the same variant and a very high monocyte count. Which condition must be watched for?
= Juvenile myelomonocytic leukaemia :: In Noonan syndrome it may settle alone, but needs expert follow-up.
- Wilms tumour :: This is linked to overgrowth conditions and WT1.
- Retinoblastoma in one or both eyes :: This is linked to RB1.
- Sickle cell crisis :: This is not linked.
- Hepatoblastoma :: This is linked to Beckwith-Wiedemann syndrome and APC.

@p-syndromes-6 | syndromes | 
? A boy has soft tapering fingers, full lips, severe intellectual disability and sudden falls when startled. His sister has mild difficulties. Which gene is most likely?
= RPS6KA3 :: Coffin-Lowry syndrome is X-linked, with sudden drop attacks on being startled.
- UBE3A :: Laughing, ataxia and microcephaly are typical.
- MECP2, by a duplication :: Hand wringing in girls is typical.
- FMR1 :: Large ears and avoidance of eye contact are typical.
- ATRX :: Genital differences and HbH cells are typical.

@p-syndromes-7 | syndromes | 
? A newborn has severe feeding difficulties, lax skin on the hands, a coarse face and ventricular hypertrophy. Which gene, and which cancer risk?
= HRAS, rhabdomyosarcoma :: Costello syndrome carries about a 15% tumour risk.
- PTPN11, colon cancer :: Noonan syndrome does not carry this link.
- BRAF, retinoblastoma in both eyes :: Cardiofaciocutaneous syndrome does not carry this link.
- NF1, Wilms tumour :: Pigmentary skin changes and other tumours are typical.
- RAF1, breast cancer :: Ventricular hypertrophy fits, but the cancer link does not.

@p-syndromes-8 | syndromes | 
? A teenager with Kleefstra syndrome stops talking, sleeps little and regresses over weeks. What should the team think of first?
= A treatable severe psychiatric episode :: Regression with insomnia is well known in this condition. Early treatment helps.
- Normal teenage behaviour :: Developmental regression is never normal.
- A brain tumour as the only possibility :: Look for other causes, but know this pattern.
- Coeliac disease :: This does not explain rapid regression.
- The end stage of a storage disease :: This does not fit the known gene.

@p-neurocut-1 | neurocut | 
? A girl of 3 with NF1 has proptosis. Vision is hard to test. What is most likely?
= Optic pathway glioma :: Most appear before 7. She needs an urgent ophthalmology review and MRI.
- Retinoblastoma :: Leukocoria is typical, without a link to NF1.
- A stye :: This causes a red, sore lid.
- Normal variation :: Proptosis needs a cause.
- Cataract hidden behind the lens :: This is a sign of NF2, not NF1.

@p-neurocut-2 | neurocut | 
? A mother with NF1 asks about her own breast care. She is 38. Which answer fits UK advice?
= Mammograms each year from 40 to 50 :: Breast cancer risk is raised in younger women with NF1.
- Breast MRI from 20 :: This is for TP53.
- No checks until national screening :: This misses the early excess risk.
- Mastectomy at 40 :: The risk does not support this for all.
- Monthly ultrasound :: This is not advised.

@p-skeletal-1 | skeletal | 
? A baby with achondroplasia is 5 months old, snores and has pauses in breathing. What is the most dangerous cause?
= Brainstem pressure :: A narrow foramen magnum can cause sudden death. Arrange a sleep study and MRI urgently.
- Large tonsils only :: These may add to it, but are not the most dangerous cause at this age.
- A congenital heart defect missed at birth :: This is not part of achondroplasia.
- Curved legs :: These cause no respiratory complications.
- Reflux only :: Common, but does not explain the main risk.

@p-skeletal-2 | skeletal | 
? A boy of 3 has bowed legs, hypophosphataemia and normal vitamin D. His mother is short with bowed legs. Which gene is most likely?
= PHEX :: X-linked hypophosphataemia. An affected man passes it to all his daughters.
- FGFR3 :: Phosphate is normal, and limbs are short from birth.
- COL1A1 :: Fractures are the main sign, with normal phosphate.
- ALPL :: Alkaline phosphatase is low.
- VDR :: Calcium is low, and it is recessive.

@p-skeletal-3 | skeletal | 
? A child has short great toes that bend inwards from birth. A painful swelling appears on his back after a fall. What must not be done?
= Biopsy of the swelling :: In fibrodysplasia ossificans progressiva (ACVR1), injury makes new bone form.
- X-ray of the feet :: This is safe and helpful.
- ACVR1 testing :: This gives the diagnosis.
- Referral to a specialist :: This is essential.
- Pain relief by mouth :: This is safe.

@p-fragx-1 | fragx | fmr1
? A woman of 29 has oligomenorrhoea. Her brother has intellectual disability. Her FMR1 result is shown. What is right?
= She has a premutation :: 85 repeats raises the risk of premature ovarian insufficiency, and can expand to a full mutation in her children.
- Her result is normal :: The normal range is up to about 44 repeats.
- She has fragile X syndrome :: This needs more than 200 repeats.
- Only her sons can inherit it :: Daughters can inherit it too.
- It will shrink when she passes it on :: It tends to grow when passed on by a mother.

@p-fragx-2 | fragx | 
? A boy has fragile X syndrome. His mother has a premutation from her father, who is 68. What should her father be told to look out for?
= Tremor and ataxia :: Fragile X-associated tremor-ataxia syndrome affects many older men with a premutation.
- Colorectal cancer :: There is no link.
- Early dementia before any movement signs in all men :: Movement signs usually lead, and not all men are affected.
- Renal failure :: There is no link.
- Nothing, as men with a premutation are always well :: This is not so.

@p-fragx-3 | fragx | 
? A boy has hypotonia, severe delay, no speech and repeated respiratory infections. The array shows a duplication at Xq28 including MECP2. His mother is well. What explains her good health?
= Skewed X-inactivation :: Most of her cells switch off the X with the duplication. This protects many carrier women.
- She does not carry it :: Most mothers of affected boys do carry it.
- MECP2 has no effect in women :: Loss of MECP2 causes Rett syndrome in girls.
- She has two duplications that cancel out :: This does not happen.
- The duplication is benign in both sexes :: It causes severe disease in boys.

@p-malform-1 | malform | 
? A child has micrognathia, small ears, notched lower eyelids and normal learning. Hearing is reduced. What kind of hearing loss is typical?
= Conductive :: The outer and middle ear are malformed in Treacher Collins syndrome, so bone-conduction aids work well.
- Sensorineural from hair cell loss :: The inner ear is usually normal.
- Sudden loss after head injury :: This fits a wide vestibular aqueduct.
- None, with a false test result :: Hearing loss is common and needs early help.
- Loss from nerve tumours :: This fits NF2.

@p-malform-2 | malform | 
? A baby has pits near both ears, sinuses in the neck and hearing loss. His father has the same preauricular pits. Which scan should both have?
= Renal ultrasound :: Branchio-oto-renal syndrome (EYA1) can affect the kidneys silently.
- Bone scan :: Bones are not affected.
- Liver ultrasound :: The liver is not affected.
- Spleen scan :: The spleen is not affected.
- No scan, as both feel well :: Renal problems could be missed.

@p-skin-1 | skin | 
? A boy of 1 has had two fevers over 41°C in warm weather. He has sparse hair and no teeth. What advice may save his life?
= Keep him cool with water and shade :: He cannot sweat in X-linked hypohidrotic ectodermal dysplasia.
- Give antibiotics daily through the summer :: The fevers come from overheating.
- Wrap him up well :: This is dangerous.
- Avoid all milk :: This has no role.
- Give salt tablets :: This does not cool him.

@p-stature-1 | stature | 
? A girl of 9 is short, with no other signs. Her growth has slowed over 3 years. Which test should not be missed?
= Turner syndrome test :: Short stature may be the only sign, and early diagnosis changes heart and hormone care.
- FGFR3 testing :: Her limbs are in proportion.
- HTT testing :: This has no link.
- Sweat test as the only first step :: Coeliac and thyroid tests also come first.
- No tests, as she is healthy :: Slowing growth needs a cause.

@p-stature-2 | stature | 
? A child of 2 is very overweight, always hungry, and has red hair and pale skin. He had hypoglycaemia as a baby. Which gene is most likely?
= POMC :: Lack of POMC causes hunger, red hair and low cortisol, which is dangerous if missed.
- LEP :: Hunger is severe, but hair colour and cortisol are normal.
- MC4R :: This is the commonest single-gene cause, without low cortisol.
- BBS1 :: Polydactyly and retinal disease are clues.
- SH2B1 :: This lies in 16p11.2, without red hair or low cortisol.

@p-stature-3 | stature | 
? A woman with hypocalcaemia has a high parathyroid hormone, short fourth fingers and a round face. Her variant in GNAS came from her mother. What is the risk of the same hormone problem in her children?
= 1 in 2 :: Hormone resistance appears when the variant is passed on by a mother.
- None :: This is not so when the carrier is the mother.
- 1 in 4 :: This is for recessive conditions.
- 1 in 2, but with body features only :: This happens when a father passes it on.
- Certain :: Half of her children inherit her normal copy.

@p-dsd-1 | dsd | 
? A baby has a hypospadias near the scrotum and no testes that can be felt. What is the most important early step?
= Karyotype and electrolytes :: A virilised 46,XX baby with adrenal hyperplasia can look like this and is at risk of salt wasting.
- Circumcision :: The skin is needed for repair.
- Discharge with review at 1 year :: A salt crisis could be fatal.
- Tell the parents that the baby is certainly a boy :: Wait for results before giving a sex.
- Surgery in the first week :: Tests come first.

@p-scan-1 | scan | 
? A 20-week scan shows a fetus with an open spina bifida. The scan is otherwise normal. Which question in the mother’s history matters most?
= Medicines taken :: Valproate raises the risk of spina bifida, and safer options are needed for any future pregnancy.
- Her blood group :: This does not affect it.
- Her job and working hours :: This rarely matters.
- Use of hair dye :: There is no proven link.
- Travel by air :: There is no proven link.

@p-scan-2 | scan | 
? A fetus has enlarged echogenic kidneys, an encephalocele and polydactyly. The parents are first cousins. What is most likely?
= Meckel-Gruber syndrome :: A lethal recessive ciliopathy. Trisomy 13 can look similar, so check chromosomes.
- Dominant polycystic kidney disease :: This does not cause an encephalocele.
- Potter sequence from bilateral renal agenesis :: The kidneys are large, not absent.
- Turner syndrome :: Neck swelling and congenital heart defects are typical.
- Down syndrome :: These signs do not fit.

@p-scan-3 | scan | 
? A fetus has echogenic bowel at 20 weeks. Both parents are tested for common CFTR variants. The mother carries one, and the father’s test is negative. What is right?
= Some risk remains :: The father may carry a rarer variant. Discuss extended testing or a test after birth.
- Cystic fibrosis is excluded :: A panel does not find every variant.
- The fetus certainly has cystic fibrosis :: Only one parent is known to carry.
- The risk is exactly 1 in 4 :: This is for two known carriers.
- No other cause needs checking :: CMV, bleeding and trisomy 21 also matter.

@p-scan-4 | scan | 
? A fetus at 26 weeks has skin oedema and pericardial effusion. The mother is RhD negative with rising antibodies. Which measurement shows how urgent this is?
= Blood speed in the fetal cerebral artery :: High speed shows anaemia, which can be treated with a transfusion.
- Nuchal translucency :: This is measured at 11 to 14 weeks.
- Length of the nose bone :: This is a marker for trisomy.
- Depth of the cisterna magna on the scan :: This looks at brain structure.
- Placental site :: This does not show anaemia.

@p-scan-5 | scan | 
? At 21 weeks all the long bones are below the 3rd centile, but straight. Head and abdominal circumferences are average. Dopplers are normal. What is the best plan?
= Expert scan, then review :: Isolated shortened long bones can qualify for R21 when growth restriction and placental disease are excluded.
- Diagnose thanatophoric dysplasia now :: The chest and skull would be abnormal, with much shorter bones.
- Reassure and stop follow-up :: A skeletal dysplasia may still emerge.
- Offer NIPT for trisomy only :: This does not address bone conditions.
- X-ray the mother’s abdomen :: This gives radiation for little gain.

@p-scan-6 | scan | 
? A fetus has agenesis of the corpus callosum and no other finding on MRI. The array is normal. Does this qualify for R21 exome testing?
= Yes, even in isolation :: The Test Directory names abnormality of the corpus callosum, alone or with others.
- No, as there must be two anomalies :: This finding is an exception.
- No, as it is a minor marker :: It is a major brain anomaly.
- Only after birth :: Prenatal testing is allowed when it could affect the pregnancy.
- Only if the parents are related :: This is not required.

@p-scan-7 | scan | 
? A fetus has a thick nuchal fold, a fluid-filled neck swelling and pedal oedema at 14 weeks. Which karyotype is most likely?
= 45,X :: Cystic hygroma with hydrops is typical. Many such pregnancies are lost.
- 47,XXY :: There are usually no scan signs.
- 47,XYY :: There are usually no scan signs.
- 47,XXX :: There are usually no scan signs.
- 46,XX with a balanced translocation :: Scans are usually normal.

@p-scan-8 | scan | 
? A couple’s fetus has megacystis, thin urine flow and no fluid at 17 weeks. It is male. What is the most common cause?
= Posterior urethral valves :: Blockage damages kidneys and lungs. Check chromosomes before any treatment.
- Prune abdomen from a muscle gene :: This is much rarer.
- Maternal diabetes :: This does not block the bladder.
- Recessive polycystic kidneys :: The bladder is small or empty.
- Ruptured membranes :: The bladder would not be large.

@p-pnd-1 | pnd | 
? A couple have a child with a recessive condition whose variants are not known. The mother is 9 weeks pregnant. Can they have a prenatal gene test?
= Not reliably until the cause is found :: Ask urgently for testing of the affected child’s DNA.
- Yes, NIPT will show it :: Standard NIPT looks for trisomies.
- Yes, CVS will always find the cause :: The laboratory needs to know what to look for.
- No, as testing is legal only for trisomies :: Many single-gene tests are offered.
- Yes, by measuring the baby’s blood group :: This does not help.

@p-pnd-2 | pnd | 
? A CVS result is normal female. The scan shows a male fetus. What is the most likely laboratory reason?
= The mother’s own cells were tested :: Maternal cell contamination is checked by comparing her markers with the sample.
- The fetus changed sex :: This does not happen.
- Mosaic trisomy 21 :: This does not explain it.
- The father named on the form is not the father :: This does not change the sex result.
- The array cannot tell sex :: It can.

@p-pnd-3 | pnd | 
? A woman with twins that share one placenta asks about NIPT for trisomy 21. What is right?
= A positive result usually applies to both :: Twins from one egg share a genome. A diagnostic test is still needed.
- It cannot be used in twins :: It can be used in most twin pregnancies.
- A positive result shows which twin is affected :: It cannot do this in any twins.
- A negative result excludes every condition :: It covers only the trisomies tested.
- It is only valid after 24 weeks of pregnancy :: It can be done from about 10 weeks.

@p-pnd-4 | pnd | 
? QF-PCR on a CVS shows three peaks of equal height for all chromosome 21 markers. Other chromosomes show two. Which further test guides the parents’ future risk?
= Karyotype of the fetus :: It separates free trisomy 21 from a translocation, which may come from a parent.
- Repeat QF-PCR :: The result is already clear.
- Exome sequencing :: This does not address the cause.
- Maternal blood glucose :: This has no role.
- No test, as all trisomy 21 has the same risk :: Translocations differ.

@p-pnd-5 | pnd | 
? A man is a carrier of a dominant variant that causes a severe childhood disorder. The mother is 9 weeks pregnant. Why is testing by maternal blood simple here?
= It is absent from her own blood :: If the variant is seen in her plasma, it must have come from the fetus.
- His DNA circulates in her blood :: Only fetal DNA carries his variants there.
- Dominant variants are larger :: Size is not relevant.
- The test needs no control :: Controls and enough fetal DNA are always needed.
- It is always 100% accurate :: Limits still apply, above all with little fetal DNA.

@p-pnd-6 | pnd | 
? A woman of 41 has a low chance result (1 in 2,000) from the combined test. She says, “But I am 41, so the risk must be higher.” What do you say?
= Her age is already included :: Adding it again would count it twice.
- She is right, so double it :: This is not how the figure works.
- The test cannot be used in women over 40 :: It can.
- Age matters only for sex chromosomes :: It matters most for trisomies.
- She must have amniocentesis :: This is her choice, and the result does not call for it.

@p-repro-1 | repro | 
? A couple have PGT-M for a dominant condition. The clinic transfers an unaffected embryo. What should they be offered in pregnancy?
= Prenatal testing to confirm :: Embryo testing uses few cells, so errors are possible though uncommon.
- Nothing, as embryo tests cannot be wrong :: Small error rates exist.
- A repeat embryo test at 12 weeks :: There is no embryo to biopsy.
- Immediate caesarean :: This is not relevant.
- NIPT for trisomy 21, which checks the variant too :: Standard NIPT does not look for it.

@p-repro-2 | repro | 
? A tall man with small, firm testes has azoospermia. His karyotype is 47,XXY. What should he be told about having his own children?
= Sperm can sometimes be found by surgery :: Micro-TESE finds sperm in some men, and most children have normal chromosomes.
- It is impossible in every case :: This is out of date.
- All of his sons will also have 47,XXY :: The risk is low.
- Testosterone will restore sperm :: It lowers sperm production further.
- He should wait until he is 50 :: Chances fall with age.

@p-repro-3 | repro | 
? A woman takes isotretinoin and has a positive pregnancy test at 5 weeks. Which defects are most typical if the fetus is affected?
= Ears, cardiac outflow tract and brain :: Retinoids disturb neural crest cells. She needs urgent specialist advice.
- Short limbs only :: This is typical of thalidomide.
- Small nails only :: This is typical of phenytoin.
- Stippled bones only :: This is typical of warfarin.
- None, as skin medicines are safe :: This drug is highly harmful to a fetus.

@p-repro-4 | repro | 
? A woman with a mechanical heart valve takes warfarin and is 5 weeks pregnant. What is best?
= Same-day specialist advice :: Changing treatment can thrombosis the valve, while warfarin can harm the fetus. The balance is for experts.
- Stop all treatment today :: Valve thromboses can be fatal.
- Change nothing until 20 weeks :: The main risk to the fetus is at 6 to 12 weeks.
- Replace it with aspirin :: This does not protect the valve.
- Tell her that the fetus is certainly harmed :: Many babies are unaffected.

@p-repro-5 | repro | 
? A man has a complete AZFc deletion and an oligozoospermia. He and his partner have ICSI. What should they know?
= All sons will inherit the deletion :: They are likely to have oligozoospermia too. Daughters are not affected.
- Half of his sons will inherit it from him :: His only Y goes to every son.
- His daughters will be infertile :: They do not get his Y.
- ICSI repairs the deletion :: It does not change DNA.
- Azoospermia can ever be found :: Sperm are often present with AZFc deletions.

@p-repro-6 | repro | 
? A woman with well-controlled epilepsy takes lamotrigine and is 8 weeks pregnant. What is the best plan?
= Continue, and check levels :: It is among the safest options. Levels fall in pregnancy, so doses often need to rise.
- Stop it today :: Seizures can harm her and the baby.
- Change to valproate :: This is far more harmful.
- Halve the dose :: This raises the risk of seizures.
- Tell her that congenital anomalies are likely :: Most babies are healthy.

@p-repro-7 | repro | 
? A woman of 32 has had amenorrhoea for a year. FSH is high on two tests. Her nephew has fragile X syndrome through her sister. Which test is most useful?
= FMR1 repeat size :: A premutation causes premature ovarian insufficiency in about 1 in 5 women who carry it.
- CFTR :: This does not affect ovaries.
- BRCA1 :: This is not the cause.
- HFE :: This is not the usual cause.
- Factor V Leiden and prothrombin :: This does not affect ovaries.

@p-chrom-1 | chrom | 
? A well woman has a Robertsonian translocation between both chromosomes 21. What can she expect in a pregnancy that continues to birth?
= Every baby will have trisomy 21 :: She can pass on either the joined pair or none, and monosomy 21 does not survive.
- About 1 in 10 babies will have trisomy 21 :: This is for a 14;21 carrier mother.
- Half will have trisomy 21 :: No normal gamete is possible.
- None will have trisomy 21 :: The opposite is true.
- Only boys will be affected :: Sex does not matter.

@p-chrom-2 | chrom | 
? A pregnancy has free trisomy 18. The mother is 29. What is the usual figure for the chance of another trisomy next time?
= About 1%, or her age risk if higher :: This is the standard advice after a free trisomy.
- 1 in 4 :: Trisomy is not a recessive condition.
- 1 in 2 :: This would need a rare parental rearrangement.
- Exactly the same as for any woman of 29 :: It is a little higher.
- Zero :: Recurrence is uncommon but possible.

@p-chrom-3 | chrom | 
? An amniocentesis shows 47,XXY as an unexpected finding. The parents are shocked. What is fair to tell them?
= Most boys are healthy :: Give balanced facts on learning, puberty and fertility, and offer support.
- He will have severe intellectual disability :: This is wrong.
- He will be violent :: This is a harmful myth.
- He will die young :: Life expectancy is only slightly reduced.
- They must decide today :: They need time.

@p-chrom-4 | chrom | 
? A woman with Turner syndrome is planning pregnancy by egg donation. Which check comes first?
= Heart and aorta imaging :: Aortic dissection in pregnancy is a leading risk.
- Repeat karyotype :: The diagnosis is known.
- Hearing test :: This is useful, but does not decide safety.
- X-ray of the hands :: This does not help.
- CFTR test of the donor only :: This is separate from her own safety.

@p-chrom-5 | chrom | 
? A child has two cell lines, 46,XX and 47,XX,+21, with 30% trisomy in blood. The parents ask how she will do. What is best to say?
= Blood level predicts little :: Levels differ between tissues. Follow her development and do the usual Down syndrome checks.
- She will be exactly 30% affected :: This is not how mosaicism works.
- She will be normal :: Many have some features.
- She has no need of cardiac surveillance or follow-up :: Congenital heart defects still occur.
- Her future children are not at risk :: Her eggs may include the trisomic line.

@p-chrom-6 | chrom | 
? A ring chromosome 20 is found in 25% of cells in a girl with drug-resistant seizures. Her earlier array was normal. Why did the array miss it?
= Little or no DNA is lost :: An array counts DNA. A karyotype shows the shape, and is needed when this is suspected.
- Arrays do not cover the smaller chromosomes :: They cover all chromosomes.
- Arrays work only in newborns :: Age does not matter.
- Seizures change the array :: They do not.
- The ring is only in the brain :: It was found in blood.

@p-chrom-7 | chrom | 
? A girl has a new balanced X;autosome translocation and signs of Duchenne muscular dystrophy. Why is she affected?
= The normal X is silenced :: Cells that inactivate the normal X survive best, so no working dystrophin is made.
- Girls are affected as often as boys :: They are rarely affected.
- She has two pathogenic variants, one from each parent :: Her father would have the disease.
- The autosome carries another dystrophin gene :: There is only one.
- She must have a Y chromosome :: This is not needed to explain it.

@p-loss-1 | loss | 
? A couple’s third miscarriage is sent for array testing. It shows an extra piece of 4q and a missing piece of 9p. What should be offered next?
= Karyotype of both parents :: This pattern suggests that one carries a balanced translocation.
- No tests, as this is a chance event :: Two linked imbalances suggest a parental cause.
- MTHFR tests :: These have no value here.
- Exome sequencing of both parents :: This does not detect balanced translocations well.
- Hysterectomy :: This has no role.

@p-loss-2 | loss | 
? Parents decline a full post-mortem after a stillbirth with several anomalies. Which options can still help?
= Imaging, external checks and placenta :: A less invasive approach with genetic tests can still give a diagnosis.
- Nothing, so close the case :: This loses the chance of an answer.
- A full post-mortem, without telling them about it :: This is unlawful.
- A test of the mother’s blood pressure only :: This does not explain anomalies.
- Waiting for the next pregnancy :: Answers are needed before it.

@p-loss-3 | loss | 
? Tests after a loss at 9 weeks show 69,XXX with two sets from the mother. What is the outlook?
= A chance event with low recurrence :: Maternal triploidy is not a molar pregnancy, and needs no hCG follow-up.
- A partial mole that needs follow-up :: This is with two sets from the father.
- A sign of a parental translocation :: Triploidy does not suggest this.
- A 1 in 4 risk next time :: It is not recessive.
- A sign that the mother has a mosaic trisomy :: This does not follow.

@p-loss-4 | loss | 
? A newborn died at 2 days with hypoglycaemia and a hepatic steatosis at post-mortem. Which stored sample can quickly test for a fatty acid oxidation disorder?
= The newborn blood spot card :: Acylcarnitines and DNA can be tested from it.
- The mother’s hair :: This does not help.
- The baby’s blanket :: This does not help.
- The father’s urine :: This does not help.
- No sample can help after death :: Stored spots, skin and spleen can all help.

@p-tests-1 | tests | trio22
? A child has a recessive disease. Two variants in the gene are shown in the chart, one pathogenic and one likely pathogenic. What does the trio show?
= Both are on the mother’s copy :: She has both and is well, so the child’s other copy looks normal. This does not explain the disease.
- The variants are on opposite copies :: One would have come from each parent.
- The father has a low-level mosaic :: He shows neither variant.
- Both variants are de novo in the child :: The mother has both.
- The diagnosis is confirmed :: A second pathogenic variant has not been found.

@p-tests-2 | tests | 
? Which is the best test to look for a balanced translocation in a couple with a child who has an unbalanced change?
= Karyotype :: It shows the position of chromosome segments. FISH can help with small pieces.
- SNP array :: This counts DNA and misses balanced changes.
- QF-PCR :: This counts a few chromosomes only.
- Exome sequencing :: This is poor at finding balanced changes.
- MLPA for one gene :: This checks dosage at one place.

@p-tests-3 | tests | 
? A panel reports that 96% of a gene was read at the agreed depth. The patient has a classic picture of that gene’s disease. No variant is found. What is a sensible question for the laboratory?
= Were the missing 4% and copy number checked? :: Poorly read exons and deletions are common reasons for a missed answer.
- Can the same reads be reported as positive? :: A result cannot be changed without evidence.
- Can the clinical diagnosis be ruled out? :: A normal panel does not do this.
- Can the parents be blamed for a poor sample? :: This is not fair or useful.
- Can depth be raised by reading the report twice? :: This does nothing.

@p-classify-1 | classify | 
? In a cancer gene, a variant is seen in a healthy woman of 80 without cancer. How should this be used?
= As weak evidence at best :: Many carriers never get cancer, so one healthy older carrier says little.
- As proof that it is benign :: Reduced penetrance makes this unsafe.
- As proof that it is pathogenic :: Being well does not suggest harm.
- As strong evidence of a laboratory error :: Nothing suggests this.
- To close the family’s case :: The variant still needs full review.

@p-classify-2 | classify | 
? Which finding is the strongest evidence that a rare missense variant is benign?
= Healthy adults have two copies :: For a severe childhood disease, this argues strongly against harm.
- One computer tool predicts a mild effect :: Tools give supporting evidence only.
- It is absent from gnomAD :: This leans towards harm, if anything.
- The patient’s well mother also carries it :: This may simply mean that it is inherited.
- The gene has many reported variants :: This says nothing about this one.

@p-classify-3 | classify | 
? A new study shows that a missense VUS destroys enzyme function in a well-run laboratory test. What should happen?
= Review the class with all the evidence :: Good functional data can move a variant, but are weighed together with the rest.
- Change it to pathogenic on this study alone :: One line of evidence is seldom enough.
- Ignore it, as only family studies count :: Functional data are accepted evidence.
- Test all relatives before the review :: Wait for the new class.
- Remove the VUS from the record :: Records must stay complete.

@p-therapy-1 | therapy | 
? A patient of Han Chinese origin with epilepsy is about to start carbamazepine. Which test lowers the risk of a severe skin reaction?
= HLA-B*15:02 :: Carriers have a high risk of Stevens-Johnson syndrome with this drug.
- TPMT :: This is for thiopurines.
- DPYD :: This is for fluorouracil and capecitabine.
- CYP2C19 :: This is for clopidogrel and some other drugs.
- G6PD :: This is for drugs that break down red cells.

@p-therapy-2 | therapy | 
? A child with acute leukaemia is due to start mercaptopurine. TPMT and NUDT15 are tested. What does very low activity mean?
= A standard dose is dangerous :: The dose must be cut greatly, or another drug used.
- The drug will not work, even at a high dose :: The effect is too strong, not too weak.
- The child is allergic :: This is not an allergy.
- A higher dose is needed :: This would be dangerous.
- The parents have leukaemia risk :: This is not what the test shows.

@p-therapy-3 | therapy | 
? A person with sickle cell disease has gene-edited stem cell treatment that turns HbF back on. Which gene is the usual target of this approach?
= BCL11A :: Reducing it in red cell precursors restores fetal haemoglobin.
- HBA1 and HBA2 together :: Changing this would not raise HbF.
- HFE :: This controls iron.
- F8 :: This is for haemophilia A.
- CFTR :: This is for cystic fibrosis.

@p-basics-1 | basics | 
? In a population, 1 in 12 men have red-green colour blindness. What share of women would you expect to be affected?
= About 1 in 144 :: Men show q directly. Women need two copies, so q squared.
- 1 in 12 :: Women are affected far less often.
- 1 in 24 :: This halves the figure instead of squaring it.
- 1 in 6 :: This is close to the carrier share, 2q.
- None, as women cannot be affected :: Some women are affected.

@p-basics-2 | basics | 
? A recessive disease is common in one small island group. All patients have the same rare variant on the same background of nearby markers. What does this suggest?
= A founder effect :: The variant came from one shared ancestor.
- Many de novo variants :: The backgrounds would differ.
- A dominant negative effect :: This describes mechanism, not history.
- Anticipation :: This is about repeats growing over generations.
- Genomic imprinting :: This is about parent of origin.

@p-lysosomal-1 | lysosomal | 
? A man of 34 has splenomegaly, thrombocytopenia and bone pain. His family is Ashkenazi Jewish. Which test confirms the likely diagnosis?
= Glucocerebrosidase activity :: Gaucher disease type 1. Enzyme replacement works well.
- Bone marrow biopsy as the only test :: This may show typical cells, but the enzyme test confirms it.
- Alpha-galactosidase A :: This is for Fabry disease.
- Hexosaminidase A :: This is for Tay-Sachs disease.
- Sweat chloride :: This is for cystic fibrosis.

@p-lysosomal-2 | lysosomal | 
? A baby of 6 months startles at every sound, has stopped sitting and has a cherry-red spot. The liver is of normal size. Which enzyme is low?
= Hexosaminidase A :: Tay-Sachs disease. Hepatomegaly would suggest Sandhoff or GM1 disease.
- Sphingomyelinase :: The liver and spleen are large in Niemann-Pick type A.
- Beta-galactosidase :: Coarse features and hepatomegaly are typical in GM1.
- Iduronidase :: This is MPS I, with coarse features later.
- Acid alpha-glucosidase :: This is Pompe disease, with weakness and ventricular hypertrophy.

@p-lysosomal-3 | lysosomal | 
? A girl of 18 months has macroglossia, corneal clouding, joint stiffness and thoracolumbar kyphosis. MPS I is confirmed. Why is speed vital?
= Transplant can protect the brain :: In severe MPS I the best results come before about 2 years.
- Enzyme infusions cross into the brain :: They do not cross well.
- The heart always stops by the age of 2 :: Heart disease is common, but this is not so.
- She will otherwise lose all her teeth :: This is not the key harm.
- Diet must change at once :: Diet does not treat MPS.

@p-lysosomal-4 | lysosomal | 
? A teenager falls when he laughs, cannot look up or down quickly and is struggling at school. He had jaundice as a newborn. What is most likely?
= Niemann-Pick disease type C :: Collapse on laughing and loss of fast vertical eye movement are key clues.
- Narcolepsy alone :: Eye movement loss and decline do not fit.
- Wilson disease :: This is a fair thought, but the eye sign and falls differ.
- Friedreich ataxia :: Areflexia and foot deformity are expected.
- Tay-Sachs disease of infancy :: This starts in the first year.

@p-lysosomal-5 | lysosomal | 
? A family has a boy with MPS II. His mother’s sister is pregnant with a boy. What should be offered first?
= Carrier testing of the aunt :: MPS II is X-linked, so she may be a carrier.
- Reassurance, as only the mother is at risk :: The variant may come from the grandmother.
- Testing of the aunt’s husband :: He does not pass an X to a son.
- Amniocentesis without a carrier test :: Test her first, if time allows.
- An enzyme test in the aunt as proof :: Enzyme levels do not identify carriers well.

@p-lysosomal-6 | lysosomal | 
? A 5-year-old has very disturbed sleep, overactivity, loss of speech and mildly coarse features. The liver is slightly large. Which urine test helps most?
= Glycosaminoglycans :: MPS III shows mainly as behaviour change and regression, so it is often missed.
- Porphobilinogen :: This is for acute porphyria.
- Copper :: This is for Wilson disease.
- Orotic acid :: This is for urea cycle disorders.
- Reducing substances :: This is for galactosaemia.

@p-small-1 | small | 
? A newborn is drowsy on day 5, with cycling leg movements and a sweet smell. Ammonia and gas are nearly normal. Which test is diagnostic?
= Plasma leucine :: Maple syrup urine disease. Treat before the full result returns.
- Orotic acid :: This is for urea cycle disorders with hyperammonaemia.
- Very long chain fatty acids :: This is for peroxisomal disease.
- Lactate only :: This would not confirm it.
- Galactose-1-phosphate :: This is for galactosaemia.

@p-small-2 | small | 
? A baby with a known urea cycle disorder is vomiting. What should parents and staff do first?
= Follow the emergency plan :: Protein is stopped, glucose is given and ammonia is checked urgently.
- Give extra milk protein :: This raises ammonia.
- Wait 24 hours to see if it settles :: Brain injury can follow within hours.
- Give paracetamol and review next week :: This is unsafe.
- Give a high-fat, high-protein drink :: Protein is harmful in an episode.

@p-small-3 | small | 
? A baby found by screening has MCADD. He is well. What is the key advice?
= Avoid long fasts :: With this, the outlook is excellent.
- Keep to a lifelong low-protein diet :: This is for other disorders.
- No immunisations :: They are safe and important.
- Carbohydrate must be avoided :: He needs it, most of all when ill.
- Exercise is banned :: Normal activity is fine.

@p-small-4 | small | 
? A mother became very ill with HELLP syndrome in late pregnancy. Her baby collapses at 5 months with hypoglycaemia and left ventricular dysfunction. Which disorder links the two?
= LCHAD deficiency :: A fetus with biallelic pathogenic variants can make a carrier mother ill.
- Phenylketonuria :: This does not cause HELLP or early collapse.
- Galactosaemia :: This presents in the first two weeks after milk.
- Gaucher disease :: This does not cause this picture.
- Homocystinuria :: This does not cause this picture.

@p-small-5 | small | 
? A baby has metabolic acidosis, ketones, ammonia of 400 and leucopenia at 4 days. Which sample best names the disorder?
= Urine organic acids :: They separate methylmalonic, propionic and isovaleric acidaemia.
- Urine copper :: This is for Wilson disease.
- Stool elastase :: This is for pancreatic failure.
- Blood film and a repeat full blood count :: This shows low cells but not the cause.
- Hair microscopy :: This is for hair shaft disorders.

@p-small-6 | small | 
? A child of 3 with PKU has a phenylalanine that is too high for months. What is the main harm?
= Loss of learning :: The developing brain is the main target. Control matters most in childhood.
- Renal calculi and infection :: These are not caused by phenylalanine.
- Heart failure :: This is not typical.
- Blindness :: This is not typical.
- Diabetes :: This is not typical.

@p-perox-1 | perox | 
? A baby has very short upper arms and thighs, cataracts and joint stiffness. X-rays show stippled growth plates. Which blood test helps most?
= Red cell plasmalogens :: They are low in rhizomelic chondrodysplasia punctata.
- Creatine kinase :: This is for myopathy.
- Lactate :: This is for mitochondrial disease.
- Homocysteine and methionine :: This is for homocystinuria.
- Ammonia :: This is for urea cycle disorders.

@p-perox-2 | perox | 
? A child with cerebellar hypoplasia, inverted nipples and delay has PMM2-CDG. Before surgery, what should be checked with special care?
= Coagulation :: Both bleeding and thromboses can occur.
- Blood lead :: This is not linked.
- Peak flow :: This is not the main concern.
- Bone age and height :: This does not affect safety.
- Urine copper :: This is not linked.

@p-perox-3 | perox | 
? Which disorder of glycosylation is most important to recognise early, as a sugar by mouth treats it?
= MPI-CDG :: Mannose treats the liver and gastrointestinal disease. Learning is usually normal.
- PMM2-CDG :: Mannose does not treat this commoner type.
- ALG6-CDG :: There is no simple sugar treatment.
- All types equally :: Only a few have a specific treatment.
- None :: At least one type has a clear treatment.

@p-metother-1 | metother | 
? A baby of 5 months has abdominal distension, a doll-like face and glucose of 1.8 after 3 hours without food. Lactate and urate are high. Which type of glycogen storage disease is likely?
= Type I :: Fasting tolerance is very short, with raised lactate and urate.
- Type II (Pompe) :: This affects heart and muscle, with normal glucose.
- Type III :: Glucose is low, but lactate and urate are usually normal.
- Type V (McArdle) :: This causes cramps in older people.
- Type VI :: This is milder, with normal lactate.

@p-metother-2 | metother | 
? A baby of 3 months has liver failure, a cabbage-like smell and rickets. Succinylacetone is present in urine. What must start the same day?
= Nitisinone :: It blocks the pathway and prevents liver failure and cancer in tyrosinaemia type 1.
- Copper :: This has no role.
- Penicillamine :: This is for Wilson disease.
- A high-protein feed :: Protein must be limited.
- Cysteamine :: This is for cystinosis.

@p-metother-3 | metother | 
? A child of 10 months has rickets, faltering growth, polydipsia and glycosuria with normal blood glucose. Crystals are seen in the cornea at 18 months. What confirms the diagnosis?
= White cell cystine :: Cystinosis is the commonest inherited cause of Fanconi syndrome in children.
- Urine amino acids alone :: These are raised in any Fanconi syndrome.
- Sweat test :: This is for cystic fibrosis.
- Renal ultrasound :: This does not give the cause.
- Vitamin D level :: This does not give the cause.

@p-metother-4 | metother | 
? A woman of 25 has severe abdominal pain, weakness, confusion and hyponatraemia after starting a new contraceptive pill. Which test should be sent during the attack?
= Urine porphobilinogen :: A clearly raised level points to acute porphyria.
- Urine copper :: This is for Wilson disease.
- HLA-B27 :: This has no role.
- Red cell protoporphyrin only :: This is for a skin porphyria.
- Coeliac antibodies only :: These do not explain the weakness and sodium.

@p-metother-5 | metother | 
? A boy of 3 has dystonia, delay, orange crystals in his nappies as a baby, and bites his lips. What is raised in blood?
= Uric acid :: Lesch-Nyhan syndrome is due to lack of HPRT, and is X-linked.
- Phenylalanine :: This is for PKU.
- Copper :: This is not typical.
- Creatine kinase :: This is not typical.
- Cholesterol :: This is not typical.

@p-metother-6 | metother | 
? A baby boy has seizures, sparse twisted hair, hypothermia and developmental regression at 3 months. Copper and caeruloplasmin are low. What does the family need to know about a future affected baby?
= Copper injections must start early :: They help only if begun in the first weeks. Test male babies at birth in families with Menkes disease.
- Copper tablets by mouth will cure it :: Copper given by mouth is not absorbed.
- The next child cannot be affected :: Sons of a carrier have a 1 in 2 risk.
- Girls are affected more often :: Boys are mainly affected.
- Treatment should wait for signs :: Early treatment before signs is the aim.

@p-mtbasics-1 | mtbasics | 
? A woman has m.8993T>G at 40% in blood and is well. She asks if CVS can predict how her baby will be. What is the best answer?
= Middle levels are hard to read :: For m.8993T>G, very low or very high levels are fairly reliable guides.
- The baby will have exactly 40% :: Levels shift greatly between mother and child.
- CVS cannot test mitochondrial DNA :: It can.
- All her babies will be severely affected :: Outcomes vary with level.
- None of her babies will be affected :: The risk is real.

@p-mtbasics-2 | mtbasics | 
? Which feature of a family tree argues most strongly against mitochondrial DNA disease?
= Father-to-son transmission :: An affected father and son, with a well maternal family, points to a nuclear gene or chance.
- An affected mother with a well son :: Levels vary, so this is common.
- Different organs affected in each sibling :: This is typical.
- Onset at different ages :: This is typical.
- An affected aunt on the mother’s side :: This supports it.

@p-mtbasics-3 | mtbasics | 
? A woman carries a severe mitochondrial DNA variant at a high level. She wants a child related to her. Which option uses her nuclear DNA with healthy donor mitochondria?
= Mitochondrial donation :: In the UK it needs HFEA approval, case by case.
- Standard IVF :: Her own mitochondria would be passed on.
- Donor sperm :: This does not change the mitochondria.
- Surrogacy with her own egg :: Her egg still carries the variant.
- Egg donation :: The child would not share her nuclear DNA.

@p-mtbasics-4 | mtbasics | 
? An adult has ptosis and weak eye movements. Blood testing finds no mitochondrial DNA deletion. What next?
= Test muscle :: Single deletions often disappear from blood by adult life.
- Exclude mitochondrial disease :: Blood can be falsely clear.
- Test his children’s blood :: They are not at risk from him.
- Repeat blood in a month :: The level will not return.
- Test hair for metals :: This does not help.

@p-mtbasics-5 | mtbasics | 
? A child has several mitochondrial DNA deletions in muscle. Both parents are well. Where is the primary fault most likely to be?
= In a nuclear gene :: POLG and TWNK are examples, so inheritance is recessive or dominant.
- In the mother’s mitochondrial DNA :: This gives one variant, not many different deletions.
- In the father’s mitochondrial DNA :: He does not pass it on.
- In the Y chromosome :: There is no such link.
- In a red cell enzyme :: This does not affect mitochondrial DNA.

@p-mtsyn-1 | mtsyn | 
? A man of 25 with MELAS has a sudden loss of half his vision, vomiting and a seizure. MRI shows a lesion that crosses artery territories. What is this?
= A stroke-like episode :: It comes from energy failure and seizures, not a blocked artery. Treat seizures and call the specialist team.
- A thrombosis from the heart :: The lesion would follow an artery.
- A brain tumour :: The sudden start and known disease point elsewhere.
- Migraine only :: The seizure and MRI show more than this.
- Multiple sclerosis :: The pattern does not fit.

@p-mtsyn-2 | mtsyn | 
? A teenager with Kearns-Sayre syndrome has a new long PR interval on her ECG. What should happen?
= Urgent pacemaker review :: Complete heart block can come suddenly and be fatal.
- Review in a year :: This is too long.
- Beta blocker :: This can worsen heart block.
- No action, as this is a common finding :: It is common and dangerous.
- Eye surgery first :: Heart safety comes first.

@p-mtsyn-3 | mtsyn | 
? A man of 23 has recent loss of central vision from LHON with m.11778G>A. Which treatment is approved by NICE?
= Idebenone :: It is offered from age 12 for visual impairment, and should start soon.
- High-dose steroids :: They do not help.
- Laser to the retina :: The nerve is affected, not vessels.
- Vitamin A :: This has no role.
- Eye drops for glaucoma :: These do not help.

@p-mtsyn-4 | mtsyn | 
? A child of 1 regresses after a viral illness. MRI shows bright, matching lesions in the basal ganglia and brainstem. Lactate is high. What is this pattern?
= Leigh syndrome :: Over 100 genes can cause it, in nuclear or mitochondrial DNA. Try thiamine and biotin early.
- Cerebral palsy :: Developmental regression do not fit.
- Migraine :: This does not fit.
- Multiple sclerosis :: Lesions and age do not fit.
- Tay-Sachs disease :: A cherry-red spot and other MRI changes are expected.

@p-mtsyn-5 | mtsyn | 
? A woman of 35 has intestinal failure, is very thin, and has ptosis and numb feet. MRI shows widespread white matter change. Which blood level is very high?
= Thymidine :: MNGIE is due to TYMP. It is recessive, and treatment aims to lower thymidine.
- Copper :: This is for other disease.
- Phenylalanine :: This is for PKU.
- Cholesterol :: This is not typical.
- Calcium :: This is not typical.

@p-mtsyn-6 | mtsyn | 
? A baby has sideroblastic anaemia that needed transfusion, and pancreatic failure. His full blood count recovers by 2 years. What must the family be warned about?
= Later Kearns-Sayre syndrome :: Pearson syndrome is due to a single mitochondrial DNA deletion, which moves to muscle and brain.
- A high risk of leukaemia for life :: This is typical of other marrow failure syndromes.
- A 1 in 4 risk for the next baby :: Single deletions are nearly always de novo.
- Cystic fibrosis lung disease :: Pancreatic failure has another cause here.
- Nothing, as he is cured :: New problems are likely.

@p-confid-1 | confid | 
? A woman says that her brother, also your patient, has not told her about a gene test. She asks you what it showed. What do you say?
= You cannot discuss his records :: Offer to assess her own risk, and encourage her to ask him.
- Tell her, as she is family :: This breaks his confidentiality.
- Say that he has had no test :: This is untrue.
- Tell her to look at his letters at home :: This is improper.
- Refuse to see her :: Her own risk still deserves care.

@p-confid-2 | confid | 
? A man lacks capacity to consent to a gene test that would guide his own cardiac care. He has no attorney or deputy. Who decides?
= The clinician, in his best interests :: Consult those close to him, and record the decision under the Mental Capacity Act 2005.
- His wife, by signing the consent form for him :: She has no automatic right to consent for him.
- His eldest child :: The same applies.
- Nobody, so he cannot be tested :: This would deny him care.
- The laboratory :: It does not make care decisions.

@p-confid-3 | confid | 
? A relative’s clinic asks for the exact BRCA2 variant in your patient, without her name, to test the relative. Your patient agreed at consent that results could help her family. What is best?
= Share the variant details :: This fits her consent, and uses family information without giving more than is needed.
- Refuse in all cases :: This blocks useful care and ignores her wishes.
- Send her full notes :: This shares far more than needed.
- Ask the relative to phone your patient at home :: This puts pressure on both.
- Send it to the relative by social media :: This is not secure.

@p-confid-4 | confid | 
? A patient refuses to tell his brother about a treatable, life-threatening heart condition, after several talks. You decide to disclose. What should you do first?
= Tell him what you plan to do :: Do this where possible. Share the least information needed, and record your reasons.
- Tell the brother without telling him :: This breaks trust when it could be avoided.
- Ask the police for approval :: This is not required.
- Wait for the brother to fall ill :: This may cost his life.
- Tell the whole family at once :: This shares more than needed.

@p-confid-5 | confid | 
? Before a trio genome, which topic is most often forgotten but should be raised with both parents?
= Unexpected family relationships :: Discuss this and unexpected health findings before the sample is taken.
- The colour of the sample tube :: This does not matter.
- The name of each technician :: This does not matter.
- The exact cost to the NHS :: This does not affect consent.
- The number of genes on every single panel :: This is rarely what people need.

@p-minors-1 | minors | 
? A young woman of 17 asks for a predictive BRCA1 test without her parents. She understands it well. What is the legal position in England?
= She can consent for herself :: At 16 and 17 people are presumed able to consent. Timing and support still need discussion.
- Her parents must sign :: This is not needed if she has capacity.
- No one can test her until 18 by law :: Practice often delays testing, but the law does not forbid it.
- Her school must agree :: Schools have no role.
- Her GP must sign for her :: This is not needed.

@p-minors-2 | minors | 
? Separated parents disagree about a test for their 3-year-old at risk of retinoblastoma. One refuses. Delay could cost the child’s sight. What is best?
= Seek agreement, then legal advice :: One parent’s consent can be enough in law, but disagreement on an important step may need the court.
- Wait until the child is 16 :: This would cause harm.
- Follow whoever is louder :: This is not a fair basis.
- Drop the test until both parents agree :: The child’s interests come first.
- Test in secret :: This breaks trust and is unsafe practice.

@p-minors-3 | minors | 
? A child of 8 has a sister with long QT syndrome due to a known variant. Is predictive testing right at this age?
= Yes, as treatment can start now :: The result changes care in childhood.
- No, as testing must wait until 18 :: This rule is for conditions with no childhood action.
- No, unless he has fainted :: The first event may be fatal.
- Only if he asks for it :: Parents can consent, with his involvement.
- Only for girls :: Both sexes are at risk.

@p-minors-4 | minors | 
? A man has a diagnostic HTT test because he has chorea. It is positive. He applies for life insurance and is asked about his health. What applies?
= He must disclose his diagnosis :: The insurance code protects predictive results. It does not cover a diagnosis.
- He can hide it, as it is a gene test :: This was a diagnostic test for symptoms.
- He must send a sample to the insurer :: This is not allowed or needed.
- Insurers cannot ask about symptoms :: They can.
- The limit of £500,000 protects him :: That limit is about predictive HD results.

@p-storage-1 | storage | 
? A man died a year ago. His tumour block is stored. His daughter asks for it to be tested for Lynch syndrome. He left no wishes. Who can agree?
= A qualifying relative :: The Human Tissue Act names them, such as a partner, parent or child. Check the rules with your Human Tissue Act lead.
- Nobody, so it can never be tested :: Testing can help living relatives.
- The hospital manager alone :: This is not the legal basis.
- Any friend :: Only a close friend may count, and relatives come first.
- The GP :: The GP cannot give this consent.

@p-storage-2 | storage | 
? A patient withdraws from a research study that used her genome. What should she be told?
= Her care will not change :: Explain what will happen to data already used, as this may not be fully removable.
- She will lose her NHS result :: These are separate.
- She must repay the costs :: She has the right to leave.
- She cannot withdraw :: She can at any time.
- Her family must also withdraw :: Each person decides for themselves.

@p-storage-3 | storage | 
? A company offers staff free genome tests, and the manager asks to see the results. What is the main objection?
= Genetic data are specially protected :: Consent is not free when an employer has power, and the data could lead to unfair treatment.
- Genome tests do not work well in adults :: They do.
- The manager needs a medical degree :: This would not make it right.
- The tests cost too much :: This is not the main issue.
- Staff are too healthy to test :: This is not the main issue.

@p-storage-4 | storage | 
? A woman conceived by sperm donation in 1995 asks what she can learn about her donor. What is right?
= Some non-identifying facts may be held :: Anonymity ended for donors from April 2005. A donor before that can choose to be named.
- The donor’s full name is always available :: This applies to later donors, once the person is 18.
- Nothing can ever be known :: Some facts may be held, and a donor may have re-registered.
- Her GP holds the donor’s notes :: The GP does not.
- She must pay a private laboratory :: The HFEA is the first place to ask.

@p-storage-5 | storage | 
? A laboratory finds a pathogenic BRCA1 variant by chance in a child’s genome test for epilepsy. The parents had agreed to look only for causes of epilepsy. What is best?
= Seek expert and ethics advice :: Weigh the consent given against the benefit to a parent who may carry it.
- Report it to the school :: This breaks confidentiality.
- Delete the raw data :: Data must be kept properly.
- Tell the child directly at the next visit :: This is not suitable.
- Start breast screening for the child :: This has no benefit in childhood.

@p-riskcomm-1 | riskcomm | 
? A woman is told that a blood test “cuts her risk from 4 in 100 to 1 in 100”. Which phrase is the best match?
= 3 fewer women in every 100 :: This gives the actual difference, which is easiest to weigh.
- A 75% cut, with no other numbers :: True, but it hides the small starting risk.
- She is now safe :: 1 in 100 is not zero.
- Four times better :: This is vague.
- Risk is much lower :: Words alone are read differently by each person.

@p-riskcomm-2 | riskcomm | 
? A man hears that he has a “5% risk”. He looks relieved, but his wife looks alarmed. What is the best next step?
= Ask what it means to each of them :: The same number can feel high or low. Meaning guides the talk that follows.
- Tell them both that it is low :: This decides for them.
- Tell them both that it is high :: This decides for them.
- Give the risk again to two decimal places :: More digits do not add meaning.
- Speak only to the calmer partner :: Both need to be heard.

@p-riskcomm-3 | riskcomm | 
? Which picture best helps people to understand a risk of 3 in 100?
= A grid of 100 figures :: It shows both those affected and those not affected.
- A pie chart with no numbers :: Small slices are hard to judge.
- A photograph of an affected child :: This adds emotion, not size of risk.
- A graph of the gene’s structure :: This does not show risk.
- A list of published papers :: This does not show risk.

@p-riskcomm-4 | riskcomm | 
? A woman has a 60% lifetime risk of a cancer. She is 65 and well. Why should you not simply repeat the 60%?
= Her remaining risk is now lower :: She has already passed through many years of risk. Use age-specific figures.
- The figure applies to men only :: This is not so.
- Her risk has risen to 100% :: This is not so.
- Lifetime risk is never useful :: It is useful, but best with age bands.
- She is too old to be told numbers :: Age is no reason to hold back facts.

@p-talks-1 | talks | 
? A couple are angry that a diagnosis was missed in their first child for 4 years. What is the best opening?
= “I am sorry this took so long. Tell me what happened.” :: Acknowledge, listen, and be open about what went wrong.
- “The test did not exist at the time.” :: This may be true, but it sounds defensive as a first line.
- “You should complain about the other hospital.” :: This shifts blame.
- “Let us look at the future.” :: This skips over their hurt.
- “It would have made no difference.” :: This may be wrong and dismisses them.

@p-talks-2 | talks | 
? A man learns that he has the HTT expansion. He says calmly, “I know what I will have to do.” What should you do?
= Ask directly about suicide :: Ask what he means by his words. Asking does not plant the idea. Risk is raised around diagnosis, and help can start now.
- Praise his calm, and book a visit in a year :: This misses a possible warning sign.
- Change to a lighter subject :: This shuts him out.
- Write it in the notes without asking :: The risk needs action today.
- Phone his employer :: This breaks confidentiality.

@p-talks-3 | talks | 
? A deaf woman who signs attends with her hearing mother, who offers to interpret. What is best?
= Book a qualified sign language interpreter :: Family members may leave things out, and she has a right to private, accurate information.
- Accept the mother’s help for the whole visit :: This risks errors and loss of privacy.
- Write everything down instead :: Written English may be her second language.
- Speak loudly and slowly :: This does not help.
- Give the news to the mother :: The patient is the daughter.

@p-talks-4 | talks | 
? A couple with a fetal diagnosis ask, “What would you do?” What is the best reply?
= “Tell me what matters most to you both.” :: This helps them to reach their own decision. Keep offering facts and support.
- “I would end the pregnancy.” :: This steers them with your values.
- “I would continue the pregnancy.” :: This also steers them.
- “I am not allowed to talk about that with you.” :: This closes the talk.
- “Ask your parents.” :: This passes the question on.

@p-clinic-1 | clinic | 
? In a standard family tree, what does a small dot in the centre of an open circle usually mean?
= A woman who carries an X-linked variant :: She is not affected in the usual way. Always add a key, as symbols vary.
- A woman who has died :: This is a diagonal line.
- A pregnancy :: This is a P in a diamond.
- The person who first came to clinic, or was referred :: This is an arrow.
- A twin :: Twins are joined at one point.

@p-clinic-2 | clinic | 
? You suspect an unusual pattern of features in a child. Which step most improves the chance of a correct diagnosis before testing?
= A careful examination :: Clear features guide the choice and reading of the test. Get consent for the photographs.
- A long list of every possible gene :: This does not improve the reading of the result.
- Asking the child’s school for a diagnosis :: Schools can describe skills, not diagnose.
- Waiting for the genome before you examine :: Features help to interpret the result.
- Using only an app’s first suggestion :: Tools can help, but do not replace assessment.

@p-clinic-3 | clinic | 
? A multidisciplinary meeting disagrees about surgery for a woman with a moderate-risk gene. What should you tell her?
= That experts differ, and what each option offers :: Honest uncertainty helps her to choose.
- Only the view of the most senior person there :: This hides the real position.
- That the meeting reached full agreement :: This is untrue.
- Nothing until everyone agrees :: This leaves her waiting without reason.
- That she must decide alone, without help :: She needs support.

@p-clinic-4 | clinic | 
? What makes a clinic letter most useful to a family?
= It is written to them, plainly :: Letters to patients are now advised. Add clear next steps and who to tell.
- It lists every gene that was tested :: This can go in an attachment.
- It is sent to the GP only, to avoid worry :: The family needs it too.
- It uses Latin terms for accuracy :: This hides the message.
- It leaves out any uncertainty :: Honest limits are essential.
`);
