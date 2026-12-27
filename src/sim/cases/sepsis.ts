import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const SEPSIS: Scenario = {
  id: 'sepsis',
  title: 'Fever on the second day',
  board: 'Ward bed 7, day 2 after a cesarean, hot and fast',
  where: 'Postnatal ward',
  minutes: 90,
  level: 'hard',
  brief:
    'P1, 36 hours after a cesarean in labor with ruptured membranes for 20 hours. The night staff recorded a temperature of 38.4 C and a pulse of 118 and gave paracetamol. It is now 07:00, she looks unwell, and the pulse is still up.',
  causes: [
    { id: 'endometritis', label: 'Endometritis', weight: 3 },
    { id: 'gas', label: 'Invasive group A streptococcus', weight: 2 },
    { id: 'pyelo', label: 'Pyelonephritis', weight: 2 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: 122, sbp: cause === 'gas' ? 92 : 104, dbp: cause === 'gas' ? 54 : 62, rr: 26, spo2: 95, tempC: 38.6, gcsDrop: 0 },
      labs: { hb: 9.8, platelets: cause === 'gas' ? 96 : 240, fibrinogen: 520, lactate: cause === 'gas' ? 3.6 : 2.3, ph: 7.34, glucose: 110, potassium: 4.0, creatinine: cause === 'gas' ? 1.5 : 0.9, ast: 30, anionGap: 12, drawnAt: -1 },
      tone: 70,
    });
    s.flags.postpartum = true;
    s.flags.feverDrive = true;
    s.flags.weightKg = 78;
    s.flags.scanText = cause === 'endometritis'
      ? 'Some echogenic material in the cavity; no abscess and no free fluid.'
      : cause === 'pyelo' ? 'A normal cavity. The right kidney is swollen with no stone seen.' : 'A normal cavity. Nothing to drain.';
    s.flags.examText = cause === 'endometritis'
      ? 'The uterus is very tender and the lochia smells.'
      : cause === 'gas' ? 'She is in severe pain but the abdomen is soft, and she has vomited twice.' : 'Her right loin is tender; the uterus is not.';
    log(s, 'She says she feels worse than yesterday.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    const abx = Number(s.flags.abx ?? NaN);
    const treated = !Number.isNaN(abx) && s.t > abx + 20;
    const sourceOut = cause === 'endometritis' ? F(s, 'explored') || F(s, 'manual-removal-done') : true;
    const clinda = F(s, 'clinda');
    const worsen = cause === 'gas' ? (clinda && treated ? -1.6 : 1.5) : treated && sourceOut ? -1.2 : 0.7;
    s.labs.lactate = clamp(s.labs.lactate + worsen * 0.08, 0.6, 14);
    s.vitals.hr = clamp(s.vitals.hr + worsen * 0.5, 60, 180);
    if (worsen > 0) { s.vitals.sbp = clamp(s.vitals.sbp - worsen * 0.7, 55, 160); s.vitals.dbp = clamp(s.vitals.dbp - worsen * 0.4, 30, 100); }
    else { s.vitals.sbp = clamp(s.vitals.sbp + 0.9, 55, 160); s.vitals.dbp = clamp(s.vitals.dbp + 0.5, 30, 100); s.flags.feverDrive = false; s.vitals.tempC = clamp(s.vitals.tempC - 0.02, 36.4, 41); }
    if (s.given.crystalloid > 0 && s.t < 40) { s.vitals.sbp = clamp(s.vitals.sbp + 0.6, 55, 160); }
    if (F(s, 'pressor')) s.vitals.sbp = clamp(s.vitals.sbp + 0.8, 55, 170);
    const mapNow = (s.vitals.sbp + 2 * s.vitals.dbp) / 3;
    if (mapNow < 65 && !F(s, 'saidMap')) { s.flags.saidMap = true; log(s, 'Her mean pressure is below 65 after a litre of fluid.', 'harm'); }
    if (cause === 'gas' && s.t === 15 && !F(s, 'gasClue')) { s.flags.gasClue = true; log(s, 'The pain is out of proportion to what you can feel, and there is a fine rash on her trunk.', 'patient'); }
    if (cause === 'pyelo' && s.t === 12 && !F(s, 'pyeloClue')) { s.flags.pyeloClue = true; log(s, 'She says it burns when she passes urine and her back hurts.', 'patient'); }
    s.bleedRate = 0;
  },
  orders: ['call-help', 'vitals', 'lactate', 'labs-cbc', 'ultrasound', 'vaginal-exam', 'crystalloid', 'abx-sepsis', 'abx-iai', 'clinda-add', 'norepi',
    'explore-uterus', 'laparotomy', 'call-icu', 'call-anes', 'oxygen', 'type-cross', 'ct', 'qbl'],
  benchmarks: () => [
    { key: 'lactate', label: 'Cultures and lactate', by: 10, why: 'Cultures first, but never hold the antibiotic for them. Do not draw lactate within an hour of birth or in the second stage: labor raises it.', src: ['pp-smfm67', 'pp-cmqcc25'] },
    { key: 'abx', label: 'Antibiotics within the hour', by: 30, why: 'Each hour of delay to the three-hour bundle carried an odds ratio of 1.04 for death in 49,331 patients.', src: ['sim-seymour17', 'pp-smfm67'] },
    { key: 'crystalloid', label: 'Balanced crystalloid, 1 to 2 L', by: 20, why: 'Then to 30 mL/kg of ideal weight within 3 hours if pressure or lactate stay bad, listening to the chest after each 500 mL.', src: ['pp-cmqcc25'] },
    { key: 'norepi', label: 'Norepinephrine if the mean pressure stays under 65', by: 60, why: 'Peripheral line if that is what there is. Waiting for central access is lost time.', src: ['pp-smfm67'] },
    { key: 'source', label: 'Find and treat the source', by: 60, why: 'Empty the uterus if tissue remains; drain an abscess; in group A streptococcus add clindamycin, which blocks toxin.', src: ['pp-gas13', 'pp-bcmsepsis26'] },
  ],
  finish: (s, cause) => {
    const harmList: string[] = [];
    const abx = Number(s.flags.abx ?? NaN);
    if (Number.isNaN(abx)) harmList.push('No antibiotics were given.');
    else if (abx > 60) harmList.push(`Antibiotics took ${abx} minutes.`);
    if (cause === 'gas' && !F(s, 'clinda')) harmList.push('No clindamycin: in group A streptococcus it blocks toxin production.');
    if (s.labs.lactate > 4) harmList.push('Her lactate was still above 4 mmol/L at the end.');
    if (F(s, 'harmCt')) harmList.push('A CT was done before she was resuscitated.');
    const alive = s.vitals.sbp > 70 && s.labs.lactate < 8;
    return {
      motherAlive: alive,
      motherHarm: harmList,
      reason: cause === 'gas'
        ? 'Invasive group A streptococcus: severe pain with a soft abdomen, vomiting, a rash and few local signs. The attack rate is about 20 times higher after birth.'
        : cause === 'pyelo' ? 'Pyelonephritis: loin pain and burning, with a uterus that was not tender.' : 'Endometritis: a tender uterus and foul lochia after a cesarean in labor.',
    };
  },
  teaching: [
    'CMQCC screen, 20 weeks to 72 hours after birth: two of temperature below 36.0 or at least 38.0 C, pulse over 110, breathing over 24, white cells over 15,000, under 4,000 or more than 10% bands. Then any one organ sign makes it sepsis.',
    'Fever past 48 to 72 hours of the right antibiotics means an abscess, an infected hematoma, septic pelvic thrombophlebitis or a resistant organism.',
    'Endometritis today: about 1% after vaginal birth, 3% after a scheduled cesarean, 5 to 10% after one in labor. Clindamycin with gentamicin failed less often than penicillins (RR 0.65).',
    'Azithromycin added to cefazolin for a cesarean in labor cut infection from 12.0% to 6.1%.',
  ],
  src: ['pp-cmqcc25', 'pp-smfm67', 'pp-bcmendo', 'pp-gas13', 'pp-cochrane15', 'pp-csoap16', 'sim-seymour17'],
};
