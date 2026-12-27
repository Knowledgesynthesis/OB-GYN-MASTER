import type { Playbook, Question } from './types';

/**
 * Playbooks for the five bleeding and mechanical emergencies of the labor ward.
 * Every threshold, dose and trial result here is taken from the December 2026
 * verification pass (obgyn-work/verified-pl.md, verified-ea.md, verified-lb.md)
 * and agrees with the benchmarks the simulator scores against.
 */
export const PB_BLEEDING: Playbook[] = [
  /* ----------------------------------------------------------- 1. PPH -- */
  {
    id: 'pph',
    scenario: 'pph',
    name: 'Postpartum hemorrhage',
    short: 'Hemorrhage',
    hue: 350,
    icon: 'Droplets',
    oneLiner:
      'Weigh the loss, start the whole bundle inside 15 minutes, and when a firm uterus keeps bleeding stop giving uterotonics and go looking for the other cause.',
    sequence: [
      'First minute: say "postpartum hemorrhage" out loud, pull the emergency bell, and start a timed record.',
      'Massage the fundus and empty the bladder with a catheter.',
      'Oxytocin 10 IU: IV diluted over 1 to 2 minutes, or IM. Never a rapid push.',
      'Weigh everything (1 g = 1 mL) and say the running total every 5 to 10 minutes.',
      'Tranexamic acid 1 g IV over 10 minutes, if within 3 hours of birth.',
      'Two large lines, warmed crystalloid, blood count, clotting, fibrinogen, type and crossmatch.',
      'Examine for the cause: tone, trauma, tissue, thrombin. A firm uterus that keeps bleeding is not atony.',
      'Second-line uterotonic chosen by contraindication: methylergonovine 0.2 mg IM, or carboprost 250 mcg IM.',
      'Still bleeding: intrauterine vacuum device or balloon, and get anesthesia and an operating room.',
      'Past 1,500 mL, unstable or not clotting: activate massive transfusion and keep fibrinogen above 200 mg/dL.',
    ],
    blocks: [
      {
        title: 'Definitions, old and new',
        body: `- **Postpartum hemorrhage (US)**: 1,000 mL or more total blood loss, or any loss with signs of hypovolemia, within 24 hours of birth, by any route.
- **WHO, FIGO and ICM 2025 treatment trigger**: a measured loss of 300 mL or more with any abnormal sign, or 500 mL or more, whichever comes first.
- **Abnormal sign**: pulse over 100/min, shock index over 1, systolic under 100 mm Hg or diastolic under 60 mm Hg.
- **Primary**: inside 24 hours. **Secondary**: after that.
- **Shock index**: pulse divided by systolic pressure.
The older split of 500 mL for a vaginal birth and 1,000 mL for a cesarean survives in trials and in US stage 1 alerts, so expect both numbers on the wall.`,
        src: ['pl-who25', 'pl-aafp17', 'pl-stages'],
        varies: true,
      },
      {
        title: 'Mechanism: why the bleeding does not stop',
        body: `After the placenta separates the spiral arteries are open. Only muscle closes them: criss-crossed myometrial fibers strangle the vessels running between them, and clot follows afterwards. So hemostasis fails in four ways.
- **Tone**: the muscle does not contract (over-distension, long labor, high-dose oxytocin exposure, infection).
- **Trauma**: a tear or an extended uterine incision bleeds past a uterus that is working perfectly.
- **Tissue**: a retained lobe or cotyledon holds the walls apart so the muscle cannot close.
- **Thrombin**: the clot never forms (abruption, amniotic fluid embolism, dilution, massive loss).
Each cause has its own treatment, and uterotonics only fix the first one. That is why the team names the cause out loud before the third drug.`,
        src: ['pl-causes25', 'pl-aafp17'],
      },
      {
        title: 'Recognition: the pressure lags behind the loss',
        body: `A healthy patient at term holds a greatly expanded blood volume, so 500 to 1,000 mL often changes nothing you can see. Pulse rises before pressure falls, and a falling pressure is a late sign.
- Visual estimates of blood loss run 33 to 50% low. Weigh instead: wet weight minus dry weight, 1 g = 1 mL.
- Note what is in the drape when the placenta delivers and subtract it, because that volume is mostly amniotic fluid. At cesarean, suction the fluid before the placenta comes out.
- About 20% of hemorrhages happen to patients with no risk factor, so the measuring applies to everyone.
E-MOTIVE put a calibrated drape under every vaginal birth and raised detection of a 500 mL loss from 51% to 93%.`,
        src: ['pl-qbl', 'pl-aafp17', 'pl-emotive23', 'pl-causes25'],
      },
      {
        title: 'The numbers that decide the next step',
        body: `US staging, as most hemorrhage carts are built:
- **Stage 1**: 500 mL after a vaginal birth or 1,000 mL at cesarean, or pulse 110/min or more, or blood pressure 85/45 mm Hg or less, or oxygen saturation under 95%.
- **Stage 2**: continued bleeding up to 1,500 mL. Second uterotonic, blood to the room, team at the bedside.
- **Stage 3**: over 1,500 mL, more than 2 units transfused, unstable vital signs or suspected coagulopathy. Massive transfusion protocol, operating room.
Vital signs and cumulative loss are recorded every 5 to 10 minutes through all of it.
Move up a stage on the trend, not on one reassuring reading: the stage is set by the lowest pressure and the highest total, not by the last number called out.`,
        src: ['pl-stages'],
      },
      {
        title: 'Uterotonics: exact doses and who may not have them',
        body: `- **Oxytocin** 10 IU IV over 1 to 2 minutes (or over 5 to 10 minutes in a small volume), then 10 to 20 IU over 4 hours. A fast push drops the pressure. US bags are mixed as 20 to 40 IU in 1 L, run 500 mL over 10 minutes and then 250 mL/h.
- **Methylergonovine** 0.2 mg IM, repeatable every 2 to 4 hours; it works in 2 to 5 minutes. Not in hypertension or preeclampsia. If a dose has to go IV, give it over at least 60 seconds.
- **Carboprost** 250 mcg IM every 15 to 90 minutes, maximum 2 mg (8 doses). Contraindicated in active cardiac, pulmonary, renal or hepatic disease; use with caution in asthma, and most hemorrhage protocols skip it there.
- **Misoprostol** 800 mcg sublingual when there is no IV oxytocin. It adds nothing on top of oxytocin.
Prevention is different: oxytocin 10 IU for every birth, carbetocin 100 mcg where it is stocked, and no tranexamic acid, ergometrine or carboprost for prevention.`,
        src: ['pl-who25', 'pl-aafp17', 'pl-methergine', 'pl-hemabate'],
      },
      {
        title: 'Tranexamic acid: a drug with a deadline',
        body: `1 g IV at 1 mL/min (10 minutes), with the first uterotonic, within 3 hours of birth. A second gram if bleeding continues after 30 minutes or restarts inside 24 hours. Nothing after 3 hours.
- **WOMAN** (20,060 women): death from bleeding 1.5% against 1.9%, RR 0.81 (1.00 upper limit); within the 3-hour window 1.2% against 1.7%, RR 0.69 (0.52 to 0.91).
- **Delay costs**: pooled patient-level data from 40,138 bleeding patients show the benefit shrinking with every 15 minutes of delay and gone by 3 hours.
- It treats hemorrhage, it does not prevent it: at cesarean, prophylactic tranexamic acid did not cut transfusion.
A patient who is still bleeding at 2 hours and 50 minutes gets the drug now, not after the next blood count.`,
        src: ['pl-woman17', 'pl-who25', 'sim-txadelay'],
      },
      {
        title: 'When drugs fail: devices, then surgery',
        body: `- **Intrauterine vacuum device**: suction collapses the cavity so the walls meet. In its single-arm study it controlled bleeding in 94% (100 of 106) at a median of 3 minutes. Leave it in place for the period the manufacturer specifies after control, not until the next shift.
- **Balloon tamponade**: pooled success 85.9%; 87.1% in atony, 66.7% in accreta spectrum. Record the volume instilled and the time it goes in.
- Either device buys time, it does not replace a cause: a tear still has to be sewn and tissue still has to come out.
- **Then**: uterine compression sutures, stepwise artery ligation, arterial embolization where interventional radiology is immediate.
- **Hysterectomy** when these fail or she is dying. The recorded error is doing it too late, after 6 L rather than after 3.`,
        src: ['pl-pearle20', 'pl-balloon20', 'pl-stages'],
      },
      {
        title: 'Blood, fibrinogen and calcium',
        body: `Start massive transfusion when loss passes 1,500 mL, more than 2 units are in, vital signs are unstable or clotting fails. Red cells and plasma near 1:1, one apheresis platelet dose per 4 to 6 units of red cells, platelets above 75,000/mm3.
- **Fibrinogen** runs 400 to 600 mg/dL (4 to 6 g/L) at term. A "normal" 250 mg/dL is a warning. In the derivation study every patient with 200 mg/dL (2 g/L) or less went on to severe hemorrhage. Replace with cryoprecipitate or fibrinogen concentrate: plasma holds about 2 g/L and will not raise it.
- **Ionized calcium** 1.1 to 1.3 mmol/L; citrate in stored blood binds it. 10 mL of 10% calcium chloride carries about 270 mg of elemental calcium, 10 mL of 10% gluconate about 93 mg.
- Keep her warm and warm the fluids: cold blood does not clot.`,
        src: ['pl-stages', 'pl-collins19', 'pl-calcium'],
      },
      {
        title: 'The firm uterus, the inverted uterus, and the day-12 bleed',
        body: `- **Firm and still bleeding**: look with a speculum and good light for a vaginal, cervical or high vaginal tear, and think of a uterine rupture or an extended angle after cesarean.
- **Retained placenta**: not delivered by 30 minutes, remove it by hand under analgesia. If there is no plane between placenta and wall, stop: that is accreta spectrum, and traction starts the hemorrhage.
- **Uterine inversion** (1 in 3,500 to 1 in 20,000 vaginal births): shock out of proportion to the loss, a mass in the vagina, no fundus above. Stop uterotonics, leave the placenta attached, push the fundus back along the vaginal axis toward the umbilicus. Relax a tight ring with nitroglycerin, terbutaline, magnesium or general anesthesia, and only then give a uterotonic. Hand replacement fails in about a third: then warm saline pressure or laparotomy.
- **Secondary hemorrhage**: about 0.2% of births, median day 12, endometritis in two thirds; 29% needed evacuation.`,
        src: ['pl-aafp17', 'pl-inversion24'],
      },
    ],
    numbers: [
      { label: 'US definition', value: '1,000 mL or more, or any loss with signs of hypovolemia, within 24 h', src: ['pl-aafp17'] },
      { label: 'WHO 2025 treatment trigger', value: '300 mL plus an abnormal sign, or 500 mL', src: ['pl-who25'] },
      { label: 'Bundle started within', value: '15 minutes of detection (massage, uterotonic, tranexamic acid, fluids, exam, escalate)', src: ['pl-emotive23', 'pl-who25'] },
      { label: 'Oxytocin, treatment', value: '10 IU IV over 1 to 2 min, then 10 to 20 IU over 4 h', src: ['pl-who25'] },
      { label: 'Tranexamic acid', value: '1 g IV over 10 min, within 3 h of birth; repeat once after 30 min', src: ['pl-who25', 'pl-woman17'] },
      { label: 'Methylergonovine', value: '0.2 mg IM every 2 to 4 h; never in hypertension', src: ['pl-methergine'] },
      { label: 'Carboprost', value: '250 mcg IM every 15 to 90 min, maximum 2 mg (8 doses)', src: ['pl-hemabate'] },
      { label: 'Fibrinogen floor', value: 'keep above 200 mg/dL (2 g/L) with cryoprecipitate or concentrate', src: ['pl-collins19'] },
    ],
    traps: [
      'Waiting for the blood pressure to fall before calling it a hemorrhage.',
      'A third uterotonic into a uterus that is already firm, instead of a speculum and a good light.',
      'Methylergonovine in hypertension, carboprost in active cardiac or lung disease.',
      'Starting tranexamic acid more than 3 hours after birth, when it no longer helps.',
      'Pulling on the placenta of an inverted uterus, or giving a uterotonic before it is replaced.',
      'Liters of crystalloid that dilute the last of the fibrinogen.',
    ],
    src: ['pl-who25', 'pl-aafp17', 'pl-causes25', 'pl-emotive23', 'pl-woman17', 'pl-stages', 'pl-collins19', 'pl-qbl', 'pl-inversion24', 'pl-methergine', 'pl-hemabate', 'pl-pearle20', 'pl-balloon20', 'pl-calcium', 'sim-txadelay'],
  },

  /* ---------------------------------------------- 2. Late pregnancy bleed */
  {
    id: 'abruption',
    scenario: 'abruption',
    name: 'Bleeding in late pregnancy',
    short: 'Late bleed',
    hue: 275,
    icon: 'Layers',
    oneLiner:
      'Four questions sort every late bleed: where is the placenta, does the uterus relax, whose blood is this, and is anyone failing.',
    sequence: [
      'First minute: two large-bore lines, blood count, clotting, fibrinogen, type and crossmatch, and continuous fetal monitoring.',
      'Maternal vital signs every 5 minutes and a weighed loss; the pad shows only part of it.',
      'No digital examination until a scan has located the placenta. A speculum and a transvaginal probe are safe.',
      'Scan: placental site first, then look for a retroplacental clot and for vessels crossing the os.',
      'Feel the uterus between tightenings. Hard, tender and never relaxing is abruption until proved otherwise.',
      'Decide who is failing: the mother, the fetus, both, or neither.',
      'Mother unstable or fetus failing: resuscitate and deliver by the fastest route, usually cesarean.',
      'Stable, 34+0 or more: deliver anyway. Under 34 weeks and settled: admit, steroids, magnesium if birth is near.',
      'Rh negative: Rh immune globulin, with a Kleihauer-Betke test to see whether one vial covers it.',
      'Replace fibrinogen below 200 mg/dL with cryoprecipitate or concentrate, and expect postpartum hemorrhage in all of them.',
    ],
    blocks: [
      {
        title: 'Definitions',
        body: `- **Antepartum hemorrhage**: genital tract bleeding in the second half of pregnancy, before birth.
- **Placental abruption**: a normally sited placenta separates before birth. **Revealed** means blood tracks out; **concealed** means it stays behind the placenta, so pain and shock exceed what you can see.
- **Placenta previa**: placental tissue covers the internal cervical os. **Low-lying**: the edge ends within 20 mm of the os without covering it. "Partial" and "marginal" are retired words; report the distance in millimeters.
- **Vasa previa**: unprotected fetal vessels run through the membranes over or near the os, with no cord jelly or placenta around them.
- **Couvelaire uterus**: blood forced into the myometrium, purple at cesarean. By itself no reason to remove the uterus.`,
        src: ['pl-msdabruption', 'pl-bcmprevia25', 'pl-oyelese23'],
      },
      {
        title: 'Mechanism: one event explains the whole picture',
        body: `In abruption a decidual artery tears, blood dissects the placenta off the wall, and thrombin is generated at the interface. Thrombin is a uterotonic: the uterus becomes hard and will not relax, which is the pain and the tone. The same thrombin burst consumes platelets and fibrinogen, which is the failure to clot. The lost exchange surface is the fetal hypoxia. Pain, tone, tracing and coagulopathy are four faces of one event, which is why abruption is the commonest cause of disseminated intravascular coagulation in pregnancy.
Previa bleeds from torn maternal sinuses in the lower segment as it stretches and the cervix changes: painless, soft uterus, maternal blood.
Vasa previa bleeds from the fetus. A term fetus holds only about 300 mL in total, so a small visible loss can exsanguinate it while the mother stays well.`,
        src: ['pl-brandt23', 'pl-merckprevia', 'pl-oyelese23'],
      },
      {
        title: 'Recognition: telling the three apart at the bedside',
        body: `- **Abruption**: bleeding with constant abdominal or back pain, a tender uterus that does not relax, frequent low-amplitude contractions, an abnormal tracing. Any one feature can be absent.
- **Previa**: sudden painless bleeding, soft non-tender uterus, often a high or unengaged presenting part.
- **Vasa previa**: bleeding that starts with rupture of membranes, a well mother, and a fetus that deteriorates fast, classically with a sinusoidal tracing.
Blood color sorts nothing: bright red and dark both occur in each.
Ask in private about blood pressure, trauma, cocaine and intimate partner violence; all three raise the odds several-fold.
A tracing can go from normal to terminal in minutes here, so monitoring stays continuous until the diagnosis is settled.`,
        src: ['pl-msdabruption', 'pl-brandt23', 'pl-merckprevia', 'pl-oyelese23'],
      },
      {
        title: 'What the scan can and cannot do',
        body: `The scan's first job is to exclude previa, which it does well. For abruption it is close to useless as a rule-out: sensitivity 24%, specificity 96%, positive predictive value 88%, negative predictive value 53%. Newer small series report 57 to 80% sensitivity with targeted technique.
Fresh clot is the same gray as placenta, which is why it is missed. A normal scan in a patient with a hard tender uterus changes nothing about the diagnosis or the plan.
What to do with the probe instead:
- Find the placental edge and measure its distance from the os transvaginally.
- Put color Doppler over the os when the cord insertion is low, velamentous, or the placenta is bilobed.
- Look for free fluid and for a live fetus, then put the probe down and treat the patient.`,
        src: ['pl-trauma14', 'pl-brandt23', 'pl-bcmprevia25'],
      },
      {
        title: 'The numbers that decide',
        body: `- **Abruption**: 0.6 to 1.2% of pregnancies, nearly half at term. Perinatal mortality about 120 per 1,000 births against 8 per 1,000 without it.
- **Risk ratios**: previous abruption 6 to 12 (about 25 after two), cocaine or other drug use 4 to 8, partner violence 5 to 6, chronic hypertension 1.8 to 5.1, preeclampsia 2.0 to 4.5, smoking 1.7 to 2.0. Adjusted analyses put the figure for a previous abruption lower than the crude one.
- **Previa, timing of birth**: cesarean at 36+0 to 37+6 if there has been no heavy bleeding; earlier for bleeding, shock or a failing fetus. A previa found before 24 weeks has resolved by delivery in up to 88%, so rescan at 32 weeks and again at 34 to 36.
- **Vasa previa**: about 1 in 1,200 to 1 in 2,500 births; 15 to 30% of second-trimester cases resolve; planned cesarean before labor or rupture of membranes, at 36 to 37 weeks in the 2023 review, earlier in some guidelines.`,
        src: ['pl-brandt23', 'pl-bcmprevia25', 'pl-oyelese23'],
        varies: true,
      },
      {
        title: 'Coagulopathy: the number to watch',
        body: `Late-pregnancy fibrinogen is 400 to 600 mg/dL (4 to 6 g/L). Read the lab result against that, not against the printed reference range that starts at 200.
- A "normal" 250 mg/dL in a bleeding patient is a warning, and 200 mg/dL (2 g/L) or less predicted progression to severe hemorrhage in every patient in the study that set the threshold.
- Repeat the panel while bleeding continues; one value is a snapshot of a moving number.
- Blood that will not clot in a plain tube after a few minutes is a bedside answer when the lab is slow.
- Replace fibrinogen with cryoprecipitate (about 150 mg of fibrinogen per unit) or concentrate. Plasma holds roughly 2 g/L and cannot raise a low level.
Two randomized trials of giving fibrinogen concentrate early in abruption did not reduce transfusion, so replace to a target rather than reflexively.`,
        src: ['pl-collins19', 'pl-calcium', 'pl-brandt23'],
      },
      {
        title: 'Treatment: who is delivered, and how',
        body: `- **Mother unstable, or a live fetus failing**: resuscitate and deliver by the fastest route, usually cesarean. Do not send a bleeding patient to a CT scanner.
- **34+0 or more, stable**: deliver. Labor is acceptable if mother and tracing allow, and vaginal birth is often faster than it looks.
- **Under 34 weeks, stable, small bleed**: admit, steroids, continuous monitoring, serial fibrinogen, magnesium sulfate for neuroprotection if birth is close.
- **Fetal death**: aim for vaginal birth with blood and factors running. In one series a trial of labor succeeded in 14 of 15, and it avoids operating on a patient who cannot clot.
- **Previa with a digital exam already done, or torrential bleeding**: that is a now cesarean.
Every one of these patients is at high risk of postpartum hemorrhage, so the uterotonics, the weighed drape and the tranexamic acid are prepared before the baby is out.`,
        src: ['pl-brandt23', 'pl-msdabruption', 'pl-bcmprevia25'],
      },
      {
        title: 'Trauma after 20 weeks, and arrest',
        body: `Stabilize the mother first; the fetus is resuscitated through her. Then monitor contractions and fetal heart rate for at least 4 hours.
- Extend to 24 hours for 6 or more contractions in the first 4 hours, bleeding, uterine tenderness, a nonreassuring tracing, serious injury or a positive Kleihauer-Betke test.
- Do a Kleihauer-Betke after major trauma whatever the Rh type: it sizes the fetomaternal bleed as well as the immune globulin dose.
- Rh negative patients get Rh immune globulin after any late bleed or abdominal trauma. One standard vial covers about 30 mL of fetal whole blood.
- Most fetal losses follow injuries that looked minor, because minor injuries are the great majority.
- **Cardiac arrest at or above the umbilicus**: manual left uterine displacement during compressions, and if there is no pulse by 4 minutes, open the uterus where she lies and have the baby out by 5.`,
        src: ['pl-trauma14', 'pl-fmh11'],
      },
      {
        title: 'What it means for the newborn',
        body: `Prematurity is the main harm in all of these, because every one of them is a reason to deliver before term, so have the newborn team at the birth.
- **Abruption**: survivors carry a 6 to 10 fold higher risk of cerebral palsy, and a baby born acidotic is assessed by the newborn team for therapeutic cooling.
- **Vasa previa**: diagnosed before labor, about 97% of babies survive; missed, about 56% die. Have the team ready to transfuse, because the blood lost is the baby's.
- **After any late bleed**: ask for the newborn hemoglobin at birth and again a few hours later. The first value can look normal before fluid shifts reveal the loss.
- Fetal hemorrhage of 20 mL/kg or more worsens outcome; at 80 mL/kg two thirds died before birth. Do not wait for an Apt or Kleihauer result while a sinusoidal tracing runs.`,
        src: ['pl-oyelese23', 'pl-brandt23', 'pl-fmh11'],
      },
    ],
    numbers: [
      { label: 'Abruption frequency', value: '0.6 to 1.2% of pregnancies, nearly half at term', src: ['pl-brandt23'] },
      { label: 'Perinatal mortality with abruption', value: '120 per 1,000 against 8 per 1,000', src: ['pl-brandt23'] },
      { label: 'Ultrasound for abruption', value: 'sensitivity 24%, specificity 96%: it cannot rule it out', src: ['pl-trauma14'] },
      { label: 'Previa, planned birth', value: 'cesarean 36+0 to 37+6 without heavy bleeding', src: ['pl-bcmprevia25'] },
      { label: 'Vasa previa outcome', value: '97% of babies survive if diagnosed before labor; about 56% die if missed', src: ['pl-oyelese23'] },
      { label: 'Term fibrinogen', value: '400 to 600 mg/dL; 200 mg/dL or less predicted severe hemorrhage in every case', src: ['pl-collins19'] },
      { label: 'Trauma monitoring', value: 'at least 4 h, extended to 24 h for 6 or more contractions in 4 h, bleeding, tenderness, bad tracing, serious injury or positive Kleihauer-Betke', src: ['pl-trauma14'] },
      { label: 'Rh immune globulin', value: 'one standard vial covers about 30 mL of fetal whole blood', src: ['pl-fmh11'] },
    ],
    traps: [
      'Excluding abruption because the ultrasound was normal.',
      'A digital examination before the placenta has been located.',
      'Reading a fibrinogen of 220 mg/dL as normal because the printed range starts at 200.',
      'Judging the blood loss by the pad while the pulse climbs.',
      'Sorting previa from abruption by the color of the blood.',
      'Waiting for an Apt or Kleihauer-Betke result while the tracing is sinusoidal.',
    ],
    src: ['pl-brandt23', 'pl-msdabruption', 'pl-merckprevia', 'pl-bcmprevia25', 'pl-oyelese23', 'pl-collins19', 'pl-trauma14', 'pl-fmh11', 'pl-calcium'],
  },

  /* ------------------------------------------------------- 3. Ectopic -- */
  {
    id: 'ectopic',
    scenario: 'ectopic',
    name: 'Ectopic pregnancy',
    short: 'Ectopic',
    hue: 20,
    icon: 'ScanSearch',
    oneLiner:
      'A positive pregnancy test with pain or bleeding earns a scan, whatever the hCG; instability earns an operating room, whatever the hCG.',
    sequence: [
      'First minute: pregnancy test and a bedside scan together, while someone else takes the vital signs.',
      'Two large lines, blood count, type and crossmatch, Rh type and a quantitative hCG. Do not wait for the hCG to scan.',
      'Look at the abdomen: rigidity, shoulder-tip pain or a faint with free fluid means rupture.',
      'Unstable or free fluid tracking to the liver: operating room now, with blood running.',
      'Transvaginal scan: anything in the cavity, an adnexal mass separate from the ovary, free fluid.',
      'Stable, nothing seen anywhere: call it a pregnancy of unknown location and repeat the hCG in 48 hours.',
      'Unruptured and stable: work through the methotrexate contraindications one by one.',
      'Confirm she can return for day 4 and day 7 tests before the drug is drawn up.',
      'Methotrexate 50 mg/m2 IM, then hCG on day 4 and day 7; repeat the dose if the fall is under 15%.',
      'Rh negative: Rh immune globulin. Discharge with written red flags and the date of the next blood test.',
    ],
    blocks: [
      {
        title: 'Definitions',
        body: `- **Ectopic pregnancy**: implantation anywhere outside the normal endometrial cavity.
- **Pregnancy of unknown location**: a positive test with no intrauterine and no extrauterine pregnancy seen. It is a stage of the work-up, not a diagnosis.
- **Heterotopic pregnancy**: an intrauterine and an ectopic pregnancy at the same time.
- **Salpingectomy**: the tube is removed. **Salpingotomy (salpingostomy)**: the tube is opened, the pregnancy removed, the tube kept.
- **Persistent trophoblast**: living tissue left after tube-sparing surgery, shown by an hCG that plateaus or rises.
- On ultrasound a **definite** ectopic shows a yolk sac or embryo outside the cavity; a **probable** one is an adnexal mass with neither.`,
        src: ['ea-pb193', 'ea-aafp20'],
      },
      {
        title: 'Mechanism and site',
        body: `A damaged or slowed tube delays transport, the blastocyst implants where it lands, and there is no decidua to limit invasion. Trophoblast erodes into the thin tubal wall, which distends and then tears, so the bleeding is arterial and intraperitoneal rather than vaginal.
Most tubal ectopics sit in the ampulla, the widest part, which is why they can grow for weeks before pain starts. The isthmus is narrow and ruptures earlier and harder.
Sites that change the whole plan: the interstitial segment (surrounded by myometrium, ruptures late and bleeds massively), the cervix, and a cesarean scar, about 1% and 1 to 3% of ectopics respectively. A cesarean scar pregnancy is the first-trimester form of accreta spectrum: sharp curettage there is how patients exsanguinate.
Heterotopic pregnancy is rare in natural conception but reaches roughly 1 in 100 after IVF.`,
        src: ['ea-pb193'],
      },
      {
        title: 'Recognition',
        body: `About 2% of pregnancies are ectopic, and about half of these patients have no risk factor at all, so suspicion comes from pregnancy plus pain or bleeding, not from the history.
- Usual picture: a missed period, one-sided pain, light vaginal bleeding.
- Rupture: spreading pain, shoulder-tip pain from diaphragmatic irritation, fainting, tachycardia, hypotension, a rigid abdomen. Rectal pressure or diarrhea can be blood in the pelvis.
- A normal pulse does not exclude bleeding in a healthy young patient; she compensates until she does not.
Ruptured ectopic pregnancy caused 2.7% of US pregnancy-related deaths in 2011 to 2013, and ectopics account for up to 18% of patients who come to an emergency department with first-trimester bleeding or pain.
Risk size, where it exists: one previous ectopic about 10% recurrence, two or more over 25%. With an intrauterine device in place pregnancy is rare, but up to 53% of the pregnancies that do occur are ectopic.`,
        src: ['ea-pb193', 'ea-aafp20'],
      },
      {
        title: 'The discriminatory level, corrected',
        body: `The old teaching of "a sac must be visible above hCG 1,500 to 2,000" is wrong and dangerous. The hCG above which a structure was seen in 99% of continuing intrauterine pregnancies was 3,510 for a gestational sac, 17,716 for a yolk sac and 47,685 for an embryo with cardiac activity.
- If a unit uses a discriminatory level at all, ACOG advises setting it as high as 3,500 to avoid interrupting a wanted pregnancy. Above that with an empty uterus, 50 to 70% are ectopic.
- Never withhold or delay an ultrasound because the hCG is below the level. The scan may show the ectopic itself, free fluid, or a pregnancy in the cavity, and none of those depends on the number.
- A single hCG cannot locate a pregnancy. The trend over 48 hours, read beside the scan, can.
- After uterine aspiration, a fall of more than 15% at 12 to 24 hours points to a failed intrauterine pregnancy rather than an ectopic.`,
        src: ['ea-dc99', 'ea-pb193', 'ea-acepnow'],
      },
      {
        title: 'Methotrexate: who, which regimen, what dose',
        body: `It blocks dihydrofolate reductase in dividing trophoblast, and it is a teratogen, so an intrauterine pregnancy must be excluded first.
**Absolute contraindications**: intrauterine pregnancy, rupture or hemodynamic instability, immunodeficiency, moderate to severe anemia, leukopenia or thrombocytopenia, important liver or kidney disease, active pulmonary disease, active peptic ulcer, breastfeeding, methotrexate sensitivity, inability to follow up.
**Relative** (higher failure, not a bar): cardiac activity in the mass, high hCG, mass over 4 cm, refusal of transfusion.
**Regimens**, all intramuscular:
- Single dose 50 mg/m2 on day 1; hCG on days 4 and 7; a fall of 15% or more from day 4 to day 7 means weekly levels to zero, less than that means another dose.
- Two dose: 50 mg/m2 on days 1 and 4, with days 7 and 11 if the fall is under 15%.
- Multiple dose: 1 mg/kg on days 1, 3, 5 and 7 with folinic acid 0.1 mg/kg on days 2, 4, 6 and 8.`,
        src: ['ea-pb193', 'ea-aafp20'],
      },
      {
        title: 'How well each treatment works',
        body: `**Single-dose methotrexate by starting hCG**: under 1,000, 98%; 1,000 to 1,999, 94%; 2,000 to 4,999, 96%; 5,000 to 9,999, 85%; 10,000 or more, 81%. In 350 patients hCG was the only independent predictor of failure, with a mean of 4,019 in successes against 13,420 in failures, while mass size and free fluid were not predictive.
An hCG over 5,000 is therefore a relative contraindication, not a wall: failure was 14.3% or more above it against 3.7% at or below.
**Surgery**: ESEP randomized 446 patients with a healthy opposite tube. Ongoing natural pregnancy within 3 years was 60.7% after salpingotomy and 56.2% after salpingectomy, a difference the trial could not distinguish from none, while persistent trophoblast was 7% against under 1% and one in five salpingotomies became a salpingectomy for bleeding.
Keeping the tube makes sense when the other tube is damaged or absent, not as a routine.`,
        src: ['ea-aafp20', 'ea-lipscomb', 'ea-pb193', 'ea-esep'],
      },
      {
        title: 'After the injection, and when it fails',
        body: `- Cramping on days 2 to 3 is expected. Severe pain, a faint or shoulder-tip pain needs examination and a scan the same hour: separating tubal abortion from rupture is a bedside job, not a phone job.
- Until hCG is undetectable (2 to 4 weeks, up to 8) avoid folic acid and prenatal vitamins, NSAIDs, alcohol, sun exposure, intercourse and vigorous activity.
- Wait at least one ovulatory cycle before trying again; some clinicians advise 3 months.
- **Rising or plateau after surgery** means persistent trophoblast: methotrexate usually settles it.
- **Any instability at any point** cancels medical management and the patient goes to theatre.
- Rh negative patients receive Rh immune globulin.
- Hand over a written sheet: the red flags, who to call, and the exact dates of the day 4 and day 7 tests. A patient who cannot come back should not have had the drug.`,
        src: ['ea-pb193', 'ea-aafp20'],
      },
    ],
    numbers: [
      { label: 'How common', value: 'about 2% of pregnancies; about half have no risk factor', src: ['ea-pb193'] },
      { label: 'Share of US pregnancy-related deaths', value: '2.7% in 2011 to 2013, from rupture', src: ['ea-pb193'] },
      { label: '99% discriminatory hCG for a sac', value: '3,510 mIU/mL (yolk sac 17,716, embryo 47,685)', src: ['ea-dc99'] },
      { label: 'If a unit uses a cut-off', value: 'set it as high as 3,500; above it with an empty uterus 50 to 70% are ectopic', src: ['ea-pb193'] },
      { label: 'Single-dose methotrexate', value: '50 mg/m2 IM day 1; hCG day 4 and day 7; repeat if the day 4 to day 7 fall is under 15%', src: ['ea-pb193'] },
      { label: 'Single-dose success by hCG', value: '98% under 1,000; 96% at 2,000 to 4,999; 85% at 5,000 to 9,999; 81% at 10,000 or more', src: ['ea-aafp20'] },
      { label: 'Recurrence', value: 'about 10% after one ectopic, over 25% after two or more', src: ['ea-pb193'] },
      { label: 'Salpingotomy against salpingectomy', value: 'pregnancy at 3 years 60.7% against 56.2%; persistent trophoblast 7% against under 1%', src: ['ea-esep'] },
    ],
    traps: [
      'Withholding the ultrasound because the hCG is below a discriminatory number.',
      'Reading the day 4 rise as failure: day 4 is the baseline and day 7 decides.',
      'Methotrexate on an hCG trend alone, before a wanted intrauterine pregnancy is excluded.',
      'Leaving the prenatal vitamin and the ibuprofen on the chart after methotrexate.',
      'Stopping the search after IVF because a pregnancy is seen in the cavity.',
      'Taking a normal pulse in a 25-year-old as evidence that she is not bleeding.',
    ],
    src: ['ea-pb193', 'ea-aafp20', 'ea-dc99', 'ea-acepnow', 'ea-lipscomb', 'ea-esep'],
  },

  /* ----------------------------------------------------- 4. Dystocia --- */
  {
    id: 'dystocia',
    scenario: 'dystocia',
    name: 'Shoulder dystocia',
    short: 'Dystocia',
    hue: 190,
    icon: 'Hand',
    oneLiner:
      'Stop pulling, say the words, note the time, and work through maneuvers that change the bone, not the soft tissue.',
    sequence: [
      'First 30 seconds: say "shoulder dystocia", press the emergency bell, note the time, and stop all traction.',
      'Flat bed, no pillow, both thighs hyperflexed onto the abdomen (McRoberts), and tell her not to push for a moment.',
      'Suprapubic pressure from behind the anterior shoulder, downward and across. Never on the fundus.',
      'One person calls the elapsed time out loud every 30 seconds and another writes each maneuver down.',
      'Still fixed: a hand in posteriorly to deliver the posterior arm across the chest.',
      'Or rotate: Rubin II behind the anterior shoulder about 30 degrees, Woods in front of the posterior shoulder up to 180.',
      'Episiotomy only when a hand needs room; the obstruction is bone.',
      'Move her onto hands and knees if she can, and repeat the maneuvers in that position.',
      'Last resorts, with the team assembled: deliberate clavicular fracture, symphysiotomy, or replacing the head for cesarean.',
      'After birth: paired cord gases, examine both arms and clavicles, and write the order and timing of everything done.',
    ],
    blocks: [
      {
        title: 'Definitions',
        body: `- **Shoulder dystocia**: the shoulders do not deliver with gentle axial traction and additional maneuvers are needed. Some units add a head-to-body interval over 60 seconds.
- **Turtle sign**: the head delivers and retracts against the perineum as the chin is pulled back.
- **Axial traction**: pull along the axis of the fetal spine, in line with the head, never downward against the neck and never with the head angled.
- **McRoberts**: both thighs hyperflexed onto the maternal abdomen.
- **Rubin II**: pressure on the back of the anterior shoulder from inside, to adduct and rotate it about 30 degrees.
- **Woods screw**: pressure on the front of the posterior shoulder, rotating up to 180 degrees.
- **Gaskin maneuver**: hands and knees.`,
        src: ['lb-sd20', 'lb-bcmsd'],
      },
      {
        title: 'Mechanism: which diameter is stuck',
        body: `The anterior shoulder is caught above the pubic symphysis, usually because the bisacromial diameter entered the pelvis anteroposteriorly instead of obliquely. Occasionally the posterior shoulder is caught on the sacral promontory, which is worse and will not respond to anything done outside.
Each maneuver does one mechanical thing:
- **McRoberts** rotates the symphysis cephalad and flattens the lumbar curve, so the inlet lines up with the impacted shoulder. It does not widen the pelvis.
- **Suprapubic pressure** pushes the anterior shoulder off the symphysis and into the oblique.
- **Rotation** moves the bisacromial diameter out of the anteroposterior plane.
- **Delivering the posterior arm** converts the bisacromial diameter to axillo-acromial, which takes the most room off the problem of anything available.
- **Hands and knees** uses gravity and a few millimeters more at the outlet, and freed 83% in one series.
Pulling harder changes none of this and is what injures the brachial plexus.`,
        src: ['lb-sd20', 'lb-sdscot'],
      },
      {
        title: 'Recognition, and who is at risk',
        body: `Recognition is the head that retracts and shoulders that do not follow gentle axial traction with the next contraction. Nothing else is needed to call it.
- **Frequency**: 0.2 to 3% of vaginal births.
- **By birth weight**: 0.3% under 4,000 g, 4.7% at 4,000 to 4,500 g, 9.4% above 4,500 g.
- **Odds ratios**: macrosomia about 16, previous shoulder dystocia about 8, diabetes 1.8.
- **Recurrence**: about 10%.
Prediction fails in practice: macrosomia and diabetes together identify only about 55% of cases, and roughly half of the babies with shoulder dystocia weigh under 4,000 g. Every birth attendant therefore rehearses the drill, and no risk score replaces it.`,
        src: ['lb-sd20', 'lb-sdscot', 'lb-bcmsd'],
      },
      {
        title: 'The drill and what each step yields',
        body: `Say it, call for help (obstetrics, anesthesia, pediatrics), note the time, stop pulling, and take the bed flat.
- **McRoberts** alone relieves up to 42%.
- **McRoberts plus suprapubic pressure plus one internal maneuver**: the first three steps freed 95% within 4 minutes.
- After the first two steps, any well-performed order of internal maneuvers is acceptable; what matters is that each is done properly once, not that three are half-tried.
- Fundal pressure is never part of it: it drives the shoulder harder into the symphysis and has caused uterine rupture.
- An episiotomy makes room for a hand, not for bone. It is optional, not a step.
- Keep one person on the clock out loud at 30-second intervals; teams consistently underestimate elapsed time in this emergency.`,
        src: ['lb-sd20', 'lb-bcmsd', 'lb-sdscot'],
      },
      {
        title: 'Time: what the clock does to the pH',
        body: `In 200 shoulder dystocias with head-to-body intervals recorded, cord arterial pH fell about 0.011 per minute. Older teaching of 0.04 per minute overstates it and panics teams into pulling.
- **Head to body under 5 minutes**: pH under 7.0 in 0.5%, hypoxic-ischemic encephalopathy in 0.5%.
- **5 minutes or more**: 5.9% and 23.5%.
So most babies tolerate a calm, correct sequence, and the goal is competence inside about 5 minutes rather than speed at the cost of technique. A second UK guideline puts the window of low hypoxic risk at under 5 minutes as well.
That is also why a 90-second internal maneuver done well beats four rushed external ones.`,
        src: ['lb-leung11', 'lb-sdscot'],
        varies: true,
      },
      {
        title: 'Can it be prevented?',
        body: `- Offer planned cesarean at an estimated fetal weight of 5,000 g or more without diabetes, or 4,500 g or more with diabetes.
- The reason the thresholds sit so high: a model found 3,695 cesareans would be needed to prevent one permanent brachial plexus injury at 4,500 g without diabetes, and 443 at 4,500 g with diabetes.
- Ultrasound estimates carry a wide error at term, which blunts any weight-based rule further.
- Earlier induction for a suspected large baby is the live question; US practice does not induce for suspected macrosomia alone before 39+0.
- Counselling at 4,000 g has been dropped from at least one major guideline because the number needed to treat is indefensible.
A previous shoulder dystocia is the one history worth a specific conversation, given about 10% recurrence; the decision is shared, and either plan is defensible.`,
        src: ['lb-bcmsd', 'lb-sd20', 'lb-rouse96', 'lb-crico26'],
        varies: true,
      },
      {
        title: 'What it means for the newborn',
        body: `- **Brachial plexus injury** follows up to 20% of shoulder dystocias and is permanent in about 10% of those affected. Overall permanent injury is around 1 in 2,300 births in UK data.
- **Erb palsy** (C5 to C6): arm adducted and internally rotated, elbow extended, grasp preserved. Up to 90% recover by 12 months.
- **Klumpke palsy** (C8 to T1): weak hand and fingers. About 40% recover.
- **Fractures** of the clavicle or humerus heal well and are an acceptable price for a delivered baby.
- Send paired cord gases, examine both arms and the clavicles, check for a flat perineal tear and refer early for therapy if movement is reduced.
Document which shoulder was anterior, what was done, in what order and at what time. That record is what tells the next team, and the family, what happened.`,
        src: ['lb-sd20', 'lb-sdscot'],
      },
    ],
    numbers: [
      { label: 'Frequency', value: '0.2 to 3% of vaginal births', src: ['lb-bcmsd', 'lb-sd20'] },
      { label: 'By birth weight', value: '0.3% under 4,000 g, 4.7% at 4,000 to 4,500 g, 9.4% above', src: ['lb-sdscot'] },
      { label: 'McRoberts alone', value: 'relieves up to 42%', src: ['lb-sd20'] },
      { label: 'First three maneuvers', value: '95% delivered within 4 minutes', src: ['lb-sd20'] },
      { label: 'Head to body under 5 min', value: 'pH under 7.0 in 0.5%, encephalopathy 0.5%; at 5 min or more, 5.9% and 23.5%', src: ['lb-leung11'] },
      { label: 'Rate of pH fall', value: 'about 0.011 per minute of head-to-body time', src: ['lb-leung11'] },
      { label: 'Planned cesarean offered at', value: '5,000 g, or 4,500 g with diabetes', src: ['lb-bcmsd', 'lb-crico26'] },
      { label: 'Cesareans per permanent injury prevented', value: '3,695 at 4,500 g without diabetes, 443 with diabetes', src: ['lb-rouse96'] },
    ],
    traps: [
      'Pulling harder when the head retracts: that is how the plexus is injured.',
      'Any pressure on the fundus.',
      'Cutting an episiotomy as the first step, as though the obstruction were soft tissue.',
      'Half-trying three maneuvers instead of performing one properly.',
      'Letting the clock run with nobody calling the elapsed time out loud.',
      'Telling the family a cesarean would have prevented it: about half of these babies weigh under 4,000 g.',
    ],
    src: ['lb-sd20', 'lb-bcmsd', 'lb-sdscot', 'lb-leung11', 'lb-rouse96', 'lb-crico26'],
  },

  /* --------------------------------------------------------- 5. Cord --- */
  {
    id: 'cord',
    scenario: 'cord',
    name: 'Cord prolapse',
    short: 'Cord',
    hue: 205,
    icon: 'Timer',
    oneLiner:
      'The hand that lifts the presenting part off the cord goes in first and comes out last, and the clock that matters is bradycardia to delivery.',
    sequence: [
      'First minute: press the emergency bell and keep the examining hand in place, lifting the presenting part off the cord.',
      'Stop the oxytocin.',
      'Knee-chest position, or left lateral with the hips raised; head-down tilt for a transfer.',
      'Someone else states "cord prolapse" to theatre, anesthesia and the newborn team.',
      'Handle the cord as little as possible, keep it warm, and never try to replace it in the uterus.',
      'Terbutaline 0.25 mg subcutaneously if contractions continue and the heart rate stays low.',
      'Fill the bladder with 500 mL only for a long wait or a transfer, and empty it before birth.',
      'Category 1 cesarean, with the hand staying where it is until the baby is out.',
      'Fully dilated, head low and an operator who can do it: an assisted vaginal birth is faster and acceptable.',
      'At birth: paired cord gases, newborn team at the resuscitaire, then a debrief with her about what happened.',
    ],
    blocks: [
      {
        title: 'Definitions',
        body: `- **Overt cord prolapse**: after the membranes rupture, the cord lies below the presenting part, often visible or palpable in the vagina.
- **Occult prolapse**: the cord lies beside the presenting part, not below it, and is usually diagnosed only by the pattern of decelerations.
- **Cord presentation**: the cord lies below the presenting part with the membranes still intact. Rupture turns it into a prolapse, so it is managed as an emergency waiting to happen.
- **Category 1 cesarean**: an immediate threat to the life of mother or fetus.
- **Bradycardia-to-delivery interval**: the time from the onset of sustained fetal bradycardia to birth. It is a different, and more useful, measurement than decision-to-delivery interval.`,
        src: ['lb-cord18', 'lb-cordrev21'],
      },
      {
        title: 'Mechanism: two insults at once',
        body: `The cord is squeezed between the presenting part and the pelvic brim, and umbilical blood flow stops. On top of that, cord vessels exposed to cold air and to handling go into spasm, which closes them further. The umbilical vein, being thinner-walled, collapses first, so the fetus is simultaneously hypoxic and under-filled.
That explains the whole management:
- Lifting the presenting part removes the mechanical compression, which is why the hand stays there.
- Minimal handling and warmth avoid the vasospasm.
- Stopping oxytocin and giving a beta agonist remove the squeeze that comes with every contraction.
- Position changes use gravity to take the presenting part off the pelvic brim.
Replacing the cord into the uterus does none of this and reliably causes spasm.`,
        src: ['lb-cord18', 'lb-cordggc'],
      },
      {
        title: 'Recognition, and how often we cause it',
        body: `Think of it the moment the fetal heart rate falls, or deep variable decelerations appear, within minutes of membranes rupturing, especially with a high or unengaged presenting part. Then examine: feel for a pulsating loop below the presenting part.
- **Frequency**: 0.1 to 0.6% of births.
- **Setting**: breech or transverse lie, a high head, prematurity, polyhydramnios, twins, a long cord. Breech made up 36.5% of cases in one series.
- Up to half of cases follow something we did, most often amniotomy with a high presenting part. That is a preventable half: stabilize or defer rupture when the head is high, and keep a hand in to feel for a cord when you do rupture.
- A vaginal examination after every spontaneous rupture with a high presenting part is the cheapest test in obstetrics.`,
        src: ['lb-cord18', 'lb-cordggc'],
      },
      {
        title: 'Relieving the compression, in order',
        body: `- **The hand**: two fingers lift the presenting part off the cord and stay there, through the transfer, the prep and the skin incision, until the baby is delivered.
- **Position**: knee-chest gives the greatest elevation of the presenting part, then 500 mL of saline instilled into the bladder, then exaggerated Sims or a head-down tilt. Knee-chest is not safe on a moving trolley, so use left lateral with the hips raised for transfer.
- **Stop the oxytocin** before anything else is drawn up.
- **Tocolysis**: terbutaline 0.25 mg subcutaneously if the heart rate stays low or contractions continue; it buys minutes, not a decision.
- **Bladder filling** is for a long wait or an interhospital transfer: 500 to 750 mL through a catheter, clamped, with a written reminder to drain it before delivery.
Do not keep re-examining to check the pulsation; a cord that has stopped pulsating does not change the plan while the fetal heart is still detectable.`,
        src: ['lb-cordrev21', 'lb-cordggc', 'lb-cord18'],
      },
      {
        title: 'The clock that counts',
        body: `In 114 cord prolapses, cord arterial pH did not correlate with the decision-to-delivery interval in any group, but in the 34 with persistent bradycardia it correlated closely with the bradycardia-to-delivery interval, falling about 0.009 per minute.
- **Bradycardia for more than 20 minutes**: significant acidosis (pH under 7.0) in 80%.
- **Less than 20 minutes**: 17%.
Practical target: birth by the fastest safe route, usually cesarean, within about 30 minutes, and considerably faster when there is a bradycardia. Skills drills work: one unit cut its mean diagnosis-to-delivery interval from 25 to 14.5 minutes after training.
Record the time the cord was felt, the time the bradycardia started and the time of birth; those three numbers are the audit and the medicolegal record.`,
        src: ['lb-cordph21', 'lb-cord18', 'lb-cordggc'],
      },
      {
        title: 'Route of birth, and the instrument trap',
        body: `- **Not fully dilated, or a high head**: category 1 cesarean. Nothing else is faster or safer.
- **Fully dilated, head at or below the spines, operator experienced**: an assisted vaginal birth can be quicker than moving to theatre, and is acceptable when the conditions for an instrument are all met.
- An instrument at 5 cm has nothing to pull through. Reaching for forceps or a vacuum before full dilation wastes the minutes that matter and injures both patients.
- Breech with a prolapsed cord and full dilation in a parous patient can occasionally be delivered vaginally by a practiced operator; otherwise it is a cesarean.
- **At cesarean**, the person holding the presenting part keeps holding it, scrubbed or not, until the baby is out. Changing hands is where elevation is lost.
Tocolysis plus a transfer is not a treatment plan on its own: the operating room has to be opening at the same time.`,
        src: ['lb-cordggc', 'lb-cord18', 'lb-msdovd'],
      },
      {
        title: 'What it means for the newborn',
        body: `- **In-hospital perinatal death is about 3%**, against up to 44% when the prolapse happens outside a hospital. Almost all of the harm sits in the babies who waited.
- Have the full newborn team and a resuscitaire ready before the knife touches skin: these babies arrive hypoxic, sometimes apneic, and often need positive-pressure ventilation within the first minute.
- Send paired cord gases on every one of them. A base deficit and pH at birth are what the neonatal team needs to decide about therapeutic cooling and what the family will be told later.
- A vigorous baby after a short bradycardia needs no special care beyond the usual checks.
- Debrief: she felt a sudden emergency and lost control of her birth. Explain what the cord did, why the hand was there, and that it was not caused by anything she did.`,
        src: ['lb-cord18', 'lb-cordph21'],
      },
    ],
    numbers: [
      { label: 'Frequency', value: '0.1 to 0.6% of births', src: ['lb-cord18'] },
      { label: 'Iatrogenic share', value: 'up to half follow an intervention, most often amniotomy with a high head', src: ['lb-cord18'] },
      { label: 'Perinatal death', value: 'about 3% in hospital, up to 44% outside', src: ['lb-cord18'] },
      { label: 'Bladder filling', value: '500 to 750 mL, for a long wait or transfer only, emptied before birth', src: ['lb-cord18'] },
      { label: 'Terbutaline', value: '0.25 mg subcutaneously', src: ['lb-cordggc'] },
      { label: 'Time to birth', value: 'under about 30 minutes, faster with bradycardia; training cut one unit from 25 to 14.5 minutes', src: ['lb-cord18'] },
      { label: 'Rate of pH fall', value: 'about 0.009 per minute of bradycardia', src: ['lb-cordph21'] },
      { label: 'Bradycardia over 20 minutes', value: 'pH under 7.0 in 80%, against 17% when under 20 minutes', src: ['lb-cordph21'] },
    ],
    traps: [
      'Taking the hand away to make a call, move the bed or sign a consent form.',
      'Trying to push the cord back into the uterus.',
      'Leaving the oxytocin running while everyone moves to theatre.',
      'Forgetting to drain a bladder that was filled for the transfer.',
      'Reaching for a vacuum or forceps before full dilation.',
      'Treating a cord presentation with intact membranes casually: the next contraction can turn it into a prolapse.',
    ],
    src: ['lb-cord18', 'lb-cordggc', 'lb-cordrev21', 'lb-cordph21', 'lb-msdovd'],
  },
];

