import type { Playbook, Question } from './types';

/**
 * Playbooks for the five critical-care scenarios: eclampsia, the intrapartum
 * tracing, maternal sepsis, ketoacidosis and maternal collapse.
 * Numbers follow the verified rows checked against the primary sources in
 * December 2026 and must agree with the benchmarks in src/sim/cases.
 */

/* ───────────────────────── 1. eclampsia ───────────────────────── */

const PB_ECLAMPSIA: Playbook = {
  id: 'eclampsia',
  scenario: 'eclampsia',
  name: 'Severe preeclampsia and eclampsia',
  short: 'Eclampsia',
  hue: 15,
  icon: 'Zap',
  oneLiner:
    'A seizure in preeclampsia: protect her airway, load magnesium, bring the pressure out of the severe range, then plan the birth.',
  sequence: [
    'Minute one: call for help, note the time, rails up, nothing in her mouth.',
    'Turn her onto her side and open the airway. Most fits stop on their own in 60 to 90 seconds.',
    'Magnesium sulfate 4 to 6 g IV over 20 to 30 minutes, then 1 to 2 g an hour.',
    'Treat severe-range pressure within 30 to 60 minutes: labetalol IV, hydralazine IV, or nifedipine by mouth if there is no line.',
    'Send platelets, creatinine, AST, ALT and LDH, with a protein measure.',
    'Hourly reflexes, respiratory rate and urine output, with calcium gluconate 1 g kept at the bedside.',
    'Read the tracing once she has recovered, not during the fit.',
    'Bring in anesthesia and the newborn team and plan the birth; vaginal birth if she is stable.',
    'Keep magnesium running through delivery and for 24 hours after it.',
  ],
  blocks: [
    {
      title: 'The words',
      body:
        '- **Hypertension in pregnancy**: systolic 140 or more, or diastolic 90 or more, on two occasions at least 4 hours apart after 20+0, in someone previously normotensive.\n- **Preeclampsia**: that hypertension plus proteinuria, or plus any severe feature even with no protein.\n- **Severe-range pressure**: 160 systolic or 110 diastolic. In hospital it is confirmed after 15 minutes, not 4 hours, so that treatment can start.\n- **Eclampsia**: a tonic-clonic, focal or multifocal seizure in preeclampsia with no other cause.\n- **HELLP**: hemolysis, raised transaminases and low platelets, a laboratory triad.\n- **PRES**: posterior reversible encephalopathy syndrome, vasogenic edema on MRI presenting as seizure, headache, visual loss or altered consciousness.\n- **Expectant management**: continuing a pregnancy with severe features before 34+0, in hospital, with steroids, while mother and fetus stay stable.',
      src: ['ht-pb222', 'ht-aafp24'],
    },
    {
      title: 'Mechanism: a placenta first, a brain second',
      body:
        'Stage one is a placenta whose spiral arteries were never fully converted, so flow arrives as a high-velocity jet instead of a slow stream. Stage two is what the stressed placenta releases into the maternal circulation: antiangiogenic factors that take out endothelial function everywhere. That single lesion explains the whole syndrome — a leaky glomerulus (protein), a leaky liver sinusoid (pain, transaminases), consumed platelets, and a leaky cerebral capillary bed.\n\nThe seizure is the cerebral end of it. Pressure rises past the ceiling of cerebral autoregulation, the posterior circulation leaks first because it has the least sympathetic innervation, and the edema that follows is what PRES shows on imaging. This is why magnesium, not a pressure drug, is the anticonvulsant, and why eclampsia happens at pressures that look unremarkable: it is endothelium, not a number.',
      src: ['ht-pb222', 'ht-hellp09'],
    },
    {
      title: 'Recognition: the warnings, and the patients with none',
      body:
        'Premonitory symptoms precede 78 to 83% of eclamptic seizures — headache that does not answer acetaminophen, visual change, right upper quadrant pain. But 20 to 38% have none of the classic signs, so a first fit can be the first sign.\n\nHELLP is the quiet version.\n- About 70% appears before birth and 30% after.\n- Up to 15% have neither hypertension nor proteinuria.\n- Right upper quadrant pain or malaise is present in up to 90%, vomiting in half.\n- While it worsens the platelet count falls about 40% a day; the nadir comes a mean of about 23 hours after delivery.\n\nUp to half of gestational hypertension goes on to develop proteinuria, and more when it starts before 32 weeks. Treat gestational hypertension as preeclampsia that has not declared itself.',
      src: ['ht-pb222', 'ht-hellp09'],
    },
    {
      title: 'The numbers that decide',
      body:
        '**Proteinuria**: 300 mg or more in 24 hours, or a protein/creatinine ratio of 0.3 mg/mg or more. A dipstick of 2+ counts only when no quantitative test is available.\n\n**Severe features** (any one, with hypertension, makes it severe):\n- severe-range pressure\n- platelets under 100 x10\u2079/L\n- creatinine above 1.1 mg/dL, or doubled from baseline\n- transaminases above twice the laboratory upper limit — not a fixed 70 U/L\n- pulmonary edema\n- new headache unresponsive to medication and not otherwise explained, or visual symptoms\n\n**HELLP, Tennessee criteria**: platelets 100 x10\u2079/L or less, AST 70 IU/L or more, LDH 600 IU/L or more.\n\n**Neuraxial anesthesia**: acceptable at a platelet count of 70 x10\u2079/L or more when the count is stable, there is no other coagulopathy and no antiplatelet or anticoagulant drug.\n\n**Birth**: 37+0 without severe features; 34+0 or later with them, after stabilisation.',
      src: ['ht-pb222', 'ht-hellp09'],
    },
    {
      title: 'Magnesium: dose, level, antidote',
      body:
        '- **IV**: 4 to 6 g over 20 to 30 minutes, then 1 to 2 g an hour, continued 24 hours after birth.\n- **IM**, when there is no pump: 10 g to start, 5 g into each buttock, then 5 g every 4 hours.\n- **A seizure on magnesium already**: another 2 to 4 g over 5 to 15 minutes.\n- **Creatinine 1.0 to 1.5 mg/dL, or urine under 30 mL/h for more than 4 hours**: load normally, then 1 g an hour only, with a level every 4 hours. Stop and recheck every 2 hours above 9.6 mg/dL (8 mEq/L).\n\nThe load is the same whatever the kidney does, because it fills a volume of distribution; only the infusion follows clearance.\n\n**Toxicity runs in order**: reflexes lost above about 9 mg/dL (7 mEq/L), respiratory depression at 12 (10), cardiac arrest at 30 (25). Reflexes are therefore the monitor. The antidote is IV calcium — most US units give 1 g of 10% calcium gluconate — with ventilation if breathing is depressed. Half-life about 5 hours. Contraindicated in myasthenia gravis.',
      src: ['ht-pb222', 'ht-mglabel'],
      varies: true,
    },
    {
      title: 'What magnesium is actually worth',
      body:
        '**Prevention (MAGPIE, 10,141 patients)**: eclampsia 0.8% against 1.9%, a 58% reduction (95% CI 40 to 71), which is 11 fewer seizures per 1,000 treated, about 91 treated to prevent one. Placental abruption also fell (RR 0.67). A quarter reported side effects against 5% on placebo.\n\n**ACOG figures**: without magnesium, seizures occur in about 4 in 200 with severe features and 1 in 200 without; the number needed to treat is 129 in asymptomatic patients and 36 in symptomatic ones.\n\n**Treatment (Eclampsia Trial Collaborative Group)**: in established eclampsia, magnesium beat diazepam — recurrent seizures 13.2% against 27.9% — and phenytoin, 5.7% against 17.1%.\n\nThere is no settled answer for preeclampsia without severe features: the trials are too small.',
      src: ['ht-magpie', 'ht-pb222', 'ht-eclampsia95'],
      varies: true,
    },
    {
      title: 'The three pressure drugs, exactly',
      body:
        '- **Labetalol**: 10 to 20 mg IV, then 20, 40 and 80 mg every 10 to 30 minutes, to a cumulative 300 mg. Avoid in asthma, preexisting myocardial disease, decompensated heart failure, heart block or bradycardia.\n- **Hydralazine**: 5 mg IV or IM, then 5 to 10 mg every 20 to 40 minutes, to a cumulative 20 mg. More maternal tachycardia and a larger fall than labetalol.\n- **Nifedipine, immediate release, by mouth**: 10 mg, then 20 mg at 20 minutes, then 20 mg at 20 minutes, then 10 to 20 mg every 2 to 6 hours, maximum 180 mg a day.\n\nAll three are first line. The oral option matters when there is no line yet. In a head-to-head trial of 894 patients, control within 6 hours was reached by 84% on nifedipine retard, 77% on labetalol and 76% on methyldopa — so nifedipine works, but methyldopa is a maintenance drug and has no place in an acute severe pressure. Giving nifedipine alongside magnesium does not increase serious magnesium effects.',
      src: ['ht-pb222', 'ht-aafp24', 'ht-easterling19'],
    },
    {
      title: 'When the first thing fails',
      body:
        '- **A second seizure on magnesium**: give another 2 to 4 g over 5 to 15 minutes and check the level and the infusion rate. Only then consider another anticonvulsant.\n- **Still fitting, focal signs, or she does not wake**: image the head. Also image when the first fit starts more than 48 to 72 hours after birth, which points elsewhere.\n- **Reflexes gone and breathing slow**: this is the infusion, not the disease. Stop it, give calcium, support ventilation, and restart at 1 g an hour with levels.\n- **Platelets of 25 with severe kidney injury and a near-normal liver**: this is a thrombotic microangiopathy, not HELLP, and delivery does not treat it. HELLP almost never appears before 20 weeks.\n- **Oliguria in the hours after birth**: expected, and not treated with boluses. Loading a preeclamptic patient with fluid buys pulmonary edema, because the problem is a leaky endothelium and a low oncotic pressure, not a dry circulation.',
      src: ['ht-pb222', 'ht-hellp09', 'ht-mglabel'],
    },
    {
      title: 'The fetus and the newborn',
      body:
        'During the fit the fetal heart almost always shows a prolonged deceleration, often with reduced variability and a compensatory tachycardia afterwards. It recovers when the mother does. Resuscitate her — position, airway, magnesium, pressure — and read the tracing afterwards. A cesarean started during a seizure is a cesarean done for the wrong reason.\n\nSevere features alone are not an indication for cesarean, and neither is eclampsia; vaginal birth is preferred when she is stable. Success falls with gestation: cesarean reaches about 97% below 28 weeks and 65% at 28 to 32 weeks.\n\nThe newborn exposed to magnesium may be floppy or breathe poorly in the first hours, so the newborn team should know it is running. Low platelets in the newborn track growth restriction rather than the severity of the mother\u2019s disease.',
      src: ['ht-pb222', 'ht-mglabel'],
    },
  ],
  numbers: [
    { label: 'Severe-range pressure', value: '160 systolic or 110 diastolic, confirmed after 15 minutes in hospital', src: ['ht-pb222', 'ht-aafp24'] },
    { label: 'Window to treat it', value: '30 to 60 minutes once it has persisted 15 minutes', src: ['ht-aafp24'] },
    { label: 'Magnesium load and infusion', value: '4 to 6 g IV over 20 to 30 min, then 1 to 2 g/h; 1 g/h if creatinine 1.0 to 1.5 mg/dL', src: ['ht-pb222'] },
    { label: 'Magnesium toxicity sequence', value: 'Reflexes lost above 9 mg/dL, breathing depressed at 12, arrest at 30', src: ['ht-mglabel', 'ht-pb222'] },
    { label: 'MAGPIE', value: 'Eclampsia 0.8% against 1.9%; 11 fewer per 1,000, about 91 treated to prevent one', src: ['ht-magpie'] },
    { label: 'Magnesium against diazepam in eclampsia', value: 'Recurrent seizures 13.2% against 27.9%', src: ['ht-eclampsia95'] },
    { label: 'Platelets for neuraxial anesthesia', value: '70 x10\u2079/L or more, stable, no other coagulopathy', src: ['ht-pb222'] },
    { label: 'Birth', value: '37+0 without severe features; 34+0 or later with them, after stabilisation', src: ['ht-pb222'] },
  ],
  traps: [
    'Reaching for a benzodiazepine first. Magnesium is the anticonvulsant; diazepam left 27.9% fitting again against 13.2%.',
    'Halving the magnesium load for a high creatinine. The load fills a volume; only the infusion follows the kidney.',
    'Treating the seizure and forgetting the pressure, or the pressure and forgetting the seizure. They are two separate orders.',
    'Waiting 4 hours to confirm a second severe reading. In hospital the confirmation interval is 15 minutes.',
    'Cutting to a cesarean during the fit, for a tracing that recovers with the mother.',
    'Giving methyldopa for an acute severe pressure. It is a maintenance drug and will not work in time.',
  ],
  src: ['ht-pb222', 'ht-aafp24', 'ht-magpie', 'ht-eclampsia95', 'ht-hellp09', 'ht-mglabel', 'ht-easterling19'],
};

