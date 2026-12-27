import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

/** Hemostasis reached? Each cause has its own answer. */
function controlled(s: SimState, cause: string) {
  if (F(s, 'laparotomy')) return true;
  switch (cause) {
    case 'atony': return s.tone >= 75 || F(s, 'balloon') || F(s, 'vacDevice');
    case 'retained': return F(s, 'placentaOut') && s.tone >= 60;
    case 'trauma': return F(s, 'repaired');
    case 'inversion': return F(s, 'replaced') && s.tone >= 60;
    default: return false;
  }
}

export const PPH: Scenario = {
  id: 'pph',
  title: 'The bleeding after birth',
  board: 'Room 2, 15 minutes after a vaginal birth, the drape is filling',
  where: 'Labor room 2',
  minutes: 60,
  level: 'core',
  brief:
    'G4 P4, 72 kg, born 15 minutes ago after a long induction, baby 4,180 g. The midwife calls you: the drape is filling and she looks grey. Oxytocin 10 IU went in with the birth. The cause is not written anywhere. Find it and stop the bleeding.',
  causes: [
    { id: 'atony', label: 'Uterine atony', weight: 4 },
    { id: 'trauma', label: 'A high vaginal tear', weight: 2 },
    { id: 'retained', label: 'Retained placental tissue', weight: 2 },
    { id: 'inversion', label: 'Uterine inversion', weight: 1 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: 104, sbp: 112, dbp: 68, rr: 20, spo2: 98, tempC: 37.1, gcsDrop: 0 },
      labs: { hb: 10.4, platelets: 210, fibrinogen: 430, lactate: 1.8, ph: 7.38, glucose: 96, potassium: 4.0, creatinine: 0.6, ast: 20, anionGap: 10, drawnAt: -1 },
      loss: 650,
      tone: cause === 'atony' ? 25 : cause === 'retained' ? 40 : cause === 'inversion' ? 10 : 85,
    });
    s.flags.weightKg = 72;
    s.flags.postpartum = true;
    s.flags.scanText = cause === 'retained'
      ? 'The cavity holds an echogenic mass with flow in it: tissue is left behind.'
      : cause === 'inversion'
        ? 'No fundus where it should be: the uterus is inside out.'
        : 'An empty cavity and no free fluid.';
    s.flags.examText = cause === 'trauma'
      ? 'Bright red blood runs past a firm uterus.'
      : cause === 'inversion'
        ? 'A dark mass fills the vagina and the placenta is still attached to it.'
        : '';
    log(s, 'The drape is filling. She says she feels cold.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    const done = controlled(s, cause);
    let rate = 0;
    if (!done) {
      if (cause === 'atony') rate = clamp((70 - s.tone) * 1.9, 10, 150);
      if (cause === 'retained') rate = clamp((70 - s.tone) * 1.1 + 28, 20, 120);
      if (cause === 'trauma') rate = 62;
      if (cause === 'inversion') rate = 70;
      if (F(s, 'bimanual')) rate *= 0.45;
      if (F(s, 'txa')) rate *= 0.85;
      if (F(s, 'balloon') || F(s, 'vacDevice')) rate *= 0.15;
    }
    s.bleedRate = rate;
    // atony slides back between drugs; the others do not respond to drugs at all
    if (cause === 'atony' && !F(s, 'bimanual')) s.tone = clamp(s.tone - 1.2, 0, 100);
    if (cause === 'trauma' && !F(s, 'repaired')) s.tone = clamp(s.tone + 1, 0, 100);
    if (cause === 'inversion' && F(s, 'oxytocinGiven') && !F(s, 'replaced') && !F(s, 'warnedInv')) {
      s.flags.warnedInv = true;
      log(s, 'A uterotonic onto an inverted uterus tightens the ring around it and makes it harder to put back.', 'harm');
      s.flags.harmInversionDrug = true;
    }
    if (cause === 'trauma' && s.t === 8 && !F(s, 'inspected')) log(s, 'The uterus is firm under your hand, and the blood keeps coming.', 'patient');
    if (cause === 'retained' && s.t === 10 && !F(s, 'placentaOut')) log(s, 'The uterus firms, softens, firms again. The bleeding never quite stops.', 'patient');
    if (done && !F(s, 'announced')) { s.flags.announced = true; log(s, 'The bleeding has stopped.', 'good'); }
    if (s.loss > 1500 && !F(s, 'said1500')) { s.flags.said1500 = true; log(s, 'The weighed loss has passed 1,500 mL.', 'patient'); }
    if (s.vitals.gcsDrop > 0 && !F(s, 'saidDrowsy')) { s.flags.saidDrowsy = true; log(s, 'She is drowsy and hard to rouse.', 'patient'); }
  },
  orders: ['call-help', 'call-hemorrhage', 'call-anes', 'call-or', 'vitals', 'qbl', 'fundus', 'inspect', 'explore-uterus', 'ultrasound', 'labs-cbc', 'type-cross',
    'massage', 'bimanual', 'catheter', 'oxytocin', 'txa', 'methyl', 'carboprost', 'miso', 'crystalloid', 'rbc2', 'mtp', 'cryo', 'calcium-tx',
    'manual-removal', 'repair', 'replace-uterus', 'relaxant', 'balloon', 'vacuum-device', 'laparotomy', 'oxygen', 'ct', 'call-icu'],
  benchmarks: (cause) => [
    { key: 'call-help', label: 'Call for help', by: 2, why: 'A bleed needs hands: one to massage, one to draw up, one to write times.', src: ['pl-emotive23'] },
    { key: 'qbl', label: 'Weigh the loss', by: 5, why: 'Visual estimates run 33 to 50% low, and the first litre hides behind a normal pressure.', src: ['pl-qbl', 'pl-aafp17'] },
    { key: 'oxytocin', label: 'Oxytocin and massage', by: 4, why: 'The first uterotonic goes in while you look for the cause.', src: ['pl-who25'] },
    { key: 'txa', label: 'Tranexamic acid 1 g', by: 10, why: 'The benefit falls about 10% for every 15 minutes of delay and is gone by 3 hours.', src: ['sim-txadelay', 'pl-woman17'] },
    { key: 'causeFound', label: 'Name the cause', by: 15, why: 'Tone, trauma, tissue, thrombin. A firm uterus that keeps bleeding is not atony.', src: ['pl-causes25'] },
    { key: 'definitive', label: 'Stop the bleeding at its source', by: 30,
      why: cause === 'atony' ? 'Drugs, then a balloon or vacuum device, then theatre.' : cause === 'trauma' ? 'A tear is repaired, not treated with uterotonics.' : cause === 'retained' ? 'Tissue left behind has to come out by hand.' : 'An inverted uterus goes back before any uterotonic.',
      src: ['pl-stages'] },
  ],
  finish: (s, cause) => {
    const stopped = controlled(s, cause);
    const motherHarm: string[] = [];
    if (s.loss > 2500) motherHarm.push('She needed a massive transfusion.');
    if (F(s, 'laparotomy')) motherHarm.push('It ended in theatre; her uterus may not have been saved.');
    if (F(s, 'harmMethyl')) motherHarm.push('Methylergonovine was given despite a high pressure.');
    if (F(s, 'harmCarboprost')) motherHarm.push('Carboprost was given in asthma.');
    if (F(s, 'harmInversionDrug')) motherHarm.push('A uterotonic went in before the uterus was replaced.');
    if (s.labs.fibrinogen < 200) motherHarm.push('Fibrinogen fell below 200 mg/dL and was not replaced in time.');
    const alive = stopped && s.loss < 5000;
    return {
      motherAlive: alive,
      motherHarm,
      reason: alive
        ? `Bleeding stopped at ${Math.round(s.loss)} mL. ${cause === 'atony' ? 'Atony' : cause === 'trauma' ? 'A high vaginal tear' : cause === 'retained' ? 'Retained tissue' : 'An inverted uterus'} was the cause.`
        : `The bleeding was never controlled: ${Math.round(s.loss)} mL lost.`,
    };
  },
  teaching: [
    'Tone 70.6%, trauma 16.9%, tissue 16.4%, thrombin 2.7%: the sum passes 100 because 7.8% have more than one cause.',
    'US definition: 1,000 mL or more in total, or any loss with signs of hypovolemia, within 24 hours, by any route.',
    'Shock index (pulse divided by systolic) of 0.9 or more caught every intensive care admission in one cohort; 1.7 or more is an emergency.',
    'Fibrinogen runs 400 to 600 mg/dL late in pregnancy. A "normal" 250 is a warning, and 200 or less predicted severe hemorrhage in every patient in the study that set the number.',
  ],
  src: ['pl-who25', 'pl-aafp17', 'pl-causes25', 'pl-emotive23', 'pl-woman17', 'pl-stages', 'pl-collins19', 'pl-qbl', 'pl-inversion24', 'sim-txadelay'],
};