export const Q_BLEEDING: Question[] = [
  /* --------------------------------------------------------------- PPH -- */
  {
    id: 'pph-1',
    topic: 'pph',
    stem: 'Twenty minutes after a vaginal birth the weighed loss is 450 mL. Pulse 112/min, blood pressure 108/64 mm Hg. The fundus is boggy. What does this patient meet, and what happens next?',
    choices: [
      'Nothing yet: treatment starts at 1,000 mL after a vaginal birth',
      'Nothing yet: her blood pressure is normal',
      'A treatment trigger: start the full bundle now',
      'Observation only: recheck the drape in 15 minutes',
      'Transfusion: give 2 units of red cells first',
    ],
    answer: 2,
    why: 'The 2025 WHO, FIGO and ICM trigger is 300 mL or more with any abnormal sign, or 500 mL alone, and a pulse over 100/min is that sign. Waiting for 1,000 mL or for the blood pressure to fall wastes the window in which massage, a uterotonic, tranexamic acid, fluids and examination still work: a healthy patient holds her pressure through the first liter. Transfusion is not the first move in a 450 mL loss with a boggy uterus.',
    src: ['pl-who25', 'pl-aafp17'],
  },
  {
    id: 'pph-2',
    topic: 'pph',
    stem: 'A patient is bleeding 90 minutes after a cesarean. Tranexamic acid has not been given. Her blood pressure is 96/58 mm Hg. What is the correct order and dose?',
    choices: [
      '1 g IV over 10 minutes now, repeatable once after 30 minutes',
      '1 g IV push now, then an infusion of 1 g over 8 hours',
      'Hold it: tranexamic acid is contraindicated in hypotension',
      'Hold it: it is only licensed before 3 hours in vaginal birth',
      '2 g IV now, because the loss is already large',
    ],
    answer: 0,
    why: 'Tranexamic acid is 1 g IV at 1 mL per minute, that is over about 10 minutes, given within 3 hours of birth by any route, with a second gram if bleeding continues after 30 minutes or restarts within 24 hours. The benefit shrinks with every 15 minutes of delay and is gone at 3 hours, so 90 minutes is well inside the window. There is no 8-hour infusion in obstetric dosing, no hypotension contraindication, and no 2 g loading dose.',
    src: ['pl-who25', 'pl-woman17', 'sim-txadelay'],
  },
  {
    id: 'pph-3',
    topic: 'pph',
    stem: 'Oxytocin, methylergonovine and carboprost have all been given. The weighed loss is 1,300 mL, the fundus is hard and contracted, and bright red blood continues to run. What is the next step?',
    choices: [
      'A fourth uterotonic: misoprostol 800 mcg sublingually',
      'Intrauterine balloon tamponade',
      'Repeat the fundal massage for 10 minutes',
      'Examine the lower genital tract with a speculum and good light',
      'Give 2 units of fresh frozen plasma',
    ],
    answer: 3,
    why: 'A firm uterus that keeps bleeding is not atony, so no fourth uterotonic and no tamponade device will stop it. Trauma accounts for about 17% of hemorrhages, and a high vaginal or cervical tear is found only by looking, with retraction, light and analgesia. Misoprostol adds nothing on top of oxytocin, more massage does nothing to a contracted uterus, and plasma is given for a measured coagulopathy, not empirically at 1,300 mL.',
    src: ['pl-causes25', 'pl-aafp17', 'pl-who25'],
  },
  {
    id: 'pph-4',
    topic: 'pph',
    stem: 'A patient with asthma and a blood pressure of 162/104 mm Hg is bleeding from an atonic uterus despite oxytocin. Which second-line uterotonic is the safest choice here?',
    choices: [
      'Methylergonovine 0.2 mg IM',
      'Misoprostol 800 mcg sublingually',
      'Carboprost 250 mcg IM',
      'Methylergonovine 0.2 mg IV push',
      'Ergometrine 0.5 mg IM',
    ],
    answer: 1,
    why: 'Her hypertension rules out methylergonovine and ergometrine, which are vasoconstrictors, and her asthma makes carboprost the drug most protocols avoid. Misoprostol has no vascular or bronchial contraindication, and 800 mcg sublingually is the treatment dose. An ergot given as an IV push is worse still, not better: when it must go IV it is given over at least 60 seconds.',
    src: ['pl-methergine', 'pl-hemabate', 'pl-who25'],
  },
  {
    id: 'pph-5',
    topic: 'pph',
    stem: 'During a 2,000 mL hemorrhage the laboratory reports fibrinogen 240 mg/dL. The printed reference range is 200 to 400 mg/dL. How should this be read?',
    choices: [
      'Normal: no fibrinogen product is needed',
      'Normal, but recheck after another 500 mL',
      'Low enough to need plasma, which will correct it',
      'Falsely low; repeat the sample before acting',
      'Low for pregnancy and a warning sign of severe hemorrhage',
    ],
    answer: 4,
    why: 'Fibrinogen runs 400 to 600 mg/dL at term, so 240 mg/dL in a bleeding patient is a steep fall, not a normal value, and the non-pregnant reference range is misleading here. In the derivation study every patient at 200 mg/dL or less went on to severe hemorrhage, so this is the moment to replace with cryoprecipitate or concentrate. Plasma holds only about 2 g/L and cannot raise a falling level; repeating the sample only wastes time.',
    src: ['pl-collins19', 'pl-stages'],
  },
  {
    id: 'pph-6',
    topic: 'pph',
    stem: 'Immediately after a vaginal birth the patient becomes profoundly shocked with a visible loss of only 400 mL. There is a firm mass in the vagina and no fundus palpable abdominally. What should be done first?',
    choices: [
      'Give carboprost 250 mcg IM to contract the uterus',
      'Remove the placenta manually, then give oxytocin',
      'Push the fundus back along the vaginal axis',
      'Transfuse 4 units of red cells before touching the uterus',
      'Take her to theatre for a laparotomy',
    ],
    answer: 2,
    why: 'This is uterine inversion: shock out of proportion to the loss, a vaginal mass and an absent fundus. Replacement comes first, with the placenta left attached, because detaching it increases the bleeding and a uterotonic tightens the constriction ring around the inverted fundus and makes replacement harder. Resuscitation runs in parallel, not instead, and laparotomy is for when manual replacement and hydrostatic pressure have failed, which happens in about a third.',
    src: ['pl-inversion24', 'pl-aafp17'],
  },

  /* --------------------------------------------------------- Late bleed -- */
  {
    id: 'abruption-1',
    topic: 'abruption',
    stem: 'A patient at 33+1 arrives with vaginal bleeding, constant pain and a uterus that is hard and tender between contractions. Ultrasound shows a normally sited placenta and no retroplacental clot. What does the scan tell you?',
    choices: [
      'Abruption is excluded; look for another cause',
      'Nothing about abruption; the diagnosis stands on the clinical picture',
      'Abruption is excluded, provided the fibrinogen comes back normal as well',
      'A repeat scan in 2 hours will settle it',
      'Placenta previa remains the likeliest diagnosis',
    ],
    answer: 1,
    why: 'Ultrasound has a sensitivity of about 24% for abruption, because fresh clot is the same echogenicity as placenta, so a normal scan has a negative predictive value near 53% and excludes nothing. Its real value here was positive: it located the placenta and ruled out previa, which is painless and does not produce a rigid tender uterus. Fibrinogen can still be in the normal range early, and repeating the scan only delays delivery.',
    src: ['pl-trauma14', 'pl-brandt23', 'pl-merckprevia'],
  },
  {
    id: 'abruption-2',
    topic: 'abruption',
    stem: 'A patient at 31 weeks has painless vaginal bleeding of about 150 mL. She is stable, the tracing is normal and no scan has been done in this pregnancy since 20 weeks, when the placenta was low. What must not be done?',
    choices: [
      'A speculum examination',
      'A transvaginal ultrasound scan',
      'Cardiotocography',
      'A digital vaginal examination',
      'Blood count, clotting and crossmatch',
    ],
    answer: 3,
    why: 'After 20 weeks nobody puts a finger through the cervix until a scan has excluded previa, because a digital examination can separate a placenta lying over the os and start a torrential bleed. A speculum is safe and useful for seeing the cervix, and transvaginal scanning is the test of choice: the probe sits in the fornix and does not enter the canal. Monitoring and blood work are routine in any late bleed.',
    src: ['pl-merckprevia', 'pl-bcmprevia25'],
  },
  {
    id: 'abruption-3',
    topic: 'abruption',
    stem: 'At 36 weeks the membranes rupture and are followed by moderate vaginal bleeding. The mother is well with normal vital signs, but the fetal heart rate becomes sinusoidal. What is the most likely diagnosis and action?',
    choices: [
      'Ruptured vasa previa: immediate cesarean with blood ready for the newborn',
      'Placental abruption: magnesium sulfate and expectant care',
      'Placenta previa: cesarean as soon as 2 units of blood have been crossmatched',
      'Bloody show: continue to monitor in labor',
      'Uterine rupture: laparotomy',
    ],
    answer: 0,
    why: 'Bleeding that begins with rupture of membranes, with a well mother and a rapidly deteriorating fetus, is ruptured vasa previa: the blood is fetal, and a term fetus holds only about 300 mL in total. Delivery has to be immediate, with blood available for the newborn. Abruption and uterine rupture compromise the mother as well and usually hurt; previa bleeds maternal blood and does not turn the tracing sinusoidal; and waiting for crossmatch or for an Apt test costs the baby its remaining volume.',
    src: ['pl-oyelese23', 'pl-brandt23'],
  },
  {
    id: 'abruption-4',
    topic: 'abruption',
    stem: 'A patient at 26 weeks is a restrained driver in a low-speed collision. She has no bleeding, no pain and a normal tracing on arrival. What is the minimum monitoring?',
    choices: [
      'Discharge after a normal tracing and one hour of observation',
      'Admission until 24 hours have passed in every case',
      'At least 4 hours of contraction and heart rate monitoring',
      'A CT of the abdomen before any monitoring decision',
      'Repeat ultrasound at 24 and 48 hours',
    ],
    answer: 2,
    why: 'After trauma beyond 20 weeks the minimum is at least 4 hours of continuous contraction and fetal heart rate monitoring, extended to 24 hours for 6 or more contractions in the first 4 hours, bleeding, uterine tenderness, a nonreassuring tracing, serious injury or a positive Kleihauer-Betke test. One hour is too short, because most fetal losses follow injuries that looked minor. Blanket 24-hour admission is unnecessary, imaging is driven by maternal injury, and serial scans do not detect abruption reliably.',
    src: ['pl-trauma14'],
  },
  {
    id: 'abruption-5',
    topic: 'abruption',
    stem: 'A patient at 35 weeks has an abruption with intrauterine fetal death. She is conscious, pulse 118/min, fibrinogen 150 mg/dL and platelets 90,000/mm3. What mode of delivery is preferred?',
    choices: [
      'Immediate classical cesarean',
      'Cesarean once fibrinogen exceeds 200 mg/dL',
      'Await spontaneous labor over the next 48 hours',
      'Vaginal birth, with blood products running',
      'Cesarean only if labor has not started in 12 hours',
    ],
    answer: 3,
    why: 'With a dead fetus the only patient left to protect is the mother, and operating on someone who cannot clot adds a large wound to a consumptive coagulopathy. Vaginal birth is preferred and usually quick, since abruption produces strong frequent contractions; in one series a trial of labor succeeded in 14 of 15. Products are given alongside rather than as a precondition, and waiting 12 to 48 hours lets the coagulopathy deepen.',
    src: ['pl-brandt23', 'pl-collins19'],
  },
  {
    id: 'abruption-6',
    topic: 'abruption',
    stem: 'A 20-week scan reports a placenta covering the internal os. The patient has never bled. What is the correct counselling?',
    choices: [
      'Up to 88% resolve; rescan at 32 weeks and again at 34 to 36 weeks',
      'This is an established previa; book a cesarean at 37 weeks now',
      'Bed rest from 24 weeks reduces the risk of bleeding',
      'A transvaginal scan should be avoided for the rest of the pregnancy',
      'Cerclage should be offered to reduce the chance of hemorrhage',
    ],
    answer: 0,
    why: 'A previa diagnosed before 24 weeks resolves by delivery in up to 88%, because the lower segment lengthens in the third trimester and carries the placental edge away from the os, so the plan is a rescan at 32 weeks and, if it is still low, at 34 to 36 weeks. Booking the operation now pre-empts a diagnosis most of these patients will not have. Bed rest has no evidence behind it, transvaginal scanning is the safe test of choice, and cerclage is not part of previa care.',
    src: ['pl-bcmprevia25', 'pl-merckprevia'],
  },

  /* ----------------------------------------------------------- Ectopic -- */
  {
    id: 'ectopic-1',
    topic: 'ectopic',
    stem: 'A 29-year-old with 7 weeks of amenorrhea faints at work. Blood pressure 86/50 mm Hg, pulse 126/min, abdomen rigid. The urine pregnancy test is positive and a bedside scan shows an empty uterus with free fluid to the liver edge. The quantitative hCG is pending. What next?',
    choices: [
      'Wait for the hCG result before deciding',
      'Methotrexate 50 mg/m2 intramuscularly',
      'Resuscitate and take her to the operating room',
      'CT of the abdomen and pelvis to define the bleeding',
      'Repeat the hemoglobin in 2 hours',
    ],
    answer: 2,
    why: 'Shock with free intraperitoneal fluid and a positive pregnancy test is a ruptured ectopic until laparoscopy shows otherwise, and surgery is both the diagnosis and the treatment. The hCG value changes nothing in an unstable patient and only delays her; methotrexate is absolutely contraindicated in rupture; and sending a bleeding patient to the CT scanner removes her from the people who can resuscitate her.',
    src: ['ea-pb193', 'ea-aafp20'],
  },
  {
    id: 'ectopic-2',
    topic: 'ectopic',
    stem: 'A stable patient with lower abdominal pain has an hCG of 1,400 mIU/mL. The local protocol says an intrauterine sac should be visible above 1,500, so a scan has not been booked. What is wrong with that reasoning?',
    choices: [
      'Nothing: a scan done below the discriminatory level cannot be interpreted',
      'The 99% level for a sac is about 3,510, and the scan should be done now',
      'The level applies only to multiple pregnancy',
      'Progesterone should be measured instead of scanning',
      'The hCG must be repeated at 48 hours before any imaging',
    ],
    answer: 1,
    why: 'The hCG above which a gestational sac was seen in 99% of continuing intrauterine pregnancies is about 3,510, not 1,500, so 1,400 is far below any safe cut-off and proves nothing. Ultrasound should never be withheld for a low hCG: it may show the ectopic itself, free fluid, or a pregnancy in the cavity, none of which depends on the number. Progesterone can suggest a non-continuing pregnancy but cannot locate it, and the 48-hour trend is read alongside imaging, not before it.',
    src: ['ea-dc99', 'ea-pb193', 'ea-acepnow'],
  },
  {
    id: 'ectopic-3',
    topic: 'ectopic',
    stem: 'After single-dose methotrexate, hCG is 2,000 mIU/mL on day 1, 2,600 on day 4 and 2,300 on day 7. She is well, with mild cramping. What is the best plan?',
    choices: [
      'Weekly hCG, since day 7 is below day 4',
      'Salpingectomy for a failed medical treatment',
      'Folinic acid rescue and observation',
      'A second dose of 50 mg/m2',
      'Stop testing; the pregnancy has resolved',
    ],
    answer: 3,
    why: 'The decision is the fall from day 4 to day 7, and 300 of 2,600 is 11.5%, short of the 15% required, so another dose is given. The rise from day 1 to day 4 is expected and is not failure: day 4 is the baseline. Weekly levels are for patients who met the 15% test, surgery is for instability or repeated failure rather than one slow fall, and stopping surveillance with an hCG of 2,300 risks a rupture at home.',
    src: ['ea-pb193'],
  },
  {
    id: 'ectopic-4',
    topic: 'ectopic',
    stem: 'Which patient with a confirmed unruptured tubal ectopic is the best candidate for single-dose methotrexate?',
    choices: [
      'hCG 3,100, otherwise healthy, lives 10 minutes away',
      'hCG 1,800, breastfeeding a 4-month-old',
      'hCG 2,100, platelets 45,000/mm3',
      'hCG 900, flying abroad tomorrow for 3 weeks',
      'hCG 14,000 with cardiac activity in the mass',
    ],
    answer: 0,
    why: 'She has no contraindication, an hCG in a band with about 96% single-dose success, and she can return for the day 4 and day 7 tests, which is itself a requirement. Breastfeeding and marked thrombocytopenia are absolute contraindications, and so is an inability to follow up, however low the hCG. Cardiac activity and an hCG over 5,000 are relative contraindications that sharply raise failure: at 10,000 or more, success falls to about 81%.',
    src: ['ea-pb193', 'ea-aafp20'],
  },
  {
    id: 'ectopic-5',
    topic: 'ectopic',
    stem: 'A 31-year-old with a healthy contralateral tube asks whether her tube should be removed or opened at laparoscopy for an unruptured ampullary ectopic. What do the randomized data show?',
    choices: [
      'Salpingotomy roughly doubles the chance of a later natural pregnancy within 3 years',
      'Salpingectomy roughly doubles later natural pregnancy rates',
      'Salpingotomy eliminates the risk of a repeat ectopic',
      'Neither operation affects the chance of persistent trophoblast',
      'Pregnancy rates are similar, but salpingotomy leaves trophoblast in about 7%',
    ],
    answer: 4,
    why: 'In ESEP, 446 patients with a healthy opposite tube had ongoing natural pregnancy within 3 years in 60.7% after salpingotomy and 56.2% after salpingectomy, a difference the trial could not distinguish from none. Persistent trophoblast, however, occurred in 7% after salpingotomy against under 1%, and one in five tube-sparing operations ended as a salpingectomy for bleeding. Keeping the tube does not remove the risk of a repeat ectopic, which was 8% against 5%.',
    src: ['ea-esep'],
  },
  {
    id: 'ectopic-6',
    topic: 'ectopic',
    stem: 'A patient treated with methotrexate 2 days ago telephones with worse one-sided pain, but no faintness and no heavy bleeding. What is the right response?',
    choices: [
      'Reassure her, since separation pain on days 2 to 3 needs no review',
      'See her now for examination, vital signs, hemoglobin and a scan',
      'Advise ibuprofen 400 mg and review in a week',
      'Give the second methotrexate dose today',
      'Arrange surgery without examining her',
    ],
    answer: 1,
    why: 'Cramping on days 2 to 3 is common and is often separation pain, but it cannot be distinguished from early rupture over the telephone, so she is seen, examined and scanned the same session. Reassurance alone is how a rupture is missed. NSAIDs are avoided after methotrexate, along with folic acid and alcohol, because they interfere with it; and neither a second dose nor an operation is decided before the day 7 level and an examination.',
    src: ['ea-pb193', 'ea-aafp20'],
  },

  /* ---------------------------------------------------------- Dystocia -- */
  {
    id: 'dystocia-1',
    topic: 'dystocia',
    stem: 'The head delivers at 14:02 and retracts against the perineum. Gentle axial traction with the next contraction achieves nothing. Help has been called. What is the first maneuver?',
    choices: [
      'A generous mediolateral episiotomy',
      'Fundal pressure with the next contraction',
      'Both thighs hyperflexed onto the abdomen with the bed flat',
      'Replacement of the head for cesarean',
      'Stronger downward traction on the head',
    ],
    answer: 2,
    why: 'McRoberts rotates the symphysis cephalad and flattens the lumbar curve so the inlet aligns with the impacted shoulder, it needs no hand inside, and it relieves up to 42% on its own. An episiotomy makes room for a hand but does nothing to bone, fundal pressure drives the shoulder harder onto the symphysis and has caused uterine rupture, replacing the head is a last resort, and harder traction is precisely what injures the brachial plexus.',
    src: ['lb-sd20', 'lb-bcmsd'],
  },
  {
    id: 'dystocia-2',
    topic: 'dystocia',
    stem: 'McRoberts and correctly applied suprapubic pressure have failed at 90 seconds. Which step has the best support as the next one?',
    choices: [
      'Deliver the posterior arm',
      'Repeat McRoberts twice more',
      'Deliberate fracture of the clavicle',
      'Apply a vacuum to assist traction',
      'Symphysiotomy',
    ],
    answer: 0,
    why: 'Delivering the posterior arm converts the bisacromial diameter to axillo-acromial, which takes more room off the obstruction than anything else available, and the first three maneuvers together freed 95% within 4 minutes. Repeating an external maneuver that has already failed only spends the clock. Deliberate clavicular fracture and symphysiotomy are last resorts, and a vacuum adds traction, which is the mechanism of plexus injury rather than its solution.',
    src: ['lb-sd20', 'lb-bcmsd', 'lb-sdscot'],
  },
  {
    id: 'dystocia-3',
    topic: 'dystocia',
    stem: 'A shoulder dystocia is relieved after 3 minutes and 10 seconds. The parents ask whether the delay has harmed the baby. What do the data show?',
    choices: [
      'Cord pH falls about 0.04 per minute, so harm is likely',
      'Under 5 minutes, pH below 7.0 and encephalopathy each occurred in 0.5%',
      'Any interval beyond 60 seconds carries a high risk of permanent plexus injury',
      'The head-to-body interval has no measurable effect on cord pH',
      'Only intervals over 10 minutes have been associated with acidosis',
    ],
    answer: 1,
    why: 'In 200 recorded dystocias, a head-to-body interval under 5 minutes was followed by a pH under 7.0 in 0.5% and by hypoxic-ischemic encephalopathy in 0.5%, rising to 5.9% and 23.5% at 5 minutes or more. The measured rate of fall there was about 0.011 per minute, not the 0.04 of older teaching, which is why a calm correct sequence beats frantic traction. The interval clearly does matter, so the claim of no effect is wrong, and harm is not confined to intervals beyond 10 minutes.',
    src: ['lb-leung11', 'lb-sdscot'],
  },
  {
    id: 'dystocia-4',
    topic: 'dystocia',
    stem: 'A patient without diabetes has an estimated fetal weight of 4,600 g at 39 weeks and asks for a cesarean to avoid shoulder dystocia. Which answer fits the evidence?',
    choices: [
      'Cesarean is indicated above 4,500 g in all patients',
      'Ultrasound weight at term is accurate to within 100 g',
      'Induction of labor is contraindicated when macrosomia is suspected at term',
      'Shoulder dystocia cannot occur below 4,000 g',
      'Without diabetes the threshold for offering cesarean is 5,000 g',
    ],
    answer: 4,
    why: 'Planned cesarean is offered from an estimated 5,000 g without diabetes and from 4,500 g with it, because at 4,500 g without diabetes a model needed 3,695 operations to prevent one permanent brachial plexus injury, against 443 with diabetes. Ultrasound estimates carry a wide error at term, induction from 39+0 can be discussed rather than being forbidden, and about half of the babies with shoulder dystocia weigh under 4,000 g.',
    src: ['lb-bcmsd', 'lb-rouse96', 'lb-crico26', 'lb-sd20'],
  },
  {
    id: 'dystocia-5',
    topic: 'dystocia',
    stem: 'A newborn after shoulder dystocia holds the right arm adducted and internally rotated with the elbow extended. The grasp is strong. What should the parents be told?',
    choices: [
      'A lower root injury, which usually needs surgery',
      'A broken wrist, needing a cast for six weeks',
      'A stroke, needing brain imaging today',
      'An upper root injury, with up to 90% recovering within 12 months',
      'A permanent injury, since the plexus does not regenerate',
    ],
    answer: 3,
    why: 'The posture of adduction, internal rotation and elbow extension with a preserved grasp is an Erb palsy of the C5 to C6 roots; the grip is intact precisely because the lower roots are working. Up to 90% recover by 12 months, with early therapy. A Klumpke injury of C8 to T1 weakens the hand and recovers in about 40%. The clavicle and humerus are examined for fracture, but this is not a wrist injury or a stroke, and most plexus injuries are not permanent.',
    src: ['lb-sdscot', 'lb-sd20'],
  },
  {
    id: 'dystocia-6',
    topic: 'dystocia',
    stem: 'A unit reviews its shoulder dystocia records and finds that the maneuvers used are rarely documented in order with times. Why does this matter clinically, beyond the legal record?',
    choices: [
      'It is what determines whether the baby needs therapeutic cooling after birth',
      'It sets the recurrence risk for the next pregnancy at 50%',
      'It is the only way to know which shoulder to deliver first next time',
      'The order and times can be audited against the 4-minute benchmark',
      'It changes the choice of uterotonic after the birth',
    ],
    answer: 3,
    why: 'The order and the times are what let a team check its own practice against the benchmark that the first three maneuvers free 95% of cases within 4 minutes, and against the sharp rise in acidosis and encephalopathy beyond 5 minutes; teams reliably underestimate elapsed time when nobody is calling it out. Cooling is decided on the newborn examination and cord gases, recurrence is about 10% rather than 50%, which shoulder was anterior guides counselling rather than a fixed future plan, and uterotonic choice is unaffected.',
    src: ['lb-sd20', 'lb-leung11', 'lb-bcmsd'],
  },

  /* -------------------------------------------------------------- Cord -- */
  {
    id: 'cord-1',
    topic: 'cord',
    stem: 'After amniotomy at 5 cm with the head at -3, the fetal heart rate falls to 70/min and you feel a pulsating loop beside your fingers. What do you do with that hand?',
    choices: [
      'Push the cord back above the presenting part',
      'Withdraw it and telephone the operating room',
      'Wrap the cord in warm saline gauze and withdraw',
      'Hold the cord to check that it is still pulsating',
      'Lift the presenting part off the cord and keep it there',
    ],
    answer: 4,
    why: 'The hand that lifts the presenting part relieves the compression and stays there through transfer, preparation and the skin incision until the baby is out; losing elevation is where these babies are damaged. Replacing the cord and handling it both provoke vasospasm in vessels that are already compressed, gauze has no evidence behind it, and repeated checks of pulsation add handling without changing the plan. Somebody else makes the calls. Amniotomy with a high head is a classic cause.',
    src: ['lb-cordggc', 'lb-cord18'],
  },
  {
    id: 'cord-2',
    topic: 'cord',
    stem: 'A cord prolapse is diagnosed at 6 cm. Which position gives the greatest elevation of the presenting part while she waits in the room?',
    choices: [
      'Left lateral with the hips raised',
      'Knee-chest',
      'Trendelenburg tilt supine',
      'Sitting upright',
      'Lithotomy with the legs in stirrups',
    ],
    answer: 1,
    why: 'Knee-chest gives the greatest elevation of the presenting part, followed by instilling 500 mL into the bladder, then exaggerated Sims or a head-down tilt. Left lateral with the hips raised is the position to use on a moving trolley, because knee-chest is unsafe during transfer, but it elevates less. A supine Trendelenburg position also compresses the great vessels, and sitting or lithotomy does the opposite of what is needed.',
    src: ['lb-cordrev21', 'lb-cordggc'],
  },
  {
    id: 'cord-3',
    topic: 'cord',
    stem: 'A unit audits cord prolapse outcomes. Which interval correlated with cord arterial pH in the published series?',
    choices: [
      'Bradycardia-to-delivery interval',
      'Decision-to-delivery interval',
      'Diagnosis-to-anesthesia interval',
      'Rupture-of-membranes-to-diagnosis interval',
      'Length of the second stage',
    ],
    answer: 0,
    why: 'In 114 cord prolapses, cord arterial pH and base excess did not correlate with the decision-to-delivery interval in any group, but in the 34 patients with persistent bradycardia they correlated with the bradycardia-to-delivery interval, pH falling about 0.009 per minute, with acidosis below 7.0 in 80% beyond 20 minutes against 17% below it. That is why the bradycardia clock, not the moment a decision was written, is the one to record and to shorten.',
    src: ['lb-cordph21'],
  },
  {
    id: 'cord-4',
    topic: 'cord',
    stem: 'A cord prolapse occurs at 5 cm with the fetal head at -2 and a persistent bradycardia. The registrar suggests a vacuum delivery to save time. What is the correct response?',
    choices: [
      'Proceed, since the bradycardia justifies any route',
      'Proceed, but only after the bladder has been filled with 500 mL of saline',
      'Decline: an instrument needs full dilation; this is a category 1 cesarean',
      'Decline and await spontaneous full dilation with the hand in place',
      'Proceed with forceps instead, which are safer at 5 cm',
    ],
    answer: 2,
    why: 'An assisted vaginal birth requires full dilation, ruptured membranes, a known position and a head at or below the spines; at 5 cm the instrument has nothing to deliver through and the attempt injures both patients while the minutes that matter are lost. The correct route is an immediate cesarean with the presenting part still elevated. Forceps are no safer than a vacuum at 5 cm, bladder filling is for a wait or a transfer, and waiting for full dilation during a bradycardia is not an option.',
    src: ['lb-cordggc', 'lb-msdovd', 'lb-cord18'],
  },
  {
    id: 'cord-5',
    topic: 'cord',
    stem: 'Which single measure would prevent the largest share of cord prolapses?',
    choices: [
      'Continuous electronic fetal monitoring for every labor, whatever the risk',
      'Avoiding or stabilizing amniotomy when the presenting part is high',
      'Routine ultrasound for cord position before labor',
      'Elective cesarean for all breech presentations',
      'Antenatal corticosteroids in preterm labor',
    ],
    answer: 1,
    why: 'Up to half of cord prolapses follow an intervention, most often amniotomy with a high or unengaged presenting part, so deferring rupture, or performing it with a hand in place and the head stabilized, addresses the preventable half. Monitoring detects the event but does not prevent it, cord position on antenatal ultrasound does not predict prolapse reliably, breech accounts for a minority of cases, and steroids affect neonatal lung maturity rather than the cord.',
    src: ['lb-cord18', 'lb-cordggc'],
  },
  {
    id: 'cord-6',
    topic: 'cord',
    stem: 'A patient with a cord prolapse must be transferred from a midwifery unit to an obstetric theatre 15 minutes away. Besides elevating the presenting part, what should be done?',
    choices: [
      'Clamp the cord to prevent further fetal blood loss while she is being moved to theatre',
      'Place her in knee-chest for the journey',
      'Start an oxytocin infusion to shorten labor',
      'Attempt manual replacement of the cord before moving',
      'Instill 500 mL into the bladder, stop the oxytocin and give terbutaline 0.25 mg',
    ],
    answer: 4,
    why: 'Bladder filling with 500 mL is designed for exactly this situation, a long wait or a transfer, and it must be drained before delivery, which is why it is written down at the time. Stopping oxytocin and giving terbutaline 0.25 mg subcutaneously remove the contractions that squeeze the cord. Knee-chest is unsafe on a moving trolley, left lateral with the hips raised is used instead; clamping the cord would end the fetal circulation, oxytocin would worsen compression, and replacement provokes spasm.',
    src: ['lb-cord18', 'lb-cordggc', 'lb-cordrev21'],
  },
];