/* ───────────────────────── 2. tracing ───────────────────────── */

const PB_TRACING: Playbook = {
  id: 'tracing',
  scenario: 'tracing',
  name: 'Reading the tracing in labor',
  short: 'Tracing',
  hue: 205,
  icon: 'Activity',
  oneLiner:
    'Most of labor is Category II: describe the tracing in its five parts, name the cause, treat that cause, and look again in 15 to 20 minutes.',
  sequence: [
    'Minute one: look at the mother first — pulse, pressure, temperature, and when the epidural was last topped up.',
    'Stop or halve the oxytocin and turn her onto either side.',
    'Lactated Ringer 500 to 1,000 mL over 20 minutes, unless pulmonary edema is a risk.',
    'Say the tracing out loud: contractions, baseline, variability, accelerations, decelerations, then the category.',
    'Examine her: cord, dilation, station, and whether the head sits higher than it did.',
    'Treat the cause — oxytocin off for tachysystole, fluid and position for hypotension, amnioinfusion for recurrent variables.',
    'Rub the scalp for 15 seconds between decelerations when variability is minimal.',
    'Look again 15 to 20 minutes after every step, and write down what you saw.',
    'Set a deadline: call the team, open the room, and deliver if it has not cleared.',
    'Take a paired cord gas from artery and vein at birth.',
  ],
  blocks: [
    {
      title: 'The words',
      body:
        '- **Baseline**: the mean rate over 10 minutes rounded to 5 bpm, excluding accelerations, decelerations and marked variability. At least 2 minutes of baseline must be visible. Normal 110 to 160.\n- **Variability**: peak-to-trough fluctuation. Absent, minimal (up to 5 bpm), moderate (6 to 25), marked (above 25).\n- **Acceleration**: abrupt rise, onset to peak under 30 seconds; 15 bpm for 15 seconds from 32+0, 10 by 10 before.\n- **Early / late**: gradual decelerations (30 seconds or more onset to nadir), lowest at the contraction peak or after it.\n- **Variable**: abrupt (under 30 seconds), at least 15 bpm deep, 15 seconds to under 2 minutes long.\n- **Prolonged**: at least 15 bpm below baseline for 2 to under 10 minutes. From 10 minutes it is a new baseline.\n- **Recurrent**: with 50% or more of contractions in any 20-minute segment.\n- **Tachysystole**: more than 5 contractions in 10 minutes, averaged over 30 minutes. Always say whether decelerations come with it.',
      src: ['fe-nichd08', 'fe-aafp20'],
    },
    {
      title: 'Mechanism: what each deceleration is telling you',
      body:
        'Every contraction squeezes the uterine arteries shut. The fetus lives on the oxygen already in the intervillous space and refills it in the pause, which is why short pauses — tachysystole — do the damage, not strong contractions.\n\n- **Late**: the placenta cannot meet the demand. Oxygen falls during the squeeze, the carotid chemoreceptors fire, the vagus slows the heart, and the dip lags behind the peak because the fall in oxygen does.\n- **Variable**: the cord is compressed. Onset and recovery are abrupt because the trigger is mechanical and instantaneous.\n- **Early**: head compression, harmless.\n\nVariability is the single most useful line on the paper, because it reports a brainstem that has oxygen and is arguing with itself through two sets of nerves. Sleep, prematurity, opioids, magnesium and betamethasone flatten it without any acidosis at all — which is why minimal variability is a reason to look harder, not a reason to operate.',
      src: ['fe-nichd08', 'fe-aafp20'],
    },
    {
      title: 'The three categories',
      body:
        '- **Category I**: baseline 110 to 160, moderate variability, no late or variable decelerations. Early decelerations and accelerations may be present. This predicts normal acid-base status at that moment.\n- **Category III**: sinusoidal; or **absent** variability with recurrent late decelerations, recurrent variable decelerations, or bradycardia. Resuscitate at once, and deliver if it does not clear.\n- **Category II**: everything else.\n\nThe practical consequence is that Category II is most of labor, and the category alone never decides anything. Minimal variability with recurrent late decelerations is Category II, not III, because variability is minimal rather than absent. Category II means: describe it, find a cause, treat it, and give yourself a time by which it must have changed. ACOG also recommends against relying on computerised interpretation as the primary basis for a decision; INFANT randomised 47,062 labors to computer alerts and found poor outcomes in 0.7% of both arms.',
      src: ['fe-aafp20', 'fe-nichd08', 'fe-cpg10', 'fe-cpg10sum'],
      varies: true,
    },
    {
      title: 'The four causes to name in labor',
      body:
        '- **Tachysystole**: more than 5 contractions in 10 minutes. Usually the oxytocin. Stop it first, because it costs nothing and it is the commonest answer.\n- **Hypotension**: after an epidural top-up or in the supine position. Check a pressure before you blame the placenta — the placenta was never the problem.\n- **Cord compression**: variables after the membranes rupture. Position, examine for a prolapsed cord, consider amnioinfusion.\n- **Uterine rupture**: in a trial of labor after one low transverse cesarean the rate is about 0.7%, and the first sign is nearly always the fetal heart, not pain or bleeding. Constant pain through a working epidural, contractions that lose their rhythm, a presenting part that has risen, and a deceleration that will not come back up: that is rupture until proved otherwise, and the answer is the operating room, not another 20 minutes.\n\nAlso think fever, abruption, and a maternal pulse being recorded in place of the fetal one.',
      src: ['fe-aafp20', 'lb-landon04', 'lb-holmgren12', 'fe-bcmresus24'],
    },
    {
      title: 'The numbers that decide',
      body:
        '- **Normal baseline**: 110 to 160 bpm. Tachycardia is above 160 for 10 minutes, bradycardia below 110 for 10 minutes.\n- **Moderate variability**: 6 to 25 bpm.\n- **Acceleration**: 15 bpm for 15 seconds from 32+0; 10 by 10 before 32+0.\n- **Recurrent**: 50% or more of contractions in 20 minutes.\n- **Tachysystole**: more than 5 in 10 minutes averaged over 30 minutes.\n- **Sinusoidal**: a smooth wave at 3 to 5 cycles per minute for 20 minutes or more. It means severe fetal anemia until shown otherwise, and it is Category III.\n- **Significant deceleration** (the Shields definition used by the Category II decision chart): any late deceleration, or a variable lasting more than 60 seconds whose nadir is below 60 bpm or more than 60 bpm below baseline.\n- **Scalp stimulation**: an acceleration makes acidemia very unlikely, likelihood ratio 0.06 (95% CI 0.01 to 0.31); no response raises the odds about 16-fold.\n- **Acidemia on a cord gas**: artery pH below 7.15 on the AAFP review; paired artery and vein samples are what make the result interpretable.',
      src: ['fe-nichd08', 'fe-aafp20', 'fe-shields18', 'fe-iowatree', 'fe-skupski02'],
    },
    {
      title: 'In utero resuscitation, with doses',
      body:
        'Do the cheap things first, together, not in sequence.\n- Turn her to either side, or knee-chest.\n- Reduce or stop the oxytocin; remove a prostaglandin insert if there is one.\n- Lactated Ringer 500 to 1,000 mL over 20 minutes, unless pulmonary edema is a risk.\n- Hypotension after an epidural: ephedrine 5 mg IV, repeated.\n- Examine for cord, dilation and station.\n- Tachysystole that persists after the oxytocin is paused, with a Category II or III tracing: terbutaline 0.25 mg subcutaneously.\n- Recurrent variables after the membranes rupture: amnioinfusion, warmed saline or Ringer, 500 mL over 30 minutes then 200 mL an hour. Decelerations persisted half as often (RR 0.53, 95% CI 0.38 to 0.74) and cesarean fell (RR 0.62, 0.46 to 0.83).\n- Modify pushing: with the urge only, or every second or third contraction.\n\nThen look again at 15 to 20 minutes. Each step earns one reassessment, and a tracing that improves buys time, not forgiveness.',
      src: ['fe-bcmresus24', 'fe-aafp20', 'fe-cpg10sum'],
    },
    {
      title: 'Oxygen: the habit ACOG 2025 ended',
      body:
        'ACOG Clinical Practice Guideline 10 (September 2025) recommends against routine maternal oxygen for a Category II or III tracing when the mother is not hypoxic. This is a strong recommendation on high-quality evidence, and it is the one genuinely new instruction in the guideline for most units.\n\nThe data behind it: a meta-analysis of 16 randomised trials in 2,052 women found a cord artery pH difference of exactly 0.00 (95% CI -0.01 to 0.01). In a dedicated trial in Category II labor, recurrent decelerations resolved in 75.4% on oxygen against 86.0% on room air.\n\nOxygen for a hypoxic mother is still oxygen for a hypoxic mother — eclampsia, pulmonary edema, sepsis, arrest. What has gone is the mask applied to the tracing. In practice it also removes a step that felt like treatment and delayed the steps that are.',
      src: ['fe-cpg10', 'fe-cpg10sum', 'fe-oxygen21'],
    },
    {
      title: 'When the first thing fails: the Category II clock',
      body:
        'A chart tested in six hospitals puts a clock on persistent Category II, counting significant decelerations. For pregnancies beyond 34 weeks:\n- **Moderate or marked variability**, significant decelerations with more than 50% of contractions for 30 minutes: resuscitate. If it persists, below 6 cm go to cesarean; from 6 cm continue only while progress is normal, reassessing every 15 minutes.\n- **Minimal or absent variability**, significant decelerations with more than 30% of contractions for 30 minutes: bring the team, give 30 more minutes, then deliver.\n\nAcross the six hospitals primary cesarean fell from 19.8% to 18.3%, 5-minute Apgar scores under 7 fell by about a quarter and severe unexpected newborn complications by about a quarter. The lesson is not the exact cut-offs; it is that writing a deadline down changes behaviour, and that the decision point differs by cervix as well as by tracing.\n\nAn instrument only helps at full dilation with the head low enough. Reaching for one because the tracing is frightening is how a failed vacuum becomes a crash cesarean.',
      src: ['fe-iowatree', 'fe-shields18', 'lb-msdovd'],
      varies: true,
    },
    {
      title: 'The newborn and the cord gas',
      body:
        'Clamp a segment and sample both vessels. The artery carries blood from the fetus and is the one that answers the question; the vein is what tells you the pair is genuine. A pH difference of at least 0.02 and a pCO2 difference of at least 4 mmHg (0.5 kPa) between the two means they came from different vessels. A narrower gap means both samples are probably venous, and a venous pH is reassuring about nothing.\n\nA gas does not change what you did, but it dates the insult and it protects the record. The pattern matters: a high pCO2 with a modest base deficit is respiratory and brief; a base deficit of 12 or more is metabolic and took time.\n\nUterine rupture is the cleanest illustration of the clock. In one series every baby born within 18 minutes of the prolonged deceleration had a cord pH of 7.0 or more.',
      src: ['fe-aafp20', 'lb-holmgren12'],
    },
  ],
  numbers: [
    { label: 'Normal baseline', value: '110 to 160 bpm, over a 10-minute window', src: ['fe-nichd08'] },
    { label: 'Moderate variability', value: '6 to 25 bpm peak to trough', src: ['fe-nichd08'] },
    { label: 'Acceleration', value: '15 bpm for 15 s from 32+0; 10 bpm for 10 s before', src: ['fe-nichd08'] },
    { label: 'Tachysystole', value: 'More than 5 contractions in 10 minutes, averaged over 30', src: ['fe-aafp20'] },
    { label: 'Recurrent', value: '50% or more of contractions in a 20-minute segment', src: ['fe-nichd08'] },
    { label: 'Scalp stimulation', value: 'An acceleration gives a likelihood ratio of 0.06 for acidemia', src: ['fe-skupski02'] },
    { label: 'Routine oxygen', value: '16 trials, 2,052 women: cord pH difference 0.00', src: ['fe-oxygen21', 'fe-cpg10'] },
    { label: 'Rupture after one low transverse cesarean', value: 'About 0.7%; every baby born within 18 minutes had a pH of 7.0 or more', src: ['lb-landon04', 'lb-holmgren12'] },
  ],
  traps: [
    'Calling minimal variability with late decelerations Category III. Category III needs absent variability, or a sinusoidal pattern.',
    'Putting on oxygen. ACOG 2025 recommends against it when the mother is not hypoxic, and it displaces the steps that work.',
    'Treating the tracing and never taking a blood pressure after the epidural top-up.',
    'Rubbing the scalp during a deceleration rather than between them, and reading the reflex dip as a response.',
    'Recording the maternal pulse as the fetal heart rate, especially in the second stage.',
    'Giving a rising presenting part and constant pain in a labor after cesarean another 20 minutes of resuscitation.',
  ],
  src: ['fe-nichd08', 'fe-aafp20', 'fe-cpg10', 'fe-cpg10sum', 'fe-bcmresus24', 'fe-iowatree', 'fe-shields18', 'fe-skupski02', 'fe-oxygen21', 'lb-landon04', 'lb-holmgren12'],
};

