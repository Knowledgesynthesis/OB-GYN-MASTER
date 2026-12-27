import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const ECTOPIC: Scenario = {
  id: 'ectopic',
  title: 'Collapse in the emergency department',
  board: 'ED bay 2, 7 weeks by dates, pain and a faint',
  where: 'Emergency department',
  minutes: 60,
  level: 'core',
  brief:
    'A 27-year-old, 62 kg, last period 7 weeks ago, left-sided pain since yesterday and a faint in the waiting room. Pulse 108, pressure 104/62. The urine pregnancy test is positive. No scan yet.',
  causes: [
    { id: 'ruptured', label: 'Ruptured tubal ectopic with hemoperitoneum', weight: 3 },
    { id: 'stable', label: 'Unruptured tubal ectopic, stable', weight: 3 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: cause === 'ruptured' ? 116 : 96, sbp: cause === 'ruptured' ? 98 : 116, dbp: 60, rr: 20, spo2: 99, tempC: 36.7, gcsDrop: 0 },
      labs: { hb: 11.2, platelets: 250, fibrinogen: 320, lactate: 1.6, ph: 7.38, glucose: 88, potassium: 4.1, creatinine: 0.7, ast: 18, anionGap: 10, drawnAt: -1 },
      loss: cause === 'ruptured' ? 700 : 0,
      tone: 0,
    });
    s.flags.weightKg = 62;
    s.flags.ruptured = cause === 'ruptured';
    s.flags.pain = true;
    s.flags.scanText = cause === 'ruptured'
      ? 'An empty uterus, a 3.4 cm left adnexal mass, and free fluid up to the liver.'
      : 'An empty uterus and a 2.5 cm left adnexal mass with no cardiac activity. No free fluid.';
    s.flags.examText = cause === 'ruptured' ? 'Her abdomen is rigid and she cannot bear you to press.' : 'Left adnexal tenderness, no rebound.';
    log(s, 'She is pale and says the pain is in her shoulder now too.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    if (cause === 'ruptured' && !F(s, 'surgeryDone')) s.bleedRate = clamp(28 + s.t * 0.6, 25, 90);
    else s.bleedRate = 0;
    if (F(s, 'surgeryDone')) s.bleedRate = 0;
    if (cause === 'ruptured' && s.t === 12 && !F(s, 'scanned') && !F(s, 'slow')) {
      s.flags.slow = true; log(s, 'Her pressure is drifting down while she waits for an investigation.', 'harm');
    }
    if (F(s, 'harmCt')) s.bleedRate += 10;
  },
  orders: ['call-help', 'vitals', 'ultrasound', 'labs-cbc', 'type-cross', 'crystalloid', 'rbc2', 'mtp', 'call-anes', 'call-or', 'salpingectomy', 'mtx', 'anti-d', 'ct', 'to-or', 'qbl', 'call-icu'],
  benchmarks: (cause) => [
    { key: 'ultrasound', label: 'Bedside ultrasound with the pregnancy test', by: 8, why: 'Do not withhold the scan because hCG is below a discriminatory level: the 99% level for a sac is 3,510, not 1,500.', src: ['ea-dc99', 'ea-acepnow'] },
    { key: 'type-cross', label: 'Crossmatch and two lines', by: 10, why: 'A ruptured ectopic caused 2.7% of US pregnancy-related deaths in 2011 to 2013.', src: ['ea-pb193'] },
    { key: cause === 'ruptured' ? 'salpingectomy' : 'mtx', label: cause === 'ruptured' ? 'To theatre' : 'Methotrexate with follow-up booked', by: cause === 'ruptured' ? 30 : 45,
      why: cause === 'ruptured' ? 'An unstable patient with free fluid goes to theatre, not to a scanner or a drug.' : 'Stable, hCG under 5,000, mass under 3.5 to 4 cm, no cardiac activity, and able to come back: 50 mg/m² with day 4 and day 7 levels.', src: ['ea-pb193', 'ea-lipscomb'] },
    { key: 'anti-d', label: 'Rh immune globulin if she is Rh negative', by: 50, why: 'Bleeding in early pregnancy in an Rh negative patient.', src: ['ea-pb193'] },
  ],
  finish: (s, cause) => {
    const harmList: string[] = [];
    if (F(s, 'harmMtx')) harmList.push('Methotrexate was given to a patient who was bleeding into her abdomen.');
    if (F(s, 'harmCt')) harmList.push('A CT was done instead of a bedside scan.');
    if (cause === 'ruptured' && !F(s, 'surgeryDone')) harmList.push('She never reached theatre.');
    const alive = cause === 'stable' || (F(s, 'surgeryDone') && s.loss < 3500);
    return {
      motherAlive: alive,
      motherHarm: harmList,
      reason: cause === 'ruptured'
        ? `Ruptured tubal ectopic. Total loss ${Math.round(s.loss)} mL.`
        : 'An unruptured tubal ectopic that met the criteria for methotrexate.',
    };
  },
  teaching: [
    'Success of a single methotrexate dose by starting hCG: under 1,000, 98%; 2,000 to 4,999, 96%; 5,000 to 9,999, 85%; 10,000 or more, 81%.',
    'ESEP: natural pregnancy by 3 years was 60.7% after salpingotomy and 56.2% after salpingectomy, and persistent trophoblast 7% against under 1%.',
    'Risk factors with their size: one previous ectopic OR 3.0, two or more OR 11.2, previous pelvic infection OR 3.4, heavy smoking OR 3.9.',
    'Rupture turns the picture into spreading pain, shoulder-tip pain, fainting and a rigid abdomen. A normal pulse does not exclude bleeding in a young patient.',
  ],
  src: ['ea-pb193', 'ea-aafp20', 'ea-lipscomb', 'ea-esep', 'ea-dc99', 'ea-acepnow'],
};
