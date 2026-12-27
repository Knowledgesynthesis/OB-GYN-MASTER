import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const ECLAMPSIA: Scenario = {
  id: 'eclampsia',
  title: 'The seizure at 2 am',
  board: 'Room 5, 34 weeks, headache since the evening, now fitting',
  where: 'Labor room 5',
  minutes: 75,
  level: 'core',
  brief:
    'G1, 34+2 weeks, admitted in the evening with a headache and a pressure of 158/104. You are called at 02:10: she is having a tonic-clonic seizure. Nobody has started magnesium. The fetal monitor is on.',
  causes: [
    { id: 'eclampsia', label: 'Eclampsia on preeclampsia with severe features', weight: 4 },
    { id: 'hellp', label: 'Eclampsia with HELLP', weight: 2 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: 118, sbp: 176, dbp: 116, rr: 22, spo2: 93, tempC: 37.0, gcsDrop: 2 },
      labs: { hb: 11.6, platelets: cause === 'hellp' ? 62 : 185, fibrinogen: 420, lactate: 2.2, ph: 7.3, glucose: 104, potassium: 4.2, creatinine: cause === 'hellp' ? 1.4 : 0.9, ast: cause === 'hellp' ? 240 : 36, anionGap: 12, drawnAt: -1 },
      fetus: { present: true, weeks: 34, reserve: 62, baseline: 150, variability: 'minimal', decel: 'prolonged', accels: false, ctx: 2, delivered: false },
      tone: 70,
      cervixCm: 1,
      station: -3,
    });
    s.flags.hypertensive = true;
    s.flags.seizing = true;
    s.flags.seizeStart = 0;
    s.flags.insult = 3;
    s.flags.examText = 'The cervix is long and closed.';
    s.flags.scanText = cause === 'hellp' ? 'A normal-sized fetus, normal fluid, and no free fluid around the liver.' : 'A normal-sized fetus with normal fluid.';
    log(s, 'She is fitting. The bed rails are up and the monitor shows a prolonged deceleration.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    // the seizure itself stops in 60 to 90 seconds
    if (F(s, 'seizing') && s.t >= 2) { s.flags.seizing = false; log(s, 'The seizure has stopped on its own after about 80 seconds. She is deeply drowsy.', 'patient'); }
    if (!F(s, 'seizing')) s.flags.insult = F(s, 'magOn') ? 0 : 1.2;

    // a second seizure if magnesium is not running by 20 minutes
    if (!F(s, 'magOn') && s.t === 20 && !F(s, 'secondFit')) {
      s.flags.secondFit = true; s.flags.seizing = true; s.flags.insult = 3;
      log(s, 'She fits again. Magnesium is still not running.', 'harm');
    }
    if (F(s, 'secondFit') && s.t === 23) s.flags.seizing = false;

    // pressure: severe range until treated, creeping back up between doses
    const treated = Number(s.flags.bpTreated ?? -99);
    if (s.t - treated > 25) { s.vitals.sbp = clamp(s.vitals.sbp + 3, 90, 230); s.vitals.dbp = clamp(s.vitals.dbp + 2, 50, 140); }
    if (s.vitals.sbp >= 160 && !F(s, 'warnStroke') && s.t > 25) { s.flags.warnStroke = true; log(s, 'The pressure has been in the severe range for 25 minutes now.', 'harm'); }

    // magnesium toxicity if the infusion runs with a poor urine output in HELLP
    if (cause === 'hellp' && F(s, 'magOn') && s.t > 45 && !F(s, 'magTox') && !F(s, 'calciumGiven')) {
      s.flags.magTox = true; s.vitals.rr = 9;
      log(s, 'Her reflexes are gone and she is breathing 9 times a minute. Creatinine was 1.4: the infusion needed to be 1 g an hour with levels.', 'harm');
    }
    if (F(s, 'magTox')) s.vitals.spo2 = clamp(s.vitals.spo2 - 2, 60, 100);

    if (cause === 'hellp' && s.t === 30 && !F(s, 'hellpSaid')) { s.flags.hellpSaid = true; log(s, 'She is holding her right upper abdomen.', 'patient'); }

    // birth
    const cs = Number(s.flags.cesareanStarted ?? NaN);
    if (!Number.isNaN(cs) && s.t >= cs + 10 && !s.fetus.delivered) s.flags.deliverNow = true;
    s.bleedRate = s.fetus.delivered && !F(s, 'oxytocinGiven') ? 12 : 0;
  },
  orders: ['call-help', 'left-tilt', 'vitals', 'ctg', 'mag-load', 'mag-rebolus', 'calcium', 'labetalol', 'hydralazine', 'nifedipine', 'methyldopa', 'diazepam',
    'oxygen', 'labs-pet', 'labs-cbc', 'type-cross', 'crystalloid', 'vaginal-exam', 'ultrasound', 'call-anes', 'call-or', 'call-nicu', 'cesarean', 'call-icu', 'ct'],
  benchmarks: () => [
    { key: 'left-tilt', label: 'Protect her: on her side, airway, nothing in the mouth', by: 2, why: 'Most seizures stop in 60 to 90 seconds. Her position and airway are what matter in that minute.', src: ['ht-pb222'] },
    { key: 'mag-load', label: 'Magnesium 4 to 6 g, then the infusion', by: 10, why: 'Magnesium is the anticonvulsant here. It beat diazepam (recurrent seizures 13.2% against 27.9%) and phenytoin (5.7% against 17.1%).', src: ['ht-eclampsia95', 'ht-pb222'] },
    { key: 'bpTreated', label: 'Treat the severe-range pressure', by: 30, why: 'Severe range for 15 minutes is treated within 30 to 60 minutes, to prevent a maternal stroke.', src: ['ht-pb222', 'ht-aafp24'] },
    { key: 'labs-pet', label: 'Send the preeclampsia bloods', by: 20, why: 'Platelets, creatinine and transaminases decide whether this is HELLP and whether an epidural is possible.', src: ['ht-hellp09'] },
    { key: 'cesarean', label: 'Plan the birth once she is stable', by: 60, why: 'Delivery follows stabilisation, whatever the gestation. A cesarean started during the seizure is a cesarean for the wrong reason.', src: ['ht-pb222'] },
  ],
  finish: (s, cause) => {
    const harmList: string[] = [];
    if (F(s, 'harmBenzo')) harmList.push('A benzodiazepine was used in place of magnesium.');
    if (F(s, 'harmMethyldopa')) harmList.push('Methyldopa was given for an acute severe pressure.');
    if (!F(s, 'magOn')) harmList.push('Magnesium never ran.');
    if (F(s, 'secondFit')) harmList.push('She had a second seizure while magnesium was still not up.');
    if (F(s, 'magTox') && !F(s, 'calciumGiven')) harmList.push('Magnesium toxicity went untreated: she needed calcium and a lower infusion rate.');
    if (Number(s.flags.bpTreated ?? 999) > 45) harmList.push('The severe-range pressure went untreated for most of the hour.');
    if (F(s, 'harmOxygen')) harmList.push('Oxygen was given with a normal saturation.');
    const alive = !(F(s, 'magTox') && !F(s, 'calciumGiven') && s.vitals.spo2 < 80);
    return {
      motherAlive: alive,
      motherHarm: harmList,
      babyAlive: s.fetus.delivered ? (s.fetus.cordPh ?? 7.2) > 6.85 : undefined,
      babyNote: s.fetus.delivered ? `Born at ${s.fetus.deliveredAt} minutes, cord pH ${s.fetus.cordPh}.` : 'Still undelivered at the end of the hour, which is reasonable if mother and tracing are stable.',
      reason: cause === 'hellp' ? 'This was eclampsia with HELLP: platelets 62, AST 240, creatinine 1.4.' : 'This was eclampsia on preeclampsia with severe features.',
    };
  },
  teaching: [
    'Magnesium cut eclampsia from 1.9% to 0.8% in MAGPIE (10,141 patients), about 91 treated to prevent one seizure.',
    'Warning symptoms come before 78 to 83% of seizures, and 20 to 38% have none of the classic signs.',
    'The fetal heart usually shows a prolonged deceleration during the seizure and recovers when the mother does. Resuscitate her, not the fetus.',
    'Image the head when the seizure is focal, when fits recur on magnesium, when she does not wake, or when the first fit starts more than 48 to 72 hours after birth.',
  ],
  src: ['ht-pb222', 'ht-magpie', 'ht-eclampsia95', 'ht-hellp09', 'ht-mglabel', 'ht-aafp24', 'ht-easterling19'],
};