/* ───────────────────────── 3. sepsis ───────────────────────── */

const PB_SEPSIS: Playbook = {
  id: 'sepsis',
  scenario: 'sepsis',
  name: 'Maternal sepsis',
  short: 'Sepsis',
  hue: 150,
  icon: 'Thermometer',
  oneLiner:
    'Screen anyone from 20 weeks to 72 hours after birth, give antibiotics inside the hour, and then go and find the source.',
  sequence: [
    'Minute one: a full set of vital signs, and say out loud that this could be sepsis.',
    'Cultures, blood included, then antibiotics within the hour. Never hold the drug for the culture.',
    'Lactate, blood count, chemistry, liver tests and clotting; repeat a raised lactate every 2 hours.',
    'Balanced crystalloid 1 to 2 L, listening to the chest after each 500 mL.',
    'Work out the mean pressure after the fluid: (systolic + 2 x diastolic) divided by 3.',
    'Norepinephrine if the mean pressure stays under 65 mm Hg, by peripheral line if that is what there is.',
    'Examine everything: uterus, lochia, wound, breasts, flanks, lungs, calves, epidural site. Then scan.',
    'Treat the source: empty the uterus if tissue remains, drain an abscess, call surgery for a necrotizing infection.',
    'Catheter, clot prevention, intensive care; hydrocortisone if the vasopressor will not come off.',
    'Reassess at 48 to 72 hours. A fever that has not broken is a new problem, not the old one.',
  ],
  blocks: [
    {
      title: 'The words',
      body:
        '- **Sepsis**: infection plus organ injury. Not infection plus feeling unwell, and not a temperature on its own.\n- **Septic shock**: a vasopressor is needed to hold a mean arterial pressure of 65 mm Hg after adequate fluid, or lactate stays above 2 mmol/L.\n- **Mean arterial pressure (MAP)**: (systolic + 2 x diastolic) divided by 3.\n- **Endometritis (endomyometritis)**: infection of the decidua, usually reaching the muscle, polymicrobial and ascending from the vagina.\n- **Intraamniotic infection**: infection of the amniotic fluid, membranes, placenta or decidua before birth; suspected at 39.0 \u00b0C, or 38.0 to 38.9 \u00b0C with one risk factor.\n- **Septic pelvic thrombophlebitis**: infected clot in the ovarian or deep pelvic veins.\n- **Necrotizing fasciitis**: fast-spreading infection that kills fascia and fat, a surgical diagnosis.\n- **Source control**: the physical act of removing infected tissue, fluid or a device. No antibiotic substitutes for it.',
      src: ['pp-smfm67', 'pp-cmqcc25', 'pp-bcmendo', 'ip-iaibcm'],
    },
    {
      title: 'Mechanism: why pregnancy hides it',
      body:
        'Every warning sign of sepsis is also a normal finding around birth, which is why maternal sepsis is found late.\n- The pulse is already up, and cardiac output is 30 to 50% above baseline.\n- White cells reach 20,000 to 30,000/mcL in the first 24 hours after birth, so a high count means nothing on its own.\n- Labor itself raises lactate, so a lactate drawn in the second stage or within an hour of birth is uninterpretable.\n- Blood pressure runs low in pregnancy, so a systolic of 95 looks acceptable in someone who normally runs 120.\n\nAgainst that background a young, fit patient compensates until she does not, and then falls fast. The useful shift is to stop asking whether she looks septic and start asking whether any organ has been injured: urine output, mental state, platelets, creatinine, bilirubin, clotting, lactate. SMFM states it plainly — unexplained organ damage with a possible infection is sepsis even with no fever.',
      src: ['pp-smfm67', 'pp-cmqcc25'],
    },
    {
      title: 'Recognition: the CMQCC two-step screen',
      body:
        'Use it from 20 weeks to 72 hours after birth; after that, adult criteria.\n\n**Step 1 — any 2 of 4:**\n- temperature below 36.0 \u00b0C or 38.0 \u00b0C or above\n- pulse above 110\n- respiratory rate above 24\n- white cells above 15,000, below 4,000, or more than 10% bands\n\n**Step 2 — any 1 organ sign makes it sepsis:**\n- systolic under 85, MAP under 65, or a fall of more than 40 from baseline\n- oxygen saturation under 92%, or a new oxygen requirement\n- urine under 60 mL in 2 hours\n- confusion or agitation\n- creatinine 1.2 mg/dL or more\n- bilirubin above 2 mg/dL\n- platelets under 100,000\n- INR above 1.5 or aPTT above 60 seconds\n- lactate above 2 mmol/L\n\nA screen that fires does not mean she has sepsis. It means someone senior looks at her now.',
      src: ['pp-cmqcc25', 'pp-bcmsepsis26'],
    },
    {
      title: 'The numbers that decide',
      body:
        '- **Antibiotics**: within 1 hour. In 49,331 patients in mandated New York bundles, each hour of delay to completing the 3-hour bundle carried an odds ratio of 1.04 for in-hospital death. Giving the drug is not the slow step; deciding to give it is.\n- **Fluid**: 1 to 2 L of balanced crystalloid first, and up to 30 mL/kg of ideal body weight within 3 hours if the pressure or the lactate stay bad.\n- **Septic shock**: MAP under 65 mm Hg for 15 minutes after adequate fluid.\n- **Lactate**: above 2 mmol/L counts outside labor; above 4 in labor or within an hour of birth. Repeat a raised value every 2 hours.\n- **Glucose**: treat above 180 mg/dL with insulin.\n- **Endometritis today**: about 1% after vaginal birth, 3% after a scheduled cesarean, 5 to 10% after one in labor.\n- **Invasive group A streptococcus**: the attack rate is about 20 times higher after birth than outside pregnancy.',
      src: ['sim-seymour17', 'pp-smfm67', 'pp-cmqcc25', 'pp-bcmsepsis26', 'pp-bcmendo'],
    },
    {
      title: 'The first hour, with doses',
      body:
        '- **Uterine source (endomyometritis)**: ampicillin 2 g IV every 6 hours, gentamicin 5 mg/kg IV every 24 hours, plus metronidazole 500 mg or clindamycin 900 mg IV every 8 hours.\n- **Postpartum endometritis without shock**: clindamycin 900 mg IV every 8 hours plus gentamicin 5 mg/kg IV every 24 hours. Add ampicillin 2 g every 6 hours for enterococcus or clindamycin-resistant group B streptococcus. This pair failed less often than penicillins, relative risk 0.65 (95% CI 0.46 to 0.90), and once-daily gentamicin is at least as good as divided dosing.\n- **Group A streptococcus**: penicillin G plus clindamycin.\n- **Necrotizing soft tissue infection**: vancomycin plus piperacillin-tazobactam, and clindamycin to shut down toxin. Imaging must not delay the knife.\n\nStop 24 to 48 hours after she is afebrile and well. An oral tail after a cured intravenous course adds nothing.',
      src: ['pp-smfm67', 'pp-bcmendo', 'pp-cochrane15'],
      varies: true,
    },
    {
      title: 'Group A streptococcus: the one that kills fast',
      body:
        'It is the diagnosis to hold in mind when a postpartum patient deteriorates faster than endometritis should.\n- Onset in hours rather than days.\n- Severe pain out of proportion to a soft abdomen.\n- Vomiting or diarrhea, a fine rash, a high pulse with few local signs.\n- Fever may be absent, and the uterus may be only mildly tender.\n\nTreatment is penicillin G with clindamycin. The clindamycin is not for coverage; it suppresses toxin production. Source control may mean evacuating the uterus, debriding, or hysterectomy, and the decision belongs to the first hours, not the second day.\n\nTell the pediatric team: the newborn shares the exposure, so examine the baby and treat if unwell. Ask about sore throats among the people at home, because that is usually where it came from.',
      src: ['pp-gas13', 'pp-smfm67', 'pp-bcmsepsis26'],
    },
    {
      title: 'When the fever will not break',
      body:
        'By 48 to 72 hours of correct antibiotics the fever should be falling. If it is not, the differential changes.\n- Re-examine from scalp to calves, and check the doses actually given.\n- Add ampicillin for enterococcus if it is not already running.\n- Contrast CT of abdomen and pelvis.\n- **Abscess or infected hematoma**: drain it. No antibiotic cures a collection.\n- **Retained products**: empty the uterus.\n- **Septic pelvic thrombophlebitis**: spiking fever in a patient who otherwise looks well, often with an unremarkable scan. Continue antibiotics and add heparin.\n- **Resistant organism**: review the cultures you remembered to take before the first dose.\n\nThe commonest reason a fever persists is not resistance. It is a source nobody has removed.',
      src: ['pp-bcmendo', 'pp-smfm67'],
      varies: true,
    },
    {
      title: 'Preventing most of it',
      body:
        '- Cefazolin before the skin incision for every cesarean.\n- **Cesarean in labor or after membranes rupture**: add azithromycin 500 mg IV. In C/SOAP, 2,013 such women, the primary infection outcome fell from 12.0% to 6.1%, relative risk 0.51 (95% CI 0.38 to 0.68); endometritis 6.1% to 3.8% and wound infection 6.6% to 2.4%, with no difference in the newborn composite.\n- **Intraamniotic infection in labor**: ampicillin 2 g IV every 6 hours with gentamicin 5 mg/kg every 24 hours; cefazolin 2 g for mild penicillin allergy; clindamycin or vancomycin with gentamicin for severe allergy. After vaginal birth no further doses are needed; after cesarean give one more dose with clindamycin 900 mg or metronidazole 500 mg.\n- Treat intraamniotic infection as a labor-ward emergency rather than a discharge diagnosis: it is the commonest route to postpartum sepsis after a cesarean in labor.',
      src: ['pp-csoap16', 'ip-iaibcm', 'pp-bcmendo'],
    },
    {
      title: 'The baby in the room',
      body:
        'Antibiotics given in labor for intraamniotic infection are maternal treatment, and they also change what the newborn team does: tell them the diagnosis, the organism if known, the time of the first dose and the duration of ruptured membranes.\n\nWhen the mother has invasive group A streptococcus, the newborn shares the exposure and should be examined and treated if unwell. Neonatal early-onset disease is a different conversation from maternal colonisation.\n\nFor a postpartum mother who is septic, keep the baby fed. Mastitis is not a reason to stop breastfeeding, and neither are most antibiotics. If she is too ill to feed, start pumping within the first hours and keep the milk: day-7 volumes in mothers of very small babies were more than twice as high when pumping began within the hour rather than after six.',
      src: ['ip-iaibcm', 'pp-gas13', 'pp-bcmendo'],
    },
  ],
  numbers: [
    { label: 'Screen window', value: '20 weeks of pregnancy to 72 hours after birth', src: ['pp-cmqcc25'] },
    { label: 'Screen, step 1', value: 'Any 2 of: temp under 36.0 or 38.0 \u00b0C or more, pulse over 110, breathing over 24, white cells over 15,000 / under 4,000 / more than 10% bands', src: ['pp-cmqcc25'] },
    { label: 'Antibiotics', value: 'Within 1 hour; each hour of bundle delay carried an odds ratio of 1.04 for death', src: ['sim-seymour17', 'pp-smfm67'] },
    { label: 'Fluid', value: '1 to 2 L first, up to 30 mL/kg of ideal body weight within 3 hours', src: ['pp-cmqcc25', 'pp-bcmsepsis26'] },
    { label: 'Septic shock', value: 'MAP under 65 mm Hg for 15 minutes after adequate fluid', src: ['pp-bcmsepsis26'] },
    { label: 'Lactate', value: 'Over 2 mmol/L outside labor; over 4 in labor or within an hour of birth', src: ['pp-bcmsepsis26', 'pp-cmqcc25'] },
    { label: 'Endometritis', value: '1% after vaginal birth, 3% scheduled cesarean, 5 to 10% cesarean in labor', src: ['pp-bcmendo'] },
    { label: 'Azithromycin at cesarean in labor', value: 'Infection 12.0% to 6.1%, RR 0.51 (0.38 to 0.68)', src: ['pp-csoap16'] },
  ],
  traps: [
    'Putting a pulse of 120 on day 2 down to pain, anemia or anxiety, and writing "reassuring" next to it.',
    'Holding the antibiotic until the cultures are back, or until the scan is done.',
    'Drawing a lactate in the second stage or within an hour of birth, then being reassured or alarmed by the number.',
    'Sending an unresuscitated patient to CT, and losing 20 minutes to a scan the bedside already showed.',
    'Treating group A streptococcus with a beta-lactam alone, with nothing to shut down toxin production.',
    'Discharging on oral antibiotics after an intravenous cure: the trials show the oral tail adds nothing.',
  ],
  src: ['pp-cmqcc25', 'pp-smfm67', 'pp-bcmsepsis26', 'pp-bcmendo', 'pp-gas13', 'pp-cochrane15', 'pp-csoap16', 'ip-iaibcm', 'sim-seymour17'],
};

