// More single best answer questions, many with a drawn figure. Written from scratch for this site.
// "@id | topic | figure" starts a question (figure is a name in FIGS, or empty). "? " is the stem, "= " the right answer, "- " a wrong one.
// After " :: " comes the reason. Sources are the topic's own references.
const ped = (alt, people, unions) => ({ kind: 'ped', alt, people, unions });
const FIGS = {
  xl: ped('Family tree. An affected man has two well daughters and a well son. One daughter has an affected son. The other daughter, marked with an arrow, is well.', [['a', 1, 1, 'm', { a: 1 }], ['b', 2, 1, 'f', {}], ['d1', 0.5, 2, 'f', {}], ['h', -0.5, 2, 'm', {}], ['s', 1.5, 2, 'm', {}], ['d2', 2.7, 2, 'f', { me: 1 }], ['k1', -0.5, 3, 'm', { a: 1 }], ['k2', 0.5, 3, 'f', {}]], [['a', 'b', ['d1', 's', 'd2']], ['h', 'd1', ['k1', 'k2']]]),
  mito: ped('Family tree. An affected woman has four affected children, two sons and two daughters. An affected son has two well children. An affected daughter has two affected children.', [['f', 1, 1, 'm', {}], ['m', 2, 1, 'f', { a: 1 }], ['s1', 0, 2, 'm', { a: 1 }], ['w', -1, 2, 'f', {}], ['s2', 1, 2, 'm', { a: 1 }], ['d1', 2, 2, 'f', { a: 1 }], ['d2', 3, 2, 'f', { a: 1 }], ['h', 4, 2, 'm', {}], ['a', -1, 3, 'f', {}], ['b', 0, 3, 'm', {}], ['c', 3, 3, 'm', { a: 1 }], ['d', 4, 3, 'f', { a: 1 }]], [['f', 'm', ['s1', 's2', 'd1', 'd2']], ['w', 's1', ['a', 'b']], ['d2', 'h', ['c', 'd']]]),
  pseudo: ped('Family tree. An affected woman and her well partner have an affected son and a well daughter. The woman’s parents are well.', [['a', 1, 1, 'm', {}], ['b', 2, 1, 'f', {}], ['m', 1.5, 2, 'f', { a: 1 }], ['p', 2.5, 2, 'm', {}], ['s', 1.5, 3, 'm', { a: 1 }], ['d', 2.5, 3, 'f', {}]], [['a', 'b', ['m']], ['m', 'p', ['s', 'd']]]),
  imprint: ped('Family tree. An affected man has an affected son and an affected daughter. The daughter has two well children. The son has an affected daughter.', [['a', 1, 1, 'm', { a: 1 }], ['b', 2, 1, 'f', {}], ['s', 0.5, 2, 'm', { a: 1 }], ['w', -0.5, 2, 'f', {}], ['d', 2.5, 2, 'f', { a: 1 }], ['h', 3.5, 2, 'm', {}], ['k', 0, 3, 'f', { a: 1 }], ['x', 2.5, 3, 'm', {}], ['y', 3.5, 3, 'f', {}]], [['a', 'b', ['s', 'd']], ['w', 's', ['k']], ['d', 'h', ['x', 'y']]]),
  ipfem: ped('Family tree. An affected woman has an affected daughter, a well daughter, a well son and two pregnancy losses.', [['a', 1, 1, 'm', {}], ['b', 2, 1, 'f', { a: 1 }], ['c', -0.5, 2, 'f', { a: 1 }], ['d', 0.5, 2, 'f', {}], ['e', 1.5, 2, 'm', {}], ['l1', 2.5, 2, 'u', { d: 1, l: 'loss' }], ['l2', 3.5, 2, 'u', { d: 1, l: 'loss' }]], [['a', 'b', ['c', 'd', 'e', 'l1', 'l2']]]),
  cousins: ped('Family tree. First cousins, joined by a double line, have two affected daughters and a well son. Everyone else is well.', [['a', 1.5, 1, 'm', {}], ['b', 2.5, 1, 'f', {}], ['c', 0.5, 2, 'm', {}], ['cw', -0.5, 2, 'f', {}], ['d', 3.5, 2, 'f', {}], ['dh', 4.5, 2, 'm', {}], ['e', 1, 3, 'm', {}], ['f', 3, 3, 'f', {}], ['k1', 1, 4, 'f', { a: 1 }], ['k2', 2, 4, 'm', {}], ['k3', 3, 4, 'f', { a: 1 }]], [['a', 'b', ['c', 'd']], ['cw', 'c', ['e']], ['d', 'dh', ['f']], ['e', 'f', ['k1', 'k2', 'k3'], 1]]),
  gonad: ped('Family tree. Two well parents have an affected son, an affected daughter and a well daughter. All grandparents are well.', [['a', 0, 1, 'm', {}], ['b', 1, 1, 'f', {}], ['c', 2.5, 1, 'm', {}], ['d', 3.5, 1, 'f', {}], ['e', 0.5, 2, 'm', {}], ['f', 3, 2, 'f', {}], ['k1', 0.8, 3, 'm', { a: 1 }], ['k2', 1.8, 3, 'f', { a: 1 }], ['k3', 2.8, 3, 'f', {}]], [['a', 'b', ['e']], ['c', 'd', ['f']], ['e', 'f', ['k1', 'k2', 'k3']]]),
  veds: ped('Family tree. A man died at 38 of an aortic rupture. His son died at 24 of a bowel perforation. His daughter, marked with an arrow, is 28 and well.', [['a', 1, 1, 'm', { a: 1, d: 1, l: '38' }], ['b', 2, 1, 'f', {}], ['s', 1, 2, 'm', { a: 1, d: 1, l: '24' }], ['d', 2, 2, 'f', { me: 1, l: '28' }]], [['a', 'b', ['s', 'd']]]),
  del: { kind: 'snp', alt: 'SNP array plot of one chromosome. Over the middle fifth, the copy number track falls below zero and the middle band of the allele track is lost.', seg: [0.4, 0.62, 'del'] },
  dup: { kind: 'snp', alt: 'SNP array plot of one chromosome. Over part of the chromosome, the copy number track rises above zero and the middle band of the allele track splits into two.', seg: [0.25, 0.5, 'dup'] },
  roh: { kind: 'snp', alt: 'SNP array plot of one chromosome. The copy number track stays at zero throughout. The middle band of the allele track is missing over the whole chromosome.', seg: [0, 1, 'roh'] },
  mos: { kind: 'snp', alt: 'SNP array plot of one chromosome. The copy number track is slightly raised along the whole chromosome, and the middle band of the allele track is split into two close bands.', seg: [0, 1, 'mos'] },
  ihcMLH1: { kind: 'ihc', alt: 'Four tumour stains. Tumour cells have lost MLH1 and PMS2. MSH2 and MSH6 are kept. Normal cells nearby stain in all four.', lost: ['MLH1', 'PMS2'] },
  ihcMSH6: { kind: 'ihc', alt: 'Four tumour stains. Tumour cells have lost MSH6 only. MLH1, PMS2 and MSH2 are kept. Normal cells nearby stain in all four.', lost: ['MSH6'] },
  ihcMSH2: { kind: 'ihc', alt: 'Four tumour stains. Tumour cells have lost MSH2 and MSH6. MLH1 and PMS2 are kept. Normal cells nearby stain in all four.', lost: ['MSH2', 'MSH6'] },
  hd: { kind: 'peaks', alt: 'Repeat sizing trace for HTT with two peaks, at 17 and 38 CAG repeats.', axis: 'HTT, number of CAG repeats', max: 60, peaks: [[17, 1], [38, 0.8]] },
  hdOne: { kind: 'peaks', alt: 'Repeat sizing trace for HTT with a single peak at 18 CAG repeats.', axis: 'HTT, number of CAG repeats', max: 60, peaks: [[18, 1]] },
  smn: { kind: 'bars', alt: 'Bar chart of copy number for a baby, mother and father. SMN1: baby 0, mother 1, father 2. SMN2: baby 2, mother 2, father 1.', unit: 'copies', max: 3, groups: ['Baby', 'Mother', 'Father'], sets: [['SMN1', [0, 1, 2]], ['SMN2', [2, 2, 1]]] },
  dmd: { kind: 'bars', alt: 'Bar chart of DMD exon dosage in a woman. Exons 44, 45 and 51 to 53 are at 1. Exons 46 to 50 are at 0.5.', unit: 'dosage', max: 2, groups: ['44', '45', '46', '47', '48', '49', '50', '51', '52', '53'], sets: [['DMD exon', [1, 1, 0.5, 0.5, 0.5, 0.5, 0.5, 1, 1, 1]]] },
  vaf: { kind: 'bars', alt: 'Bar chart of the share of reads with a variant in blood. Child 48 per cent, mother 0, father 7 per cent.', unit: '% of reads', max: 60, groups: ['Child', 'Mother', 'Father'], sets: [['Variant', [48, 0, 7]]] },
  meth: { kind: 'bars', alt: 'Bar chart of methylation at SNRPN on 15q11. Control 50 per cent, baby 100 per cent.', unit: '% methylated', max: 100, groups: ['Control', 'Baby'], sets: [['SNRPN', [50, 100]]] },
  pmp: { kind: 'bars', alt: 'Bar chart of gene dosage. PMP22 is 1.5 and the control gene is 1.', unit: 'dosage', max: 2, groups: ['Control gene', 'PMP22'], sets: [['Gene', [1, 1.5]]] },
  het: { kind: 'bars', alt: 'Bar chart of m.3243A>G level in one woman aged 50. Blood 4 per cent, urine 45 per cent, muscle 62 per cent.', unit: '% variant', max: 100, groups: ['Blood', 'Urine', 'Muscle'], sets: [['m.3243A>G', [4, 45, 62]]] }
};
// Reads questions in the format above. Also used by sba3.js and sba4.js.
function addQuestions(text) {
  text.trim().split(/\n\n(?=@)/).forEach(x => {
    const [h, q, ...o] = x.split('\n'), [id, t, f] = h.slice(1).split('|').map(s => s.trim()), top = TOPICS.find(y => y.id === t);
    if (!top) throw Error('No topic ' + t); if (f && !FIGS[f]) throw Error('No figure ' + f);
    const opt = o.map(l => { const [a, why] = l.slice(2).split(' :: '); return [a, why]; });
    if (o[0].slice(0, 2) !== '= ' || o.slice(1).some(l => l.slice(0, 2) !== '- ')) throw Error('Right answer must come first: ' + id);
    SBA.push({ id, t, q: q.slice(2), o: opt, r: top.refs.slice(0, 2), f: f || undefined });
});
}
addQuestions(`
@n-basics-1 | basics | xl
? The family tree shows a condition with full penetrance in men. The woman marked with an arrow is well. What is the chance that she is a carrier?
= Certain :: A man passes his only X to every daughter, so she must carry it.
- 1 in 2 :: This would apply if her mother were the carrier.
- 2 in 3 :: This is for the mother of an isolated affected boy.
- 1 in 4 :: This is the risk that a carrier’s child is an affected boy.
- None, as she is well :: Women who carry X-linked recessive conditions are usually well.

@n-basics-2 | basics | pseudo
? A rare enzyme disorder is recessive. The family tree shows an affected mother and son. The partners are not related. What is the best explanation?
= Her partner is a carrier :: She passes a variant to every child, so a carrier partner gives a 1 in 2 risk. This is pseudodominance.
- The condition is really dominant :: Her well parents and the known biology argue against this.
- Her son has a de novo variant on his father’s copy :: Possible, but much rarer than a carrier partner.
- She has germline mosaicism :: She is affected, so both of her copies already carry variants.
- The condition is mitochondrial :: The disorder is known to be recessive, and her daughter is well.

@n-basics-3 | basics | cousins
? The family tree shows two sisters with the same rare condition. Their brother is well. What is his chance of being a carrier?
= 2 in 3 :: The likely pattern is recessive. He is not affected, so two of the three remaining outcomes are carriers.
- 1 in 2 :: This ignores what his good health tells you.
- 1 in 4 :: This was the risk of being affected.
- 3 in 4 :: This is the chance of not being affected.
- Certain :: He could have two working copies.

@n-basics-4 | basics | ipfem
? A woman has streaky skin pigment and hypodontia. Her family tree is shown. Which inheritance fits best?
= X-linked dominant, lethal in males :: Affected girls, well girls, well boys and lost pregnancies fit incontinentia pigmenti (IKBKG).
- Autosomal dominant :: Possible in a small tree, but it does not explain the losses or the streaky skin.
- X-linked recessive :: Boys would be affected and born alive.
- Autosomal recessive :: An affected parent and child would need a carrier partner.
- Mitochondrial :: All of her children would be at risk, not only some girls.

@n-basics-5 | basics | 
? A recessive condition affects 1 in 10,000 babies. What is the approximate carrier frequency?
= 1 in 50 :: q is 1 in 100. Carriers are about 2q, so 1 in 50.
- 1 in 100 :: This is the variant frequency, q, not the carrier frequency.
- 1 in 25 :: This fits a condition that affects about 1 in 2,500.
- 1 in 200 :: This halves q instead of doubling it.
- 1 in 5,000 :: This halves the disease figure, which is not how it works.

@n-basics-6 | basics | 
? A dominant condition has 70% penetrance. A well man of 60 has an affected mother. All carriers who will be affected show signs by 50. What is his carrier risk?
= 3 in 13 (23%) :: Prior 1/2. If a carrier, the chance of being well is 0.3. So 0.15 ÷ (0.15 + 0.5) = 23%.
- 1 in 2 (50%) :: This ignores the fact that he is well.
- 3 in 20 (15%) :: This is the joint figure, before dividing by the total.
- 7 in 20 (35%) :: This is the chance of being an affected carrier.
- None, as he is over 50 :: Three in ten carriers never show signs.

@n-mosaic-1 | mosaic | vaf
? A child has a new-looking dominant variant. The chart shows the share of reads with the variant in blood. The parents ask about the next baby. What do you say?
= Raised, perhaps up to 1 in 2 :: The father is mosaic in blood, so his sperm may carry it at any level.
- Below 1%, as the variant is new :: This is the average when neither parent’s blood shows the variant.
- Exactly 7%, matching his blood :: The level in blood does not equal the level in sperm.
- 1 in 4, as for other siblings :: This is for recessive conditions.
- The mother is the likely source :: Her reads do not show the variant.

@n-mosaic-2 | mosaic | roh
? A small, hypotonic neonate has a SNP array. The plot shows chromosome 15. No other chromosome is like this. What does it show?
= Uniparental isodisomy :: The copy number is normal, but the two copies are identical along the whole chromosome.
- Deletion of one chromosome 15 :: The copy number track would fall.
- Trisomy 15 :: The copy number track would rise, and the middle band would split.
- Parents who are first cousins :: Blocks would lie on several chromosomes.
- A balanced translocation :: An array cannot see balanced changes.

@n-mosaic-3 | mosaic | mos
? A boy has delay, deep creases on his soles and joint stiffness. The plot shows chromosome 8 in blood. What does it show?
= Mosaic trisomy 8 :: A slight rise with two close middle bands means an extra copy in some cells only.
- Full trisomy 8 :: The rise and the band split would both be much larger.
- Uniparental disomy 8 :: The copy number track would stay at zero.
- Mosaic monosomy 8 :: The copy number track would fall.
- A normal result :: The middle band should be a single line at one half.

@n-mosaic-4 | mosaic | imprint
? People in this family have neck paragangliomas. The family tree is shown. Which gene is most likely?
= SDHD :: Disease appears after passing through a father. The affected daughter’s children are well even if they inherited it.
- SDHB :: Risk is the same from either parent.
- VHL :: Risk is the same from either parent, and other tumours are expected.
- RET :: This gives medullary thyroid cancer and phaeochromocytoma, from either parent.
- NF1 :: Cutaneous signs are expected, from either parent.

@n-mosaic-5 | mosaic | gonad
? Two of three children have severe osteogenesis imperfecta. The family tree is shown. Both have the same COL1A1 variant. Neither parent has it in blood. What is the best explanation?
= Germline mosaicism in a parent :: This explains two affected children with a dominant variant and clear blood tests.
- Autosomal recessive inheritance :: The variant is in one copy of a gene that acts in a dominant way.
- Two separate de novo variants :: The same variant twice by chance is extremely unlikely.
- Reduced penetrance in a parent :: Neither parent carries the variant in blood.
- Uniparental disomy :: This does not create a de novo variant in one copy.

@n-tests-1 | tests | del
? A 4-year-old has delay and a congenital heart defect. The plot shows part of the array. What does it show?
= A deletion :: The copy number falls, and with one copy left there can be no middle band.
- A duplication :: The copy number would rise, with four allele bands.
- A long run of identical copies :: The copy number would stay at zero.
- A balanced inversion :: An array cannot detect this.
- Mosaic trisomy :: The copy number would rise slightly.

@n-tests-2 | tests | dup
? What does this array plot show?
= A duplication :: The copy number rises, and three copies give allele bands at one third and two thirds.
- A deletion :: The copy number would fall, and the middle band would vanish.
- Uniparental disomy :: The copy number would not change.
- A run of identical copies from related parents :: The copy number would not change.
- A triplet repeat expansion :: Arrays do not detect these.

@n-tests-3 | tests | dmd
? A boy with Duchenne muscular dystrophy has died without testing. The chart shows DMD dosage in his mother. What does it mean?
= She carries a deletion of exons 46 to 50 :: Half dosage means that one of her two X chromosomes lacks these exons.
- She is not a carrier, as some signal remains :: The remaining signal comes from her normal X.
- She has a duplication of exons 46 to 50 :: Dosage would be 1.5.
- Her son had a point variant :: The likely cause is the deletion seen here.
- The test has failed :: The other exons give a clear, even result.

@n-tests-4 | tests | 
? A woman with a strong family history has a normal exome. Her relatives have a known deep intronic variant. Why was it missed?
= Exome capture targets coding regions :: Most intronic sequence is not read, so a known variant needs a targeted test.
- The variant is mosaic :: Nothing suggests this in an inherited variant.
- Exomes cannot find single letter changes :: They find these well in coding regions.
- She must have a different condition :: The family variant has not yet been tested in her.
- Read depth is always too low :: Depth is usually good where the capture works.

@n-tests-5 | tests | 
? A man who had a bone marrow transplant from his sister needs germline testing for a cancer gene. Which sample is best?
= Cultured skin fibroblasts :: His blood now carries his sister’s DNA. Cultured skin gives his own.
- Blood, taken twice :: Both samples would give the donor’s DNA.
- Saliva :: It contains many white blood cells, so it holds donor DNA.
- His tumour block only :: It mixes inherited and acquired variants.
- His sister’s blood :: She may not share the variant.

@n-classify-1 | classify | 
? A missense variant appears new in a child with a matching phenotype. Which step is needed before you use the strongest level of evidence for a de novo variant?
= Confirm that both parents are the true parents :: Without this, the evidence is used at a lower strength.
- Show that the variant is absent from gnomAD and other databases :: This is a separate line of evidence.
- Test the grandparents :: This adds nothing if the parents test negative.
- Repeat the exome in the child :: This confirms the call, not that it is new.
- Find a second family :: Useful, but it is separate evidence.

@n-classify-2 | classify | 
? A VUS in BRCA2 is found in a woman with breast cancer. Her well sister asks to be tested for it. What is right?
= Do not offer it as a predictive test :: A VUS cannot tell her whether her risk is higher or lower.
- Test her, and screen if she has it :: This treats an unproven variant as harmful.
- Test her, and discharge if she does not :: She may still have a raised risk from family history.
- Offer her risk-reducing surgery :: Surgery must not rest on a VUS.
- Tell her that the variant is benign :: Its effect is unknown.

@n-classify-3 | classify | 
? A variant segregates with disease in four affected relatives across two generations. What does this support most directly?
= Linkage of the region to the disease :: Another variant nearby could still be the true cause, so it is supportive evidence only.
- Proof that the variant causes disease :: Segregation alone does not prove this.
- Full penetrance :: Well relatives need to be tested to judge this.
- A loss of function mechanism :: Segregation says nothing about mechanism.
- That it is absent from the population :: This needs population data.

@n-classify-4 | classify | 
? A canonical splice site variant removes an exon. The exon has 90 bases, so the reading frame is kept. Why is this important?
= The protein may keep some function :: An in-frame loss does not always act as a null variant, so the evidence may need to be lowered.
- It proves that the variant is benign :: The lost exon may be essential.
- It always causes nonsense-mediated decay :: This needs a frame shift with an early stop.
- It cannot be tested in RNA :: RNA studies are the best way to check it.
- It means the variant is recessive :: Frame does not decide inheritance.

@n-classify-5 | classify | 
? A laboratory changes a variant from likely pathogenic to VUS. A woman had surgery because of it, and three relatives had predictive tests. What should happen first?
= Tell her, and review the relatives :: People need the new class, and their plans must be looked at again.
- Nothing, as the surgery has already been done :: Relatives may still be acting on the old result.
- Wait for a second change :: Delay may lead to harm or needless screening.
- Write to the relatives only :: She needs to know too, and should hear it with support.
- Delete the earlier report :: Records must be kept, with the change recorded.

@n-lynch-1 | lynch | ihcMLH1
? A man of 72 has cancer of the right side of the colon. His tumour stains are shown. There is no family history. What is the best next test?
= BRAF p.Val600Glu, then MLH1 methylation :: Loss of MLH1 and PMS2 is most often acquired at this age.
- Germline MSH2 testing :: MSH2 is present in the tumour.
- Germline MLH1 testing at once :: Exclude the common acquired cause first.
- No more tests, as he is over 70 :: The pattern still needs an explanation.
- PMS2 testing alone :: PMS2 is lost here because its partner MLH1 is missing.

@n-lynch-2 | lynch | ihcMSH6
? A woman of 58 has endometrial cancer. Her tumour stains are shown. Which gene is most likely to carry a germline variant?
= MSH6 :: It is the only protein lost. MSH6 often presents later, with endometrial cancer.
- MSH2 :: Loss of MSH2 takes MSH6 with it, so both would be missing.
- MLH1 :: This would remove MLH1 and PMS2.
- PMS2 :: This would remove PMS2 alone.
- EPCAM :: A deletion silences MSH2, so both MSH2 and MSH6 would be lost.

@n-lynch-3 | lynch | ihcMSH2
? A woman of 44 has colorectal cancer with the stains shown. Sequencing of MSH2 and MSH6 is normal. What should be checked next?
= Large deletions, including EPCAM :: Deletions are common here, and EPCAM deletions silence MSH2.
- BRAF testing :: This helps when MLH1 is lost.
- MLH1 methylation :: MLH1 is present in this tumour.
- Nothing more, as Lynch syndrome is excluded :: Sequencing alone can miss deletions.
- APC testing :: This would not explain the stain pattern.

@n-pten-1 | pten | 
? A man of 38 has a PTEN variant. He asks about bowel checks. Which answer fits UK advice?
= Colonoscopy at 35 to 40, then by findings :: Polyps of several types are common, and later checks depend on what is found.
- Yearly colonoscopy from 18 :: This is far more than advised.
- Every 2 years from 25 :: This is for MLH1 and MSH2 in Lynch syndrome.
- None at any age :: Colorectal cancer risk is raised.
- Only if he has symptoms :: A planned check is advised.

@n-pten-2 | pten | 
? A child of 6 has a PTEN variant, found because of autism and severe macrocephaly. What should the family hear about cancer checks?
= Thyroid checks start later, at 18 :: UK advice starts yearly thyroid ultrasound at 18. A new neck mass at any age needs review.
- Breast MRI should start at 12 :: This starts at 30 in women.
- Whole-body MRI is needed each year :: This is for TP53 variants.
- No checks will ever be needed :: Adult cancer risks are high.
- The thyroid should be removed before the teens :: This is not advised in children without disease.

@n-loss-1 | loss | 
? A baby is stillborn at 36 weeks. The baby looks normal, and the post-mortem finds no cause. The mother has syncope when startled by her alarm clock. What should be done first?
= An ECG in both parents :: Syncope with sudden noise suggests long QT syndrome type 2, which can cause stillbirth.
- Karyotype of both parents :: The history points to an arrhythmia.
- MTHFR testing :: Common variants do not explain stillbirth.
- No tests, as the baby looked normal :: Cardiac rhythm disease leaves no visible sign.
- Exome testing of the parents only :: A simple ECG comes first.

@n-loss-2 | loss | 
? A couple have had three early losses. The third showed trisomy 16. What does this suggest?
= A chance event, with a fair outlook :: Trisomy 16 is common in early loss and is rarely due to a parental rearrangement.
- One parent has a balanced translocation :: This gives unbalanced segments, not simple trisomy 16.
- The mother needs heparin :: This is for antiphospholipid syndrome.
- They need donor eggs :: Most couples go on to have a baby without this.
- The father has a high sperm fragmentation rate :: This does not explain the trisomy.

@n-loss-3 | loss | 
? After a termination for several anomalies, the parents agree to storage of fetal DNA but decline research. What is right?
= Store it for clinical use and record their choice :: Storage for care and use in research are separate decisions.
- Storage is not allowed without research consent :: These are not linked.
- Use it for research as long as the names are removed :: They have declined.
- Destroy it when the report is issued :: This could prevent a later diagnosis.
- Ask them again at every visit :: Repeated pressure is not fair.

@n-arthro-1 | arthro | 
? A baby has overlapping clenched fingers, talipes and micrognathia opening. Her father has the same hands and feet. Learning in the family is normal. What is most likely?
= Distal arthrogryposis :: Contractures of hands and feet with normal learning, passed from parent to child, fit this group.
- Amyoplasia :: This is sporadic and affects large joints with thin muscles.
- Trisomy 18 :: Her father would not be affected, and other anomalies are expected.
- Spinal muscular atrophy :: Weakness and areflexia would be the main signs.
- Maternal myasthenia :: Her father’s signs would not fit.

@n-arthro-2 | arthro | 
? A baby has contractures of all limbs. His mother has cataracts at 32 and slow release of her grip. Which test is needed?
= DMPK repeat test :: This is congenital myotonic dystrophy, passed on by the mother.
- SMN1 copy number :: This would not explain her cataracts or grip.
- Acetylcholine receptor antibodies :: She has no tiring weakness.
- Chromosome breakage test :: This is for Fanconi anaemia.
- 15q11 methylation :: Prader-Willi syndrome causes hypotonia, but not these signs in the mother.

@n-arthro-3 | arthro | 
? Which prenatal finding most suggests that contractures come from lack of movement and not from a bone problem?
= Polyhydramnios :: A fetus who cannot move or swallow well has contractures and excess fluid.
- Bowed femora :: This suggests a skeletal dysplasia.
- Fractures of several bones :: This suggests osteogenesis imperfecta.
- Polydactyly :: This suggests a syndrome of limb patterning.
- A short nose bone :: This is a marker for trisomy 21.

@n-therapy-1 | therapy | 
? A man with Duchenne muscular dystrophy has a deletion of exon 51 to 55. A company offers a drug that skips exon 51. Why is he not suitable?
= Exon 51 is already missing :: There is nothing to skip, and skipping must restore the frame next to the deletion.
- The drug works only in women :: Sex does not decide this.
- He has too little CK :: CK does not decide whether skipping can work.
- Skipping works only for duplications :: It is mostly used for deletions.
- The gene is too large to treat :: Skipping acts on the RNA, not the whole gene.

@n-therapy-2 | therapy | 
? A baby with SMA is found by testing at birth because a sister is affected. She has no signs and two SMN2 copies. When should treatment be planned?
= At once, before signs appear :: Lost motor neurons do not recover, so early treatment gives the best result.
- When weakness starts :: Many neurons will already be lost.
- At 6 months, after a repeat test :: This delay could cost movement and breathing.
- Never, as two copies means mild disease :: Two copies usually means severe disease.
- After an exome test :: The diagnosis is already clear.

@n-therapy-3 | therapy | 
? Why can gene therapy that uses an AAV carrier usually be given only once?
= The body makes antibodies to the carrier :: A second dose would be blocked, or could cause a reaction.
- The gene joins every chromosome :: AAV mostly stays separate from the chromosomes.
- One dose always cures the disease :: Many conditions improve but are not cured.
- The virus stays infectious :: The carrier cannot copy itself.
- The gene is passed to children :: This is not the reason, and is not the aim.

@n-arrhythmia-1 | arrhythmia | 
? A 9-year-old boy has syncope while running for a bus. His resting ECG and echocardiogram are normal. His uncle drowned at 14. Which test is most useful next?
= Exercise ECG :: Catecholaminergic polymorphic ventricular tachycardia shows itself on exercise, with a normal resting ECG.
- Ajmaline challenge :: This is for Brugada syndrome.
- Tilt test alone :: This could wrongly reassure in a boy who has syncope on exercise.
- Cardiac MRI alone :: The heart is usually normal in this condition.
- EEG alone :: Syncope on exercise is a heart problem until proved otherwise.

@n-arrhythmia-2 | arrhythmia | 
? A woman with type 2 long QT syndrome has just had a baby. What is most important?
= Continue her beta blocker :: The months after birth are a high-risk time, most of all in type 2.
- Stop her beta blocker while breastfeeding :: This raises her risk. Suitable drugs can be used.
- No special care, as pregnancy is over :: Risk is higher after birth than during pregnancy.
- Test the baby at 10 years :: Test early, as babies can be affected.
- Avoid all exercise for life :: Noise and sudden waking are the main triggers in type 2.

@n-arrhythmia-3 | arrhythmia | 
? A KCNQ1 VUS is reported after a normal post-mortem in a man of 25. His sister has a normal ECG and exercise test. What is right?
= Do not use the variant to guide her care :: A VUS cannot guide care. Follow-up rests on clinical tests.
- Start her on a beta blocker because of the VUS :: Treatment needs clinical signs or a proven variant.
- Discharge her if she lacks the VUS :: The cause of death is still unknown.
- Tell her it caused his death :: This has not been shown.
- Fit a defibrillator :: Nothing here supports this.

@n-ataxia-1 | ataxia | 
? A 13-year-old has worsening balance, dysarthria, absent ankle reflexes and an upgoing plantar. Exome testing is normal. What is the best next step?
= Test for the FXN GAA repeat :: Friedreich ataxia fits, and a standard exome does not find this repeat.
- Repeat the exome in a year :: It would miss the repeat again.
- Reassure, as the exome is normal :: A normal exome does not exclude repeat disorders.
- Test only for SCA genes :: Recessive disease is more likely at this age.
- Give levodopa as the main test :: This is for dystonia that varies through the day.

@n-ataxia-2 | ataxia | 
? A girl of 4 became ataxic soon after she learned to walk. She has red vessels on the whites of her eyes and has had many respiratory infections. Alpha-fetoprotein is high. What must be avoided if possible?
= X-rays and radiotherapy :: Ataxia-telangiectasia makes cells very sensitive to radiation.
- Physiotherapy :: This helps her.
- Inactivated vaccines :: These are safe and useful.
- Swimming :: This is safe with supervision.
- Sunlight :: This is the concern in xeroderma pigmentosum.

@n-ataxia-3 | ataxia | 
? The mother of a child with ataxia-telangiectasia is 40 and well. What advice matters for her own health?
= She has a raised breast cancer risk :: One ATM variant raises the risk about two to three times, and some variants more.
- She will develop ataxia in later life :: One copy does not cause ataxia.
- She needs immunoglobulin :: Carriers have normal immunity.
- She must avoid all X-rays, including mammograms :: Mammograms are still advised when due.
- Her own risk is the same as anyone’s :: This misses the breast cancer risk.

@n-ataxia-4 | ataxia | 
? A woman of 24 has ataxia from vitamin E deficiency. Why is this diagnosis so important?
= High-dose vitamin E can halt it :: Ataxia with vitamin E deficiency (TTPA) looks like Friedreich ataxia but is treatable.
- Each of her children has a 1 in 2 risk :: It is recessive, so the risk to children is low.
- It leads to leukaemia :: This is a concern in ataxia-telangiectasia.
- It resolves without treatment :: It gets worse without vitamin E.
- It rules out ophthalmic disease :: Retinal disease can occur, so eyes need checks.

@n-pnd-1 | pnd | 
? NIPT reports a high chance of 45,X. The scan is normal at 13 weeks. Which explanation, apart from a false alarm in the placenta, must you consider?
= The mother may be mosaic for 45,X :: NIPT reads mostly the mother’s DNA, and some women lose an X in blood cells with age.
- The father has 45,X :: A living man cannot have a 45,X karyotype in this way.
- The test has measured the baby’s age :: NIPT does not do this.
- The baby must have trisomy 21 :: The result does not suggest this.
- A twin always explains it :: A lost twin is possible, but not the only cause.

@n-pnd-2 | pnd | 
? The chance of trisomy 21 before testing is 1 in 100. NIPT has 99% sensitivity and a false positive rate of 0.1%. The result is high chance. How likely is trisomy 21?
= About 91% :: In 10,000 pregnancies, 99 true and about 10 false results: 99 ÷ 109.
- About 99% :: This is the sensitivity, not the chance after a positive result.
- About 50% :: This would fit a much lower starting chance.
- About 10% :: This is close to the share that is false, not true.
- 100% :: NIPT is a screening test, so false results happen.

@n-pnd-3 | pnd | 
? Both parents carry the same recessive variant. Why is prenatal diagnosis from the mother’s blood harder than for a de novo dominant variant?
= Her own variant is in her blood too :: The test must measure a tiny imbalance, or follow the haplotypes, and not just look for the variant.
- Fetal DNA is absent in recessive disease :: It is present in every pregnancy from early on.
- The father’s DNA hides the result :: His DNA is not in her blood, apart from through the fetus.
- The variant is too small to see :: Size is not the problem.
- The test works only after 24 weeks :: It can be done from the first trimester.

@n-growth-1 | growth | 
? A baby with Beckwith-Wiedemann syndrome has a CDKN1C variant from her mother. What is the risk for the mother’s next child?
= 1 in 2 :: CDKN1C works from the mother’s copy, so each child who inherits it from her can be affected.
- Under 1% :: This fits most methylation causes, not an inherited variant.
- 1 in 4 :: This is for recessive conditions.
- None :: The variant is in the mother, so risk is high.
- Certain :: Half of her children will inherit her other copy.

@n-growth-2 | growth | 
? A boy with unilateral overgrowth has normal 11p15 methylation in blood. Clinical signs of Beckwith-Wiedemann syndrome are strong. What is the best next step?
= Test a cheek swab or skin :: The change is often mosaic and can be missed in blood.
- Exclude the condition :: A normal blood test does not do this.
- Stop tumour checks :: Checks follow clinical signs while tests continue.
- Test the mother’s karyotype first :: This is for rare rearrangements.
- Repeat the same blood test yearly :: The level in blood is unlikely to rise.

@n-neurocut-1 | neurocut | 
? A man has café-au-lait macules and freckles on one side of his chest only. NF1 testing in blood is normal. His partner is pregnant. What is right?
= He may be mosaic, so the baby has some risk :: Egg or sperm cells can be involved, and an affected child has the condition in full.
- The risk is 1 in 2 :: This is for people with the variant in every cell.
- There is no risk, as blood is normal :: Blood does not show what is in sperm.
- He has Legius syndrome :: Patches would be bilateral.
- His child could only have the same small patch of skin :: An affected child would have it throughout the body.

@n-neurocut-2 | neurocut | 
? A woman of 35 with tuberous sclerosis is becoming dyspnoeic. What is the main concern?
= Lymphangioleiomyomatosis :: Cysts in the lungs affect many adult women with tuberous sclerosis. She needs a chest CT.
- Pulmonary stenosis :: This is typical of Noonan syndrome.
- Lung cancer from TSC2 :: This is not the typical link.
- Pulmonary arterial hypertension from BMPR2 :: This is a separate condition.
- A return of her cardiac rhabdomyoma :: These shrink in childhood.

@n-neurocut-3 | neurocut | 
? A 25-year-old with NF1 has headaches, sweating and a blood pressure of 190/110. Which test should be done first?
= Plasma or urine metanephrines :: Phaeochromocytoma is more common in NF1 and dangerous if missed.
- MRI for optic glioma :: This is mainly a childhood tumour and does not cause these signs.
- A skin biopsy :: This would not explain the blood pressure.
- NF1 gene test :: The diagnosis is already known.
- A sweat test :: This is for cystic fibrosis.

@n-dsd-1 | dsd | 
? A baby assigned female has a hernia repair. Each side contains a testis. Karyotype is 46,XY. Testosterone is normal for a boy. What is most likely?
= Complete androgen insensitivity :: Testes make testosterone, but the body cannot respond to it.
- Congenital adrenal hyperplasia from CYP21A2 :: This virilises 46,XX babies, and there would be ovaries.
- Swyer syndrome :: The gonads would be streaks, with a uterus.
- Turner syndrome :: The karyotype would show 45,X or a mosaic.
- MRKH syndrome :: The karyotype would be 46,XX, with ovaries.

@n-dsd-2 | dsd | 
? A girl of 16 has no breast development. She is tall, with a small uterus. FSH is high, and the karyotype is 46,XY. Why is early surgery on the gonads advised?
= They have a high tumour risk :: Gonadoblastoma can start early in complete 46,XY gonadal dysgenesis.
- They make too much testosterone :: Streak gonads make almost no hormone.
- They block growth of the uterus :: Oestrogen treatment is what the uterus needs.
- They will cause precocious puberty :: She has had no puberty.
- It is needed to confirm the karyotype :: Blood has already shown this.

@n-dsd-3 | dsd | 
? A couple’s first child has classic 21-hydroxylase deficiency. What is the chance that their next baby is an affected girl?
= 1 in 8 :: 1 in 4 to be affected, times 1 in 2 to be 46,XX.
- 1 in 4 :: This is the chance of being affected, for either sex.
- 1 in 2 :: This is the chance of a girl.
- 1 in 16 :: This halves the figure once too often.
- 2 in 3 :: This is the carrier chance for a well sibling.

@n-mtbasics-1 | mtbasics | mito
? The family tree shows a condition with deafness and diabetes. Which advice is right for the affected sons?
= Their children are not at risk :: Mitochondrial DNA passes from mothers. The tree shows it stopping at an affected son.
- Each child has a 1 in 2 risk :: This is for dominant conditions.
- Their daughters will all be carriers :: This is for X-linked conditions.
- Their sons only are at risk :: This is for Y-linked conditions.
- Their children need muscle biopsies :: They are not at risk, so no tests are needed.

@n-mtbasics-2 | mtbasics | het
? The chart shows the variant level in three tissues of a woman of 50. Her sister of 48 is well and has a blood test only, which is normal. What is right?
= Test her urine as well :: The level of m.3243A>G falls in blood with age, so a normal blood test can mislead.
- She is clear, as blood is the best sample :: Blood is the least reliable of these at her age.
- She needs nuclear gene tests :: The family variant is in mitochondrial DNA.
- She cannot be a carrier if her sister is affected :: All siblings of an affected woman are at risk.
- Her level must equal her sister’s :: Levels vary widely between siblings.

@n-muscle-1 | muscle | smn
? A hypotonic infant has a severe form of SMA. The chart shows copy numbers for the family. What is the most likely explanation for the father’s result?
= Both of his SMN1 copies are on one chromosome :: This “2+0” carrier state looks normal on a copy count.
- He is not a carrier, so the baby’s test must be wrong :: The baby has no SMN1, which proves disease.
- His SMN2 copies caused the disease :: SMN2 reduces severity.
- The mother passed on both copies :: Uniparental disomy is possible but much rarer.
- SMA is dominant in this family :: SMA due to SMN1 is recessive.

@n-muscle-2 | muscle | pmp
? A 20-year-old has pes cavus, foot drop and slow nerve conduction. The dosage chart is shown. What is the diagnosis?
= Charcot-Marie-Tooth disease type 1A :: Three copies of PMP22 give 1.5 times the usual dosage.
- Hereditary neuropathy with pressure palsies :: This is a PMP22 deletion, with half dosage.
- Charcot-Marie-Tooth disease type 2A :: This is due to MFN2, with near-normal conduction speed.
- X-linked Charcot-Marie-Tooth disease :: This is due to GJB1.
- Friedreich ataxia :: Ataxia would be the main problem, and PMP22 would be normal.

@n-muscle-3 | muscle | 
? A woman with Charcot-Marie-Tooth disease type 1A is about to start chemotherapy for lymphoma. Which drug needs special caution?
= Vincristine :: It can cause severe, sudden neuropathy in this condition.
- Rituximab :: It is not linked to neuropathy in this way.
- Prednisolone :: It is not a nerve toxin.
- Cyclophosphamide :: Neuropathy is not the main concern.
- Allopurinol :: It is not a nerve toxin.

@n-aorta-1 | aorta | veds
? The family tree shows two early deaths. A COL3A1 variant is found in stored tissue from the son. What should be offered to his sister first?
= Genetic counselling and a predictive test :: Her risk is 1 in 2, and the result changes emergency care, activity and pregnancy planning.
- An aortic catheter study :: Procedures inside arteries are dangerous in vascular Ehlers-Danlos syndrome.
- Colonoscopy :: This risks a perforation and is not a screening test here.
- Reassurance, as she is well at 28 :: Many people have no major event by this age.
- Surgery to replace her aorta :: There is no reason for this in a well person.

@n-aorta-2 | aorta | 
? A man with vascular Ehlers-Danlos syndrome comes to the emergency department with sudden abdominal pain. What is the safest first step?
= Urgent CT scan :: Rupture of an artery or the bowel must be found quickly without invasive tests.
- Catheter angiogram for diagnosis :: This can dissect his arteries.
- Colonoscopy :: This can perforate his bowel.
- Pain relief and discharge :: New severe pain is an emergency in this condition.
- Wait for a gene test :: The diagnosis is known, and time is short.

@n-hd-1 | hd | hd
? A well woman of 30 has a predictive test for Huntington disease. Her result is shown. How should you explain it?
= She may or may not develop it :: 36 to 39 repeats is the reduced penetrance range.
- She will certainly develop it :: This applies to 40 repeats or more.
- She will not develop it, nor will her children :: She may develop it, and the repeat can grow in the next generation.
- It is an intermediate result, with no risk to her :: Intermediate is 27 to 35.
- Her illness will start at 38 :: Repeat number is not an age.

@n-hd-2 | hd | hdOne
? A man with chorea and a strong family history has the HTT result shown. What must the laboratory do before calling this normal?
= Look for a hidden large expansion :: A single peak may be two equal copies, or one normal copy with a hidden expansion.
- Nothing, as one peak is always normal :: This could miss a large expansion.
- Report two copies of 36 :: The peak is at 18.
- Test his mitochondrial DNA :: This would not explain a single HTT peak.
- Sequence BRCA1 :: This has no link to chorea.

@n-delay-1 | delay | del
? A child with mild delay has the array change shown, at 16p11.2. His well mother has the same change. What should you tell the family?
= It adds to risk, with variable effects :: 16p11.2 deletions have reduced penetrance and variable effects.
- It is benign, as his mother is well :: Well parents can carry changes that raise risk.
- It explains everything, so no further tests are ever needed :: Look again if his picture is more severe than expected.
- His siblings have a 1 in 4 risk :: The risk of inheriting it from his mother is 1 in 2.
- His mother must have learning difficulties :: She is well, and this is common.

@n-delay-2 | delay | 
? A child with delay is adopted and no birth relatives are available. Genome testing shows a missense VUS in a gene that fits partly. What is the best next step?
= Review the child, and consider functional tests :: Clinical fit and functional tests can help when parents cannot be tested.
- Call it the cause, as he has delay :: The evidence is not strong enough.
- Ask social services to trace birth parents for a test at once :: This needs a clear benefit to the child, consent and care.
- Ignore it for good :: It should be reviewed as evidence grows.
- Test his adoptive parents :: They are not biologically related.

@n-mosaic-6 | mosaic | meth
? A hypotonic neonate feeds poorly and has undescended testes. The chart shows methylation at SNRPN. What does it mean?
= Prader-Willi syndrome, cause not yet known :: Only the mother’s methylated pattern is present. A deletion, UPD and an imprinting defect all look like this.
- Angelman syndrome :: Methylation would be close to 0%.
- Prader-Willi syndrome due to a deletion :: The methylation result alone cannot show which cause it is.
- A normal result :: One methylated and one unmethylated copy gives 50%.
- Spinal muscular atrophy :: This is found by SMN1 copy number, not by methylation.

@n-perox-1 | perox | 
? A hypotonic neonate has a high forehead, a large fontanelle, seizures and hepatomegaly. Which blood test is the best first choice for the likely diagnosis?
= Very long chain fatty acids :: They are raised in Zellweger spectrum disorder, a failure to build peroxisomes.
- Transferrin glycoforms :: This tests for disorders of glycosylation, which are another possibility.
- White cell cystine :: This is for cystinosis.
- Urine succinylacetone :: This is for tyrosinaemia type 1.
- Creatine kinase alone :: This is for myopathy and would not explain the liver.

@n-minors-1 | minors | 
? A boy of 10 is well. His mother has a pathogenic FAP variant in APC. When should he be offered a predictive test?
= At 12 to 14, before colonoscopy is due :: The result changes his care in childhood, so waiting for adulthood would be wrong.
- At 18, when he can decide alone :: Polyps and even cancer can occur before this.
- At birth, by cord blood :: This is earlier than needed unless there is another concern.
- Only if he has bleeding :: Polyps are often silent.
- Never, as he can have colonoscopy without a test :: A negative test would spare him many procedures.

@n-minors-2 | minors | 
? Parents want carrier testing for cystic fibrosis in their healthy 6-year-old, whose brother is affected. What is the best response?
= Explain why it is usually left until the child can decide :: The result does not change care now. Talk through their worries and plan when to raise it.
- Test, because parents have the right to know every genetic result about their child :: Parental choice is limited by the child’s interests.
- Refuse and discharge them :: Their concerns still need time and an answer.
- Tell them that the child must be a carrier :: The chance is 2 in 3.
- Test the school class as well :: This has no purpose.

@n-riskcomm-1 | riskcomm | 
? A leaflet says that a drug “doubles the risk” of a congenital anomaly. The usual risk is 1 in 1,000. How should you put it?
= From 1 in 1,000 to 2 in 1,000 :: Actual numbers with the same bottom number are easiest to compare.
- A 100% increase :: This sounds alarming and hides the small actual risk.
- From 1 in 1,000 to 1 in 500 :: Correct, but a changing bottom number is easy to misread.
- Twice as dangerous :: This gives no starting point.
- A very small risk :: Words alone mean different things to different people.

@n-riskcomm-2 | riskcomm | 
? A screening test for a rare condition is 99% sensitive and 99% specific. A woman with a positive result thinks that she has a 99% chance of having it. What has she missed?
= How rare the condition is :: When few people have it, most positive results are false, even with a good test.
- That sensitivity should be added to specificity :: These are never added to give a person’s chance.
- That the test must be repeated twice to count :: Repeating may help, but this is not the error.
- That the result applies only to her children :: The result is about her.
- That a good test is always right :: No screening test is always right, but this does not explain the number.

@n-talks-1 | talks | 
? You have just told parents that their baby has a serious condition. They are silent. What is best to do next?
= Wait, then ask what they are thinking :: Silence gives time to take it in. An open question shows what they need next.
- Explain the gene and the test method in full detail :: Little is taken in just after bad news.
- Leave them with a leaflet :: They need a person with them.
- Say that it could have been worse :: This dismisses their feelings.
- Ask them to decide about another pregnancy :: This is far too early.

@n-talks-2 | talks | 
? A woman in clinic says, “It is my fault. I gave it to him.” Her son has an X-linked condition. What is the best first response?
= Name the feeling, and say that she could not have chosen or prevented this :: Guilt is common. Acknowledge it before giving facts.
- Tell her not to be silly :: This closes the conversation.
- Explain X-inactivation in detail to show that she is only partly responsible :: Facts before feelings are rarely heard, and this suggests blame.
- Change the subject to treatment :: Her distress will stay unspoken.
- Agree that it came from her side :: This is true of the gene, but it sounds like blame.

@n-clinic-1 | clinic | 
? A man is referred because of “muscular dystrophy in the family”. He has no records. His uncle walked until 60. What should you do before you arrange any test for him?
= Confirm the diagnosis in the uncle :: The right test for him depends on the exact diagnosis, and family labels are often wrong.
- Request a panel of all muscle genes for him now :: A negative panel in a well relative would mean little.
- Test him for a DMD deletion only :: Walking at 60 makes other causes more likely.
- Tell him that he is not at risk :: This cannot be known yet.
- Arrange a muscle biopsy for him :: He is well, and this would not answer the question.

@n-clinic-2 | clinic | 
? In a family tree, which feature should always be recorded for each affected person?
= Diagnosis and age at diagnosis :: These two facts drive most risk estimates and test criteria.
- Occupation and full address :: These are not needed for risk.
- Blood group :: This rarely helps.
- Height and weight :: This matters only for some conditions.
- Hospital number of every relative :: This is not needed, and is more personal data than you should hold.
`);