/* ───────────────────────── 4. ketoacidosis ───────────────────────── */

const PB_DKA: Playbook = {
  id: 'dka',
  scenario: 'dka',
  name: 'Ketoacidosis in pregnancy',
  short: 'Ketoacidosis',
  hue: 45,
  icon: 'FlaskConical',
  oneLiner:
    'Vomiting in type 1 diabetes is ketoacidosis until a gas says otherwise, and in pregnancy the glucose can look almost normal.',
  sequence: [
    'Minute one: venous gas, ketones, glucose and potassium, before any insulin goes in.',
    'Isotonic crystalloid 15 to 20 mL/kg in the first hour, then 5 to 15 mL/kg an hour.',
    'Replace potassium first if it is 3.3 mmol/L or less. The fluid runs meanwhile.',
    'Insulin as a fixed-rate infusion, 0.1 unit/kg an hour, once potassium is above 3.3.',
    'Hourly glucose. Add 5 or 10% dextrose at 200 mg/dL and keep the insulin running.',
    'Gas, ketones and potassium every 2 hours. Follow the anion gap, not the glucose.',
    'Find the trigger: pump or site failure, infection, vomiting, betamethasone, a missed dose.',
    'Continuous fetal monitoring above 24 weeks; expect the tracing to mend as she does.',
    'Do not deliver for the tracing alone. Ketoacidosis is rarely an indication for birth.',
    'Overlap subcutaneous insulin by 2 to 4 hours before the infusion stops; restart the pump only after the acidosis has gone.',
  ],
  blocks: [
    {
      title: 'The words',
      body:
        '- **Diabetic ketoacidosis**: ketosis with a high anion gap metabolic acidosis from absolute or relative insulin deficiency.\n- **Euglycemic ketoacidosis**: the same acidosis with a plasma glucose below 252 mg/dL (14 mmol/L). It is a presentation, not a milder disease.\n- **Anion gap**: sodium minus chloride minus bicarbonate. Above 12 mmol/L is open; it is the number that tracks ketone clearance.\n- **Fixed-rate infusion**: a weight-based insulin rate that is not reduced when the glucose falls — dextrose is added instead, so insulin can keep closing the gap.\n- **Resolution**: ketones under 0.6 mmol/L, anion gap 12 or less, venous pH above 7.3 and bicarbonate above 15 mmol/L. All four, not one.\n- **Starvation ketosis of pregnancy**: ketones with a normal or near-normal pH and no gap. It needs food and fluid, not an insulin infusion.',
      src: ['sim-dka22', 'md-dka'],
    },
    {
      title: 'Mechanism: why pregnancy gets there faster',
      body:
        'Three changes stack up.\n- **Insulin resistance**: placental lactogen, placental growth hormone, cortisol and progesterone raise insulin requirement by about 5% a week to 36 weeks, roughly doubling it. The same missed dose uncovers a bigger deficit.\n- **Accelerated starvation**: the fetus draws glucose and amino acids continuously, so a few hours without intake flips the mother into lipolysis and ketogenesis far sooner than it would outside pregnancy.\n- **A compensatory respiratory alkalosis already spent**: progesterone-driven hyperventilation has already lowered bicarbonate, so there is less buffer in reserve. The pH falls at a lower ketone load, and it falls at a lower glucose.\n\nThat is the whole explanation for euglycemic presentation: ketogenesis is driven by the insulin-to-glucagon ratio, not by the glucose, and in pregnancy the glucose has somewhere else to go. Waiting for 250 mg/dL waits for a number that may never come.',
      src: ['sim-dka22', 'md-dka', 'md-ada26'],
    },
    {
      title: 'Recognition',
      body:
        'The presentation is usually nausea and vomiting, abdominal pain, deep breathing and thirst — and the vomiting gets attributed to pregnancy. Vomiting that begins after 16 weeks is not hyperemesis.\n\nWhat to check in anyone with diabetes who vomits, feels unwell or has a tracing that has changed:\n- venous gas, serum or capillary ketones, glucose, potassium, creatinine\n- the insulin pump site, the cannula, the reservoir and the last bolus\n- a source of infection\n- steroids in the last 72 hours\n\nAbout 21% of episodes in a pregnancy cohort ran at a glucose below 250 mg/dL. The commonest triggers are infection, vomiting, insulin omission, pump failure and betamethasone, and more than one is often present. A normal-looking glucose with ketones and a low bicarbonate is the diagnosis, whatever the meter says.',
      src: ['md-dka', 'sim-dka22'],
    },
    {
      title: 'The numbers that diagnose it, and the numbers that end it',
      body:
        '**Diagnosis** (the criteria the pregnancy literature uses):\n- ketones above 3.0 mmol/L in serum, or urine ketones more than 2+ (above 1.5 mmol/L in a high-risk patient)\n- venous pH below 7.30, or bicarbonate below 15 mmol/L\n- anion gap above 12 mmol/L\n- glucose may be anything. Below 252 mg/dL it is called euglycemic.\n\n**Treatment targets, hour by hour:**\n- bicarbonate rising about 3.0 mmol/L an hour\n- glucose falling about 54 mg/dL (3.0 mmol/L) an hour\n- ketones falling about 0.5 mmol/L an hour\n- glucose held at 100 to 150 mg/dL once dextrose is running\n\n**Resolution**: ketones under 0.6 mmol/L, gap 12 or less, venous pH above 7.3, bicarbonate above 15 mmol/L.\n\n**Outcome**: maternal mortality is under 1%. Reported fetal loss ranges from 9 to 36%, and was 17.2% in the Mayo cohort — the reason this is an obstetric emergency and not an endocrine one.',
      src: ['sim-dka22', 'md-dka'],
    },
    {
      title: 'Fluid and insulin, exactly',
      body:
        '- **Fluid first**: isotonic crystalloid 15 to 20 mL/kg in the first hour, then 5 to 15 mL/kg an hour, aiming to replace about half the deficit in 24 hours. The deficit is litres, and fluid alone lowers glucose.\n- Once resuscitated, 0.45% saline at 250 to 500 mL an hour if the corrected sodium is normal or high.\n- **Insulin**: 0.1 unit/kg an hour as a fixed-rate infusion. ACOG allows an initial bolus of 0.1 to 0.2 unit/kg. If glucose has not fallen by 50 to 70 mg/dL in the first hour, double the rate.\n- **At 200 mg/dL**: add 5 or 10% dextrose and continue insulin, reducing to 0.05 to 0.10 unit/kg an hour. The insulin is not treating the glucose; it is switching off ketogenesis.\n- **Never stop the infusion because the glucose is normal.** Stopping it reopens the gap and the whole episode restarts.\n- **Transition**: subcutaneous insulin given 2 to 4 hours before the infusion is stopped, and only once the resolution criteria are met.',
      src: ['sim-dka22'],
      varies: true,
    },
    {
      title: 'Potassium and bicarbonate: the two drugs that cause harm',
      body:
        '**Potassium.** Total body potassium is depleted even when the serum value looks normal, because acidosis has pushed it out of cells. Insulin reverses that in minutes.\n- Potassium 3.3 mmol/L or less: hold the insulin and replace potassium first. The fluid runs while you wait.\n- Target 3.3 to 5.5 mmol/L, with potassium in the fluid for anything in that range.\n- Recheck every 2 hours. Hypokalemia on an insulin infusion is the arrhythmia risk in this illness.\n\n**Bicarbonate.** Not recommended unless the pH is below 7.0, and then under senior supervision. Giving it at a higher pH worsens intracellular acidosis, drops potassium further and shifts the oxygen dissociation curve the wrong way for a fetus that is already short. The acidosis is corrected by insulin and fluid, because they stop the ketone production that caused it.',
      src: ['sim-dka22'],
    },
    {
      title: 'The fetus: resuscitate the mother, not the tracing',
      body:
        'Maternal acidosis crosses to the fetus. Ketones and hydrogen ions pass the placenta, maternal 2,3-DPG rises and the oxygen dissociation curve shifts, and volume depletion cuts uterine perfusion. The tracing shows exactly what that would predict: minimal variability, a raised baseline, shallow late decelerations.\n\nIt recovers as the mother recovers, usually as the pH comes back above 7.25. Continuous monitoring is recommended above 24 weeks during the episode, with the expectation that it will mend rather than the expectation that it will force a decision.\n\nKetoacidosis is usually not an indication for delivery. A cesarean at 28 weeks performed on an acidotic, hypovolemic, hypokalemic mother for a tracing that was going to improve buys a premature baby and a sicker mother. If delivery is genuinely needed for another reason, correct her first. Betamethasone, if given, raises glucose for days and the insulin must rise with it.',
      src: ['sim-dka22', 'md-dka'],
    },
    {
      title: 'Preventing the next one',
      body:
        'Most episodes are preventable, and the prevention is unglamorous.\n- **Sick-day rules**, written down and rehearsed: never omit basal insulin, check ketones not just glucose when unwell or vomiting, test every 4 hours, and call early.\n- **Pump patients** need a backup pen and a written plan, because a failed site gives no basal insulin at all and ketones arrive within hours.\n- **Before steroids**: raise insulin prospectively and check ketones, rather than reacting to the glucose two days later.\n- **Vomiting in a woman with diabetes** is a reason to check a gas, not a reason to give ondansetron and discharge.\n- Pregnancy care itself is prevention: insulin is the preferred agent, requirements climb about 5% a week to 36 weeks, and low-dose aspirin 100 to 150 mg a day from 12 to 16 weeks is recommended in type 1 and type 2 diabetes. After the placenta delivers, insulin need falls to roughly a third below the prepregnancy dose.',
      src: ['md-ada26', 'md-dka', 'sim-dka22'],
    },
  ],
  numbers: [
    { label: 'Diagnosis', value: 'Venous pH under 7.30 or bicarbonate under 15 mmol/L, anion gap over 12, ketones over 3.0 mmol/L', src: ['sim-dka22'] },
    { label: 'Euglycemic', value: 'Glucose under 252 mg/dL (14 mmol/L); about 21% of episodes in pregnancy', src: ['sim-dka22', 'md-dka'] },
    { label: 'Fluid', value: '15 to 20 mL/kg in the first hour, then 5 to 15 mL/kg an hour', src: ['sim-dka22'] },
    { label: 'Insulin', value: '0.1 unit/kg an hour, fixed rate; double it if glucose does not fall 50 to 70 mg/dL in hour one', src: ['sim-dka22'] },
    { label: 'Dextrose', value: 'Added at a glucose of 200 mg/dL; then hold glucose at 100 to 150 mg/dL', src: ['sim-dka22'] },
    { label: 'Potassium', value: 'Hold insulin at 3.3 mmol/L or less; target 3.3 to 5.5', src: ['sim-dka22'] },
    { label: 'Bicarbonate', value: 'Only below a pH of 7.0, under senior supervision', src: ['sim-dka22'] },
    { label: 'Resolution', value: 'Ketones under 0.6 mmol/L, gap 12 or less, pH above 7.3, bicarbonate above 15', src: ['sim-dka22'] },
  ],
  traps: [
    'Waiting for a glucose of 250 mg/dL before believing the diagnosis. One episode in five runs below it.',
    'Starting insulin with a potassium of 3.1 mmol/L instead of replacing potassium first.',
    'Stopping the insulin when the glucose normalises, instead of adding dextrose and letting it close the gap.',
    'Giving bicarbonate at a pH above 7.0.',
    'Delivering a preterm fetus for a tracing that was going to recover with the mother.',
    'Giving betamethasone without raising the insulin, and reading the next day as new ketoacidosis.',
  ],
  src: ['sim-dka22', 'md-dka', 'md-ada26'],
};

/* ───────────────────────── 5. collapse ───────────────────────── */

const PB_COLLAPSE: Playbook = {
  id: 'collapse',
  scenario: 'collapse',
  name: 'Maternal collapse and cardiac arrest',
  short: 'Collapse',
  hue: 0,
  icon: 'HeartPulse',
  oneLiner:
    'Compress the chest, hold the uterus off the vena cava, and have the baby out by five minutes if there is no pulse.',
  sequence: [
    'Minute one: call the arrest team for a pregnant patient and start compressions, hands in the usual place, bed flat.',
    'Continuous left uterine displacement by hand while the fundus is at or above the navel. No body tilt.',
    'Early airway by the most experienced person present; difficult airways are common in pregnancy.',
    'A line above the diaphragm; the gravid uterus blocks what goes in below it.',
    'Stop the magnesium and give calcium.',
    'Detach the fetal monitors, attach the defibrillator, and shock a shockable rhythm at the usual energies.',
    'Name the causes out loud: anesthetic, bleeding, cardiac, drugs, embolism, fever, the usual reversible causes, hypertensive disease.',
    'No pulse by 4 minutes with the fundus at or above the navel: resuscitative hysterotomy where she lies, aiming for birth by 5 minutes.',
    'Amniotic fluid embolism suspected: activate massive transfusion now and replace fibrinogen.',
    'Local anesthetic toxicity: lipid emulsion 20%, 1.5 mL/kg over 2 to 3 minutes, then an infusion.',
  ],
  blocks: [
    {
      title: 'The words',
      body:
        '- **Resuscitative hysterotomy** (perimortem cesarean): opening the uterus during cardiac arrest, at the bedside, to restore maternal venous return. The baby is the second reason for it, not the first.\n- **Left uterine displacement (LUD)**: one or two hands pushing the uterus to the patient\u2019s left while she stays flat, so compressions keep their depth.\n- **Amniotic fluid embolism (AFE)**: sudden cardiorespiratory collapse in labor or within 30 minutes of placental delivery, followed by coagulopathy, with no fever. A clinical diagnosis; no test confirms it.\n- **Local anesthetic systemic toxicity (LAST)**: central nervous and cardiac toxicity from local anesthetic in the circulation — classically after an epidural top-up or a block.\n- **ROSC**: return of spontaneous circulation.\n- **Lipid emulsion**: 20% intravenous lipid, the specific treatment for LAST. It is a sink for the drug, not an inotrope.',
      src: ['sim-aha25', 'pl-clark16', 'sim-asra20'],
    },
    {
      title: 'What the 2025 algorithm changes',
      body:
        'Everything standard stays standard: hands in the usual place on the sternum, the usual rate and depth, the usual energies, the usual drugs and doses. Nothing is withheld because she is pregnant.\n\nFive things are added, and they are the whole difference:\n- **Continuous left uterine displacement** whenever the fundus is at or above the navel. Not a tilted bed — tilt costs compression depth, and a hand does not.\n- **Early airway**, managed by the most experienced person available, because pregnant airways are difficult and desaturation is fast.\n- **A line above the diaphragm**, because the uterus obstructs the inferior vena cava and drugs given below it may never arrive.\n- **Stop intravenous magnesium and give calcium**, if magnesium is running. Magnesium toxicity can be the arrest.\n- **Detach the fetal monitors**, so nothing is between the hands, the pads and the knife.\n\nAnd one more trigger: activate massive transfusion if amniotic fluid embolism is suspected.',
      src: ['sim-aha25'],
    },
    {
      title: 'Resuscitative hysterotomy: why, when and where',
      body:
        'A term uterus takes most of the venous return when the patient is supine. Emptying it is a resuscitation manoeuvre: preload returns, compressions start generating a pressure, and the diaphragm drops.\n\n- **When**: begin preparations as soon as there is an arrest with a fundus at or above the navel. Start the incision at about 4 minutes without ROSC, with the goal of delivery by 5 minutes.\n- **Where**: where she lies. Moving her stops compressions, and transfer time is the one thing that cannot be recovered.\n- **What you need**: a scalpel. Not an operating room, not anesthesia, not a prep.\n\nThe numbers behind the clock: in the UK CAPS study, cardiac arrest in pregnancy occurred in about 1 in 36,000 maternities and a quarter of cases followed obstetric anesthesia; collapse-to-birth was a median of 3 minutes in women who survived and 12 minutes in those who did not. Across 94 reported arrests before delivery, 54.3% of mothers survived to discharge, and delivery within 10 minutes of the arrest was associated with better maternal outcome.',
      src: ['sim-aha25', 'sim-caps17', 'sim-einav12'],
    },
    {
      title: 'Amniotic fluid embolism: recognizing it',
      body:
        'The research case definition requires all four:\n- sudden cardiorespiratory arrest, **or** hypotension with a systolic below 90 mm Hg together with respiratory compromise (dyspnea, cyanosis or saturation below 90%)\n- **overt disseminated intravascular coagulation**, documented after the first signs and before enough blood has been lost to explain it, scored on the ISTH system modified for pregnancy: platelets under 100,000 score 1 and under 50,000 score 2; a PT or INR rise of 25 to 50% scores 1 and above 50% scores 2; a low fibrinogen scores 1; a total of 3 or more is overt DIC\n- onset during labor or within **30 minutes** of placental delivery\n- **no fever of 38.0 \u00b0C or above** during labor\n\nThose criteria are for research consistency. At the bedside the pattern is enough: she gasps, desaturates, loses output, and then oozes from every puncture site. There is no confirmatory test — fetal squames are found in healthy mothers too — so treat on suspicion.',
      src: ['pl-clark16', 'pl-smfm9'],
    },
    {
      title: 'Amniotic fluid embolism: treating it',
      body:
        'The first phase is right ventricular failure from acute pulmonary vasoconstriction; the left ventricle fails later. Three consequences follow.\n- **Spare the fluid.** The right ventricle is already overloaded; more crystalloid distends it further and worsens output. Support the pressure with norepinephrine, and the right ventricle with an inotrope such as dobutamine or milrinone.\n- **Start blood products early.** The coagulopathy is consumptive and fast, and fibrinogen is the component that runs out. Activate massive transfusion as part of the resuscitation, not after the bleeding is measured, and give cryoprecipitate or fibrinogen concentrate — plasma alone will not lift fibrinogen.\n- **Deliver.** With arrest at a viable gestation, resuscitative hysterotomy is both the fetal and the maternal treatment.\n\nAim for a saturation of 94 to 98% and a mean pressure of 65 mm Hg. Atropine, ondansetron and ketorolac rest on case reports alone and are not a substitute for any of the above.',
      src: ['pl-smfm9', 'pl-clark16', 'sim-aha25'],
      varies: true,
    },
    {
      title: 'Local anesthetic toxicity: recognizing it',
      body:
        'The clue is the timing: minutes after a top-up, a block, or an unintended intravascular injection.\n\nThe classical sequence runs through the central nervous system first — a metallic taste, circumoral tingling, tinnitus, agitation or confusion — then a seizure, then cardiac toxicity: bradycardia, conduction block, ventricular arrhythmia, asystole. But the sequence is unreliable. Cardiovascular collapse can be the presenting event, with no warning symptoms at all, and onset can be delayed well beyond the injection.\n\nPregnancy matters here. The epidural space is more vascular and the veins are engorged, local anesthetic requirements are lower, and progesterone appears to increase susceptibility to the cardiac effects. So any collapse within minutes of a regional block in a labor room is local anesthetic toxicity until shown otherwise — and the collapse in that setting is commonly anesthetic in origin: in the CAPS study about a quarter of maternal arrests followed obstetric anesthesia.',
      src: ['sim-asra20', 'sim-caps17'],
    },
    {
      title: 'Local anesthetic toxicity: the ASRA doses',
      body:
        '- **Lipid emulsion 20%**: bolus 1.5 mL/kg of lean body mass over 2 to 3 minutes, which is about 100 mL in a patient over 70 kg. Then an infusion at about 0.25 mL/kg a minute, doubled if the pressure stays low.\n- **Repeat the bolus** once or twice for persistent cardiovascular collapse.\n- **Maximum** about 12 mL/kg, roughly 10 to 12 mL/kg over the first 30 minutes.\n- **Continue the infusion at least 10 minutes after circulatory stability**, because the drug redistributes and the collapse can recur.\n- **Epinephrine**: small boluses only, 1 mcg/kg or less. A full 1 mg arrest dose impairs the response to lipid and makes the heart harder to restart.\n- **Avoid**: lidocaine and other local anesthetics, vasopressin, calcium channel blockers and beta blockers. Avoid propofol in a patient who is cardiovascularly unstable — it is not a lipid sink.\n- **Arrhythmia**: amiodarone is the antiarrhythmic here.\n- Keep compressions going for a long time. Hearts in local anesthetic toxicity recover after resuscitations that would be abandoned in other causes.',
      src: ['sim-asra20'],
    },
    {
      title: 'When the first thing fails',
      body:
        '- **No ROSC and no hysterotomy yet, fundus at or above the navel**: that is the missing intervention. Do it where she lies.\n- **Hysterotomy done, still no output, oozing**: this is amniotic fluid embolism until proved otherwise. Massive transfusion, fibrinogen, inotrope for the right heart, and keep going.\n- **Magnesium was running**: stop it and give calcium if that has not already happened.\n- **Suspected local anesthetic toxicity, no response to the first lipid bolus**: repeat it, once or twice, and double the infusion. Review what epinephrine dose was given.\n- **Persistent arrest with a known cause and a centre that can do it**: extracorporeal support. Make that call early rather than at 40 minutes.\n- **ROSC achieved**: she is not finished. Targeted temperature management, uterine tone and bleeding, coagulation, and an echocardiogram. If she arrested before delivery and was not delivered, that decision comes back immediately.',
      src: ['sim-aha25', 'pl-smfm9', 'sim-asra20'],
    },
    {
      title: 'The newborn',
      body:
        'Call the newborn team with the arrest team, not after the hysterotomy. A baby born during maternal arrest has had no placental gas exchange beyond whatever the compressions generated, and arrives apneic and acidotic: expect full resuscitation to the neonatal algorithm, with a warmer, airway equipment and someone whose only job is the baby.\n\nSend a paired cord gas; it dates the insult and it is part of the record of a case that will be reviewed.\n\nInfants born within the first five minutes do best, and that is the practical reason the clock exists — but the decision to open the uterus is taken for the mother and does not wait on an estimate of fetal viability. Cooling criteria apply from 35 weeks if the baby meets them, and the decision belongs to the newborn team within the first six hours.',
      src: ['sim-aha25', 'sim-einav12'],
    },
  ],
  numbers: [
    { label: 'Birth target in arrest', value: 'Delivery by 5 minutes if there is no ROSC', src: ['sim-aha25'] },
    { label: 'When to pick up the scalpel', value: 'About 4 minutes without ROSC, fundus at or above the navel, where she lies', src: ['sim-aha25', 'sim-einav12'] },
    { label: 'Collapse-to-birth in CAPS', value: 'Median 3 minutes in survivors against 12 minutes in those who died', src: ['sim-caps17'] },
    { label: 'Maternal survival', value: '54.3% to discharge across 94 arrests before delivery', src: ['sim-einav12'] },
    { label: 'Lipid emulsion 20%', value: '1.5 mL/kg over 2 to 3 minutes (about 100 mL over 70 kg), then about 0.25 mL/kg/min; maximum about 12 mL/kg', src: ['sim-asra20'] },
    { label: 'Epinephrine in local anesthetic toxicity', value: '1 mcg/kg or less, never a full 1 mg arrest dose', src: ['sim-asra20'] },
    { label: 'Lipid infusion duration', value: 'At least 10 minutes after circulatory stability', src: ['sim-asra20'] },
    { label: 'Amniotic fluid embolism, timing criterion', value: 'Onset in labor or within 30 minutes of placental delivery, with no fever of 38.0 \u00b0C or more', src: ['pl-clark16'] },
  ],
  traps: [
    'Tilting the whole bed instead of pushing the uterus by hand. Tilt costs compression depth; a hand does not.',
    'Waiting for a fetal heart rate to help you decide. The monitors come off.',
    'Leaving the magnesium infusion running through the arrest.',
    'Moving her to an operating room for the hysterotomy, and losing the minutes the clock is made of.',
    'A full 1 mg arrest dose of epinephrine, or lidocaine for the arrhythmia, in local anesthetic toxicity.',
    'Filling an amniotic fluid embolism with crystalloid when the right ventricle is already overloaded.',
  ],
  src: ['sim-aha25', 'sim-caps17', 'sim-einav12', 'sim-asra20', 'pl-smfm9', 'pl-clark16'],
};

export const PB_CRITICAL: Playbook[] = [PB_ECLAMPSIA, PB_TRACING, PB_SEPSIS, PB_DKA, PB_COLLAPSE];

/* ───────────────────────── questions ───────────────────────── */

const Q_ECLAMPSIA: Question[] = [
  {
    id: 'eclampsia-1',
    topic: 'eclampsia',
    stem: 'A 24-year-old at 34+2 is admitted with a headache and a pressure of 158/104. At 02:10 she has a tonic-clonic seizure. No magnesium has been started. What do you do in the first minute?',
    choices: [
      'Give a benzodiazepine straight away to bring the seizure to an end',
      'Turn her on her side, open the airway, put nothing in her mouth',
      'Call the operating room for an immediate cesarean',
      'Give labetalol 20 mg IV',
      'Get a CT of the head',
    ],
    answer: 1,
    why: 'Most eclamptic seizures stop on their own in 60 to 90 seconds, so the first minute belongs to position and airway. A benzodiazepine is the wrong anticonvulsant here: magnesium left 13.2% with a recurrent seizure against 27.9% on diazepam. Labetalol treats the pressure, which matters within 30 to 60 minutes rather than within the minute, and a cesarean started during the fit is a cesarean for the wrong reason. Imaging is for the atypical seizure, not this one.',
    src: ['ht-pb222', 'ht-eclampsia95'],
  },
  {
    id: 'eclampsia-2',
    topic: 'eclampsia',
    stem: 'The same patient is loaded with magnesium 6 g and started on 2 g an hour. Her creatinine comes back at 1.4 mg/dL and she has passed 25 mL of urine an hour for the last 5 hours. What should change?',
    choices: [
      'Halve the loading dose and repeat it',
      'Stop magnesium and change to phenytoin',
      'Nothing: the loading dose and the infusion are both correct whatever the creatinine',
      'Reduce the infusion to 1 g an hour and check a level every 4 hours',
      'Add furosemide to increase clearance',
    ],
    answer: 3,
    why: 'With a creatinine of 1.0 to 1.5 mg/dL or urine under 30 mL/h for more than 4 hours, the maintenance rate drops to 1 g an hour with 4-hourly levels. The load is unchanged because it fills a volume of distribution, so halving or repeating it is wrong in both directions. Phenytoin is inferior to magnesium in eclampsia, 17.1% against 5.7% recurrent seizures, and furosemide is for pulmonary edema, not for magnesium clearance.',
    src: ['ht-pb222', 'ht-mglabel', 'ht-eclampsia95'],
  },
  {
    id: 'eclampsia-3',
    topic: 'eclampsia',
    stem: 'Two hours later her reflexes cannot be elicited and she is breathing 9 times a minute. Magnesium has been running at 2 g an hour. What is the immediate treatment?',
    choices: [
      'Stop the magnesium, give IV calcium and support ventilation',
      'Give a further 2 g of magnesium over 5 minutes, because she may be about to fit again',
      'Give naloxone',
      'Intubate and continue magnesium at the same rate',
    ],
    answer: 0,
    why: 'Loss of deep tendon reflexes from about 9 mg/dL and respiratory depression at 12 mg/dL is the magnesium toxicity sequence, and the next step on that ladder is cardiac arrest at 30 mg/dL. Reflexes are the monitor precisely because they fail first. Stop the infusion, give calcium as the antidote, and support breathing; naloxone treats opioids, and more magnesium or an unchanged rate takes her further up the ladder.',
    src: ['ht-mglabel', 'ht-pb222'],
  },
  {
    id: 'eclampsia-4',
    topic: 'eclampsia',
    stem: 'A 31-year-old at 33 weeks has a pressure of 148/92 on two readings 6 hours apart, no proteinuria, platelets 86 x10\u2079/L, AST 96 IU/L with a laboratory upper limit of 40 IU/L, and creatinine 0.8 mg/dL. Which statement is correct?',
    choices: [
      'She has gestational hypertension, because there is no proteinuria',
      'She needs a 24-hour urine collection before any diagnosis can be made',
      'She has preeclampsia with severe features and should receive magnesium',
      'Her transaminases are not high enough, because the threshold is 70 U/L',
    ],
    answer: 2,
    why: 'Preeclampsia can be diagnosed without proteinuria when new hypertension is accompanied by a severe feature, and she has two: platelets under 100 x10\u2079/L and transaminases more than twice the laboratory upper limit. The transaminase criterion is relative to that laboratory, not a fixed 70 U/L, which is a Tennessee HELLP cut-off rather than a severe-feature threshold. Waiting for a 24-hour collection delays magnesium and a delivery decision that the bloods have already made.',
    src: ['ht-pb222', 'ht-hellp09'],
  },
  {
    id: 'eclampsia-5',
    topic: 'eclampsia',
    stem: 'A multipara presents at 28 weeks with platelets of 22 x10\u2079/L, creatinine 3.1 mg/dL, AST 44 IU/L, LDH 1,400 IU/L and a blood pressure of 132/84. What is the most important next step?',
    choices: [
      'Deliver by cesarean without delay, because this is HELLP with severe kidney injury',
      'Give dexamethasone to raise the platelet count',
      'Transfuse platelets and observe',
      'Start magnesium and induce labor',
      'Investigate for a thrombotic microangiopathy and arrange plasma exchange',
    ],
    answer: 4,
    why: 'Profound thrombocytopenia with severe kidney injury, a near-normal liver and no hypertension does not fit HELLP, where platelets rarely fall this far, the liver is involved and hypertension is usual. Acquired thrombotic thrombocytopenic purpura has platelets below 30 in most cases and is treated with plasma exchange started before the ADAMTS13 result returns; delivery does not treat it. Steroids raise the platelet count in HELLP without changing outcome, and transfusing platelets in a microangiopathy is not the answer.',
    src: ['ht-hellp09', 'ht-pb222'],
  },
  {
    id: 'eclampsia-6',
    topic: 'eclampsia',
    stem: 'A woman is stabilised after an eclamptic seizure at 35 weeks. Her pressure is 142/88 on magnesium, the tracing is Category I, and platelets are 92 x10\u2079/L and stable. How should she be delivered?',
    choices: [
      'Immediate cesarean, because eclampsia is an indication for cesarean',
      'Induction of labor, with neuraxial anesthesia available and magnesium continued through birth',
      'Expectant management to 37 weeks with steroids',
      'Cesarean under general anesthesia, because a platelet count of 92 x10\u2079/L rules out neuraxial anesthesia',
    ],
    answer: 1,
    why: 'Neither eclampsia nor severe features alone is an indication for cesarean, and vaginal birth is preferred once she is stable; at 35 weeks delivery is indicated, so expectant management to 37 weeks is not an option. A stable count of 70 x10\u2079/L or more with no other coagulopathy is considered acceptable for neuraxial anesthesia, so 92 does not force general anesthesia. Magnesium continues through delivery, including a cesarean, and for 24 hours afterwards.',
    src: ['ht-pb222'],
  },
];

const Q_TRACING: Question[] = [
  {
    id: 'tracing-1',
    topic: 'tracing',
    stem: 'A G2 at 40+1 is 8 cm on oxytocin with an epidural. The baseline is 150, variability is minimal, and decelerations with a gradual onset reach their lowest point after each contraction peak. How is this classified?',
    choices: [
      'Category I',
      'Category III, because of recurrent late decelerations',
      'Category II',
      'Category III, because variability is reduced',
    ],
    answer: 2,
    why: 'Category III requires absent variability with recurrent late decelerations, recurrent variables or bradycardia, or a sinusoidal pattern. Minimal variability is visible fluctuation up to 5 bpm, which is not absent, so this is Category II — the group that contains most of labor and that demands a cause, a treatment and a reassessment rather than a label. Category I requires moderate variability and no late or variable decelerations.',
    src: ['fe-nichd08', 'fe-aafp20'],
  },
  {
    id: 'tracing-2',
    topic: 'tracing',
    stem: 'The same tracing persists. Contractions are occurring 7 times in 10 minutes. Which single action should come first?',
    choices: [
      'Stop the oxytocin and turn her on her side',
      'Give terbutaline 0.25 mg subcutaneously',
      'Apply 10 L of oxygen by non-rebreather mask',
      'Prepare for immediate cesarean delivery',
      'Perform a fetal scalp blood sample',
    ],
    answer: 0,
    why: 'More than five contractions in 10 minutes averaged over 30 is tachysystole, and the drug causing it is running. Stopping it and repositioning costs nothing and is the first rung of in utero resuscitation. Terbutaline is reserved for tachysystole that persists after the oxytocin is paused. ACOG 2025 recommends against oxygen when the mother is not hypoxic; a meta-analysis of 16 trials found a cord pH difference of 0.00. Cesarean before the reversible cause has been removed is premature.',
    src: ['fe-bcmresus24', 'fe-aafp20', 'fe-cpg10', 'fe-oxygen21'],
  },
  {
    id: 'tracing-3',
    topic: 'tracing',
    stem: 'A G2 P1 with one previous low transverse cesarean is in labor at 8 cm. Forty minutes into a Category II tracing she says the pain is now constant through her epidural, the contractions have become irregular, the presenting part is at -2 having been at 0, and the heart rate falls into the 70s and stays there. What is the diagnosis and action?',
    choices: [
      'Cord prolapse: elevate the presenting part and fill the bladder',
      'Tachysystole: give terbutaline and reassess in 20 minutes',
      'Hypotension from the epidural: give fluid and ephedrine',
      'Uterine rupture: cesarean delivery now',
      'Normal second-stage physiology: encourage pushing',
    ],
    answer: 3,
    why: 'Constant pain through a working epidural, loss of the contraction pattern, a presenting part that has risen and a prolonged deceleration that will not recover is uterine rupture, which complicates about 0.7% of trials of labor after one low transverse cesarean and announces itself through the fetal heart. The time to delivery is what decides the outcome: in one series every baby born within 18 minutes had a cord pH of 7.0 or more. The other options all cost the minutes that matter, and a vaginal examination finds no cord.',
    src: ['lb-landon04', 'lb-holmgren12', 'fe-aafp20'],
  },
  {
    id: 'tracing-4',
    topic: 'tracing',
    stem: 'Ten minutes after an epidural top-up the tracing shows recurrent late decelerations with minimal variability. Maternal pulse is 104 and blood pressure 84/48. What is the best immediate management?',
    choices: [
      'Amnioinfusion, 500 mL over 30 minutes',
      'Left lateral position, a crystalloid bolus and ephedrine 5 mg IV',
      'Terbutaline 0.25 mg subcutaneously',
      'Fetal scalp stimulation to assess reserve',
      'Immediate cesarean delivery',
    ],
    answer: 1,
    why: 'The placenta was never the problem: the pressure fell after the top-up, and uteroplacental perfusion falls with it. Position, fluid and a vasopressor correct the cause, and the tracing follows. Amnioinfusion treats cord compression causing variable decelerations, and terbutaline treats tachysystole, neither of which is present. Scalp stimulation is a useful test when variability is minimal, but it does not treat hypotension, and a cesarean for a correctable maternal pressure is avoidable.',
    src: ['fe-bcmresus24', 'fe-aafp20'],
  },
  {
    id: 'tracing-5',
    topic: 'tracing',
    stem: 'A first-time mother at 39 weeks has recurrent variable decelerations after spontaneous rupture of membranes at 6 cm. A vaginal examination finds no cord. Which intervention has randomised evidence of reducing both persistent decelerations and cesarean delivery?',
    choices: [
      'Maternal oxygen by face mask',
      'Terbutaline',
      'Continuous electronic monitoring rather than intermittent auscultation',
      'Computerised tracing interpretation with alerts',
      'Amnioinfusion',
    ],
    answer: 4,
    why: 'Amnioinfusion cushions the cord and reduced persistent decelerations (RR 0.53, 95% CI 0.38 to 0.74) and cesarean delivery (RR 0.62, 0.46 to 0.83). Oxygen changed cord pH by 0.00 across 16 trials and is now recommended against when the mother is not hypoxic. Terbutaline is for tachysystole. Continuous monitoring reduces neonatal seizures but increases cesarean delivery, and computerised alerts changed nothing in INFANT, where poor outcomes were 0.7% in both arms.',
    src: ['fe-aafp20', 'fe-bcmresus24', 'fe-oxygen21', 'fe-cpg10sum'],
  },
  {
    id: 'tracing-6',
    topic: 'tracing',
    stem: 'A tracing at 38 weeks shows a baseline of 145 with moderate variability and late decelerations after more than half the contractions for the past 30 minutes despite full in utero resuscitation. She is 4 cm dilated with no change in 3 hours. Using the validated Category II decision chart, what is the next step?',
    choices: [
      'Continue resuscitation and reassess every 15 minutes',
      'Proceed to cesarean delivery',
      'Attempt an assisted vaginal birth',
      'Give another hour, since variability is moderate',
      'Start amnioinfusion and reassess in 30 minutes',
    ],
    answer: 1,
    why: 'In the Shields chart, significant decelerations with more than 50% of contractions for 30 minutes despite resuscitation, with moderate variability, lead to cesarean delivery below 6 cm; only from 6 cm with normal progress is it reasonable to continue with 15-minute reassessment. She is 4 cm and has not progressed in 3 hours. An instrument is impossible before full dilation. Across six hospitals this chart lowered primary cesarean from 19.8% to 18.3% while cutting low 5-minute Apgar scores by about a quarter, so it is not a licence to operate early either.',
    src: ['fe-iowatree', 'fe-shields18'],
  },
];

const Q_SEPSIS: Question[] = [
  {
    id: 'sepsis-1',
    topic: 'sepsis',
    stem: 'Thirty-six hours after a cesarean in labor with 20 hours of ruptured membranes, a woman has a temperature of 38.6 \u00b0C, pulse 122, respiratory rate 26, white cells 18,000/mcL, creatinine 1.5 mg/dL and lactate 3.6 mmol/L. Which statement about her classification is correct?',
    choices: [
      'She meets the CMQCC screen and has organ injury, so this is sepsis',
      'She meets the screen but needs a positive culture before sepsis can be diagnosed',
      'The white cell count is unreliable after birth, so the screen does not apply',
      'Lactate cannot be used after a cesarean',
    ],
    answer: 0,
    why: 'The CMQCC screen applies from 20 weeks to 72 hours after birth and fires on any two of temperature, pulse over 110, breathing over 24 and an abnormal white cell count; she has all four. A single organ sign then makes it sepsis, and she has two, a creatinine of 1.2 mg/dL or more and a lactate above 2 mmol/L. Sepsis is a clinical definition and never waits for a culture. Lactate is unreliable only in labor or within an hour of birth, which is 36 hours ago.',
    src: ['pp-cmqcc25', 'pp-smfm67'],
  },
  {
    id: 'sepsis-2',
    topic: 'sepsis',
    stem: 'The same patient is hypotensive at 92/54. Blood cultures have been sent. Which sequence is correct for the first hour?',
    choices: [
      'CT of the abdomen and pelvis first, then antibiotics once a source has been identified',
      'Await the culture result before choosing an antibiotic',
      'Antibiotics now, balanced crystalloid 1 to 2 L, and a lactate repeated in 2 hours',
      'Norepinephrine first, then fluid, then antibiotics',
      'Paracetamol and observation for 4 hours',
    ],
    answer: 2,
    why: 'Antibiotics go in within the hour. In 49,331 patients each hour of delay to completing the 3-hour bundle carried an odds ratio of 1.04 for in-hospital death, and cultures are taken before the drug only if that causes no delay. Fluid resuscitation runs alongside, 1 to 2 L and up to 30 mL/kg of ideal weight within 3 hours. CT before resuscitation wastes the hour, and a vasopressor is for a mean pressure that stays under 65 after adequate fluid, not before it.',
    src: ['sim-seymour17', 'pp-smfm67', 'pp-cmqcc25'],
  },
  {
    id: 'sepsis-3',
    topic: 'sepsis',
    stem: 'A woman is 18 hours after a vaginal birth. She has severe abdominal pain, a soft abdomen with minimal uterine tenderness, two episodes of vomiting, a fine truncal rash, pulse 130 and systolic 88. Which treatment addition is most important?',
    choices: [
      'Vancomycin for methicillin-resistant Staphylococcus aureus',
      'Clindamycin alongside penicillin G',
      'Acyclovir for disseminated herpes',
      'Metronidazole for anaerobic coverage',
      'Oseltamivir for influenza',
    ],
    answer: 1,
    why: 'Pain out of proportion to a soft abdomen, vomiting, a rash and few local signs within hours of birth is invasive group A streptococcus, whose attack rate is about 20 times higher after birth. Penicillin G is the active drug, but clindamycin is added because it suppresses toxin production, which is what drives the shock. Vancomycin and metronidazole broaden cover without addressing the toxin, and the picture is not viral.',
    src: ['pp-gas13', 'pp-smfm67'],
  },
  {
    id: 'sepsis-4',
    topic: 'sepsis',
    stem: 'A patient with postpartum endometritis has received clindamycin and gentamicin for 72 hours. She is still spiking to 38.8 \u00b0C but otherwise looks well, and a contrast CT shows no abscess and no retained tissue. What is the most likely diagnosis?',
    choices: [
      'Antibiotic failure requiring a carbapenem',
      'Retained products missed by CT',
      'Drug fever from clindamycin',
      'Septic pelvic thrombophlebitis',
      'Undiagnosed influenza',
    ],
    answer: 3,
    why: 'A persistent spiking fever in a patient who looks well, with correct antibiotics and an unremarkable scan, is the classic description of septic pelvic thrombophlebitis; antibiotics are continued and heparin is added. Fever beyond 48 to 72 hours of appropriate treatment should first prompt a search for an abscess, infected hematoma or retained tissue, which the CT has addressed here. Escalating to a carbapenem without a resistant organism treats the prescriber, not the patient.',
    src: ['pp-bcmendo', 'pp-smfm67'],
  },
  {
    id: 'sepsis-5',
    topic: 'sepsis',
    stem: 'Which intervention, added to cefazolin before an unscheduled cesarean in a woman in labor or with ruptured membranes, reduced postoperative infection in a randomised trial of 2,013 women?',
    choices: [
      'Vaginal cleansing with povidone-iodine',
      'Negative pressure wound therapy',
      'Extending cefazolin for 24 hours after surgery',
      'Azithromycin 500 mg IV',
      'Subcutaneous tissue closure with drains',
    ],
    answer: 3,
    why: 'C/SOAP randomised 2,013 women having an unscheduled cesarean in labor or after membranes ruptured to adjunctive azithromycin 500 mg IV; the primary infection outcome fell from 12.0% to 6.1%, relative risk 0.51 (95% CI 0.38 to 0.68), with endometritis 6.1% to 3.8% and wound infection 6.6% to 2.4%, and no difference in the newborn composite. Extending prophylaxis beyond the single preoperative dose has no benefit, and the other measures were not what this trial tested.',
    src: ['pp-csoap16'],
  },
  {
    id: 'sepsis-6',
    topic: 'sepsis',
    stem: 'A woman at 39 weeks in labor has a temperature of 38.4 \u00b0C with maternal tachycardia and purulent cervical drainage. She is treated for intraamniotic infection and has a vaginal birth 3 hours later. What should happen to her antibiotics afterwards?',
    choices: [
      'Continue intravenous antibiotics for 48 hours after delivery',
      'No further doses are needed after a vaginal birth',
      'Switch to a 7-day oral course',
      'Give one additional dose plus clindamycin',
    ],
    answer: 1,
    why: 'After a vaginal birth with treated intraamniotic infection, no further doses are needed once the baby and placenta are out; the uterus has emptied itself of the source. One additional dose, with clindamycin 900 mg or metronidazole 500 mg, is the rule after a cesarean, which is the distinction being tested. A fixed 48-hour course or an oral tail adds nothing: oral antibiotics after an intravenous cure have no demonstrated benefit.',
    src: ['ip-iaibcm', 'pp-bcmendo', 'pp-cochrane15'],
  },
];

const Q_DKA: Question[] = [
  {
    id: 'dka-1',
    topic: 'dka',
    stem: 'A 26-year-old with type 1 diabetes on a pump is 28+3 and has vomited since last night. Her meter reads 196 mg/dL. Venous pH 7.14, bicarbonate 11 mmol/L, anion gap 22, serum ketones 4.8 mmol/L, potassium 3.1 mmol/L. What is the first order?',
    choices: [
      'Start an insulin infusion at 0.1 unit/kg an hour before anything else',
      'Sodium bicarbonate 50 mmol IV',
      'Ondansetron and oral rehydration',
      'Isotonic crystalloid with potassium replacement, holding the insulin',
      'Betamethasone and cesarean delivery',
    ],
    answer: 3,
    why: 'This is ketoacidosis despite a glucose that would look unremarkable outside pregnancy; about one episode in five runs below 250 mg/dL. Insulin drives potassium into cells, so it is held until the potassium is above 3.3 mmol/L while fluid and potassium run. Bicarbonate is reserved for a pH below 7.0 and worsens intracellular acidosis above it. Antiemetics and discharge miss the diagnosis, and delivering a 28-week fetus treats the tracing rather than the mother.',
    src: ['sim-dka22', 'md-dka'],
  },
  {
    id: 'dka-2',
    topic: 'dka',
    stem: 'After 3 hours of treatment her glucose is 192 mg/dL, anion gap 18 and pH 7.21. The insulin infusion is running at 0.1 unit/kg an hour. What should be done now?',
    choices: [
      'Stop the insulin infusion, since glucose is now below 200 mg/dL',
      'Add 5 or 10% dextrose and continue the insulin',
      'Halve the fluid rate and recheck in 4 hours',
      'Give a bolus of 10 units of subcutaneous rapid insulin',
    ],
    answer: 1,
    why: 'At a glucose of 200 mg/dL, dextrose is added so that the insulin can keep running and keep closing the gap, with the rate reduced to 0.05 to 0.10 unit/kg an hour and glucose held at 100 to 150 mg/dL. Insulin here is treating ketogenesis, not hyperglycemia, so stopping it reopens the gap and restarts the episode. Slowing the fluid leaves a deficit measured in litres unreplaced, and subcutaneous boluses have unpredictable absorption in a dehydrated patient.',
    src: ['sim-dka22'],
  },
  {
    id: 'dka-3',
    topic: 'dka',
    stem: 'The fetal tracing at 28 weeks shows a baseline of 165, minimal variability and shallow late decelerations while her pH is 7.14. What is the correct management of the tracing?',
    choices: [
      'Cesarean delivery once two units of blood are available',
      'Magnesium sulfate for fetal neuroprotection, then delivery',
      'Stop monitoring, since nothing will be done before 32 weeks',
      'Maternal oxygen by non-rebreather mask',
      'Continue monitoring and correct the maternal acidosis',
    ],
    answer: 4,
    why: 'The tracing is a readout of maternal acidosis, hypovolemia and a shifted oxygen dissociation curve, and it recovers as the mother is corrected, usually once the pH is back above about 7.25. Ketoacidosis is rarely an indication for delivery, and a cesarean on an acidotic, hypokalemic, volume-depleted mother makes two patients worse. Continuous monitoring is recommended above 24 weeks during the episode, so stopping it is wrong, and routine oxygen has no effect on cord pH.',
    src: ['sim-dka22', 'md-dka', 'fe-cpg10'],
  },
  {
    id: 'dka-4',
    topic: 'dka',
    stem: 'Which combination defines resolution of ketoacidosis in pregnancy?',
    choices: [
      'Ketones under 0.6 mmol/L, gap 12 or less, pH above 7.3, bicarbonate above 15 mmol/L',
      'Glucose under 180 mg/dL on two readings',
      'A normal potassium with a settled fetal tracing and a glucose that has stayed below 180 mg/dL',
      'Absent urine ketones alone',
      'A pH above 7.2 with the patient able to eat',
    ],
    answer: 0,
    why: 'All four biochemical criteria must be met before the infusion is stopped: ketones under 0.6 mmol/L, anion gap 12 or less, venous pH above 7.3 and bicarbonate above 15 mmol/L. Glucose is not one of them, because dextrose keeps it normal while the gap is still open. Urine ketones lag by hours and measure acetoacetate rather than beta-hydroxybutyrate. Subcutaneous insulin is then overlapped for 2 to 4 hours before the infusion is stopped.',
    src: ['sim-dka22'],
  },
  {
    id: 'dka-5',
    topic: 'dka',
    stem: 'A woman with type 1 diabetes at 30 weeks is given betamethasone for a short cervix. Which statement about the risk that follows is correct?',
    choices: [
      'Steroids are safe in diabetes because the effect lasts under 6 hours',
      'The glucose rise peaks before the first dose is metabolised, so no change is needed',
      'Steroids raise glucose for days and insulin must be increased prospectively',
      'Steroids should be withheld from any patient with type 1 diabetes',
    ],
    answer: 2,
    why: 'Betamethasone raises glucose for several days and is a recognised trigger of ketoacidosis in pregnancy, so insulin requirements are raised in advance and ketones are checked, rather than reacting to a number two days later. Withholding steroids is not the answer, because their benefit for a baby likely to be born preterm is substantial; the right response is to anticipate the glucose. Insulin requirement in pregnancy is already climbing about 5% a week to 36 weeks.',
    src: ['md-dka', 'md-ada26', 'sim-dka22'],
  },
  {
    id: 'dka-6',
    topic: 'dka',
    stem: 'Which physiological feature best explains why ketoacidosis in pregnancy can occur at a glucose below 250 mg/dL?',
    choices: [
      'Pregnancy lowers the renal threshold for ketone excretion',
      'The fetus consumes ketone bodies, lowering maternal levels',
      'Insulin requirements fall in the third trimester',
      'Accelerated starvation and continuous fetal glucose draw, with less bicarbonate buffer in reserve',
      'Placental insulinase destroys injected insulin',
    ],
    answer: 3,
    why: 'Ketogenesis is driven by the insulin-to-glucagon ratio rather than by the glucose, and in pregnancy the glucose has somewhere to go: continuous fetal uptake plus accelerated starvation moves the mother into lipolysis within hours, while progesterone-driven hyperventilation has already lowered bicarbonate so there is less buffer left. Insulin requirement rises rather than falls across the third trimester, roughly doubling by 36 weeks, and the other mechanisms offered are not what lowers the glucose at presentation.',
    src: ['sim-dka22', 'md-ada26'],
  },
];

const Q_COLLAPSE: Question[] = [
  {
    id: 'collapse-1',
    topic: 'collapse',
    stem: 'A G3 at 38+4 is 9 cm dilated when she becomes unresponsive and pulseless. The fundus is above the umbilicus. Magnesium is running. Which set of actions is specific to resuscitating a pregnant patient?',
    choices: [
      'A lower-sternal hand position, reduced compression depth, and lower defibrillation energies than are used in a nonpregnant adult',
      'A 30-degree left lateral tilt of the bed and oxygen by mask',
      'Withholding epinephrine until the baby is delivered',
      'Delaying defibrillation until the fetal monitors are interpreted',
      'Manual left uterine displacement, early airway, a line above the diaphragm, magnesium stopped with calcium, monitors off',
    ],
    answer: 4,
    why: 'Compression position, depth, rate, drugs and shock energies are all unchanged in pregnancy, and no drug is withheld. The 2025 algorithm adds five things: continuous manual left uterine displacement when the fundus is at or above the navel, early airway by the most experienced operator, intravenous access above the diaphragm, stopping magnesium and giving calcium, and detaching the fetal monitors. A whole-bed tilt is specifically avoided, because it reduces compression quality.',
    src: ['sim-aha25'],
  },
  {
    id: 'collapse-2',
    topic: 'collapse',
    stem: 'Four minutes into the arrest there is still no return of circulation. The fundus remains above the umbilicus. What should happen?',
    choices: [
      'Transfer to the operating room for a cesarean under general anesthesia',
      'Obtain a bedside ultrasound to confirm fetal viability first',
      'Start resuscitative hysterotomy where she lies, aiming for delivery by 5 minutes',
      'Continue CPR for 20 minutes before considering hysterotomy',
      'Deliver only if a fetal heart rate is still detectable',
    ],
    answer: 2,
    why: 'Resuscitative hysterotomy is started at about 4 minutes without return of circulation, with the goal of delivery by 5 minutes, and it is done where she lies because transfer stops compressions and cannot be recovered. It is a maternal resuscitation manoeuvre first: emptying the uterus restores venous return. In the CAPS study collapse-to-birth was a median of 3 minutes in survivors and 12 in those who died, so neither a scan nor a detectable fetal heart rate is a prerequisite.',
    src: ['sim-aha25', 'sim-caps17', 'sim-einav12'],
  },
  {
    id: 'collapse-3',
    topic: 'collapse',
    stem: 'A woman collapses 8 minutes after an epidural top-up, reporting a metallic taste and tinnitus beforehand, then seizing. She is in ventricular fibrillation. Which drug choice is correct?',
    choices: [
      'Lidocaine 100 mg IV for the arrhythmia',
      'Epinephrine 1 mg IV every 3 to 5 minutes as in any arrest',
      'Vasopressin 40 units IV',
      'Lipid emulsion 20%, 1.5 mL/kg over 2 to 3 minutes, then an infusion',
      'Diltiazem to control the rate',
    ],
    answer: 3,
    why: 'Metallic taste and tinnitus after a top-up, then a seizure and arrest, is local anesthetic systemic toxicity, and lipid emulsion 20% is the specific treatment: 1.5 mL/kg of lean body mass over 2 to 3 minutes, about 100 mL over 70 kg, then an infusion continued at least 10 minutes after stability. Epinephrine is used only in small boluses of 1 mcg/kg or less. Lidocaine is another sodium channel blocker, and vasopressin, calcium channel blockers and beta blockers are all specifically avoided.',
    src: ['sim-asra20'],
  },
  {
    id: 'collapse-4',
    topic: 'collapse',
    stem: 'A multipara gasps, says she cannot breathe and arrests during labor. Circulation returns after hysterotomy, and she then oozes from every cannula site. Fibrinogen is 110 mg/dL and she has had no fever. Which management is correct?',
    choices: [
      'Give 2 L of crystalloid before any blood product',
      'Withhold vasopressors until the bleeding is controlled',
      'Obtain CT pulmonary angiography and a transthoracic echocardiogram to confirm the diagnosis before treatment',
      'Send maternal blood for fetal squames to confirm the diagnosis',
      'Limit fluid, support the right ventricle, and activate massive transfusion with fibrinogen replacement',
    ],
    answer: 4,
    why: 'This is amniotic fluid embolism: collapse in labor with hypoxia, then consumptive coagulopathy, and no fever. The first phase is right ventricular failure, so crystalloid distends an already overloaded ventricle while norepinephrine and an inotrope help; blood products are started early, and fibrinogen needs cryoprecipitate or concentrate because plasma alone will not lift it. No test confirms the diagnosis — fetal squames occur in healthy mothers — and imaging must not delay treatment.',
    src: ['pl-smfm9', 'pl-clark16'],
  },
  {
    id: 'collapse-5',
    topic: 'collapse',
    stem: 'Which finding would exclude amniotic fluid embolism under the published research case definition?',
    choices: [
      'A systolic pressure of 85 mm Hg rather than cardiac arrest',
      'A temperature of 38.4 \u00b0C during labor',
      'Onset 20 minutes after delivery of the placenta',
      'An ISTH score of 3 for disseminated intravascular coagulation',
      'Oxygen saturation of 88% without cyanosis',
    ],
    answer: 1,
    why: 'The case definition requires the absence of fever of 38.0 \u00b0C or above during labor, so 38.4 \u00b0C excludes it and points to infection instead. The other findings all satisfy criteria: hypotension is defined as a systolic below 90 mm Hg as an alternative to arrest, onset within 30 minutes of placental delivery is within the window, an ISTH score of 3 or more is overt DIC in pregnancy, and respiratory compromise includes a saturation below 90% with or without cyanosis.',
    src: ['pl-clark16'],
  },
  {
    id: 'collapse-6',
    topic: 'collapse',
    stem: 'During a maternal arrest a team member asks whether the magnesium infusion, running for a raised blood pressure earlier in the day, should be left alone. What is the correct answer and the reason?',
    choices: [
      'Stop it and give intravenous calcium, because magnesium toxicity can itself be the cause of the arrest',
      'Leave it running, because stopping it risks an eclamptic seizure as soon as spontaneous circulation returns',
      'Leave it running, because serum levels cannot be obtained quickly enough to matter',
      'Stop it but withhold calcium until a magnesium level returns',
    ],
    answer: 0,
    why: 'Stopping magnesium and giving calcium is one of the five pregnancy-specific steps in the 2025 algorithm, because magnesium toxicity progresses from lost reflexes at about 9 mg/dL through respiratory depression at 12 to cardiac arrest at 30 mg/dL, and it is a reversible cause sitting in the infusion pump. Waiting for a level wastes the arrest, and seizure prophylaxis is a problem for after return of circulation, when the infusion can be restarted at a corrected rate.',
    src: ['sim-aha25', 'ht-mglabel'],
  },
];

export const Q_CRITICAL: Question[] = [...Q_ECLAMPSIA, ...Q_TRACING, ...Q_SEPSIS, ...Q_DKA, ...Q_COLLAPSE];
