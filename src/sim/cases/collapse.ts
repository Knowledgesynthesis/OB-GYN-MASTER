import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const COLLAPSE: Scenario = {
  id: 'collapse',
  title: 'Collapse in the room',
  board: 'Room 6, 38 weeks, sudden collapse in labor',
  where: 'Labor room 6',
  minutes: 30,
  level: 'hard',
  brief:
    'G3 P2, 38+4, 9 cm, epidural topped up ten minutes ago for pain. She says she feels strange, then becomes unresponsive. The fetal monitor is still on and the fundus is above the navel. Magnesium is running for a blood pressure earlier in the day.',
  causes: [
    { id: 'afe', label: 'Amniotic fluid embolism', weight: 3 },
    { id: 'last', label: 'Local anesthetic systemic toxicity after the top-up', weight: 2 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: 140, sbp: 62, dbp: 34, rr: 6, spo2: 78, tempC: 36.8, gcsDrop: 2 },
      labs: { hb: 11.4, platelets: 180, fibrinogen: cause === 'afe' ? 180 : 420, lactate: 4.0, ph: 7.1, glucose: 104, potassium: 4.2, creatinine: 0.8, ast: 28, anionGap: 14, drawnAt: -1 },
      fetus: { present: true, weeks: 38, reserve: 60, baseline: 80, variability: 'absent', decel: 'bradycardia', accels: false, ctx: 3, delivered: false },
      cervixCm: 9,
      station: 0,
    });
    s.flags.magOn = true;
    s.flags.lastToxicity = cause === 'last';
    s.flags.insult = 3.5;
    s.flags.weightKg = 74;
    s.flags.arrest = true;
    s.flags.arrestAt = 0;
    log(s, cause === 'last' ? 'She said her mouth tasted of metal and her ears were ringing, then she seized and lost her pulse.' : 'She gasped, said she could not breathe, and lost her pulse.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    const cpr = F(s, 'cpr');
    const lud = F(s, 'lud');
    const quality = (cpr ? 1 : 0) + (lud ? 0.5 : 0) + (F(s, 'airway') ? 0.4 : 0) + (F(s, 'ivAbove') ? 0.3 : 0) + (F(s, 'defib') ? 0.2 : 0);
    const hyst = Number(s.flags.hysterotomy ?? NaN);
    if (!Number.isNaN(hyst) && s.t >= hyst + 2 && !s.fetus.delivered) {
      s.flags.deliverNow = true;
      s.flags.emptyUterus = true;
      log(s, 'The uterus is empty: venous return improves and compressions bite.', 'good');
    }
    const specific = cause === 'last'
      ? (F(s, 'lipid') ? 1.6 : 0) + (F(s, 'epiLow') ? 0.5 : 0) - (F(s, 'harmEpi') ? 0.6 : 0) - (F(s, 'harmLido') ? 0.8 : 0)
      : (s.given.rbc + s.given.ffp > 2 ? 0.8 : 0) + (F(s, 'cryoGiven') || s.given.cryo > 0 ? 0.5 : 0) + (F(s, 'epiGiven') ? 0.4 : 0);
    const chance = quality + specific + (F(s, 'emptyUterus') ? 1.2 : 0) + (F(s, 'calciumGiven') ? 0.2 : 0);
    s.flags.roscScore = clamp((Number(s.flags.roscScore) || 0) + chance - 0.5, 0, 20);
    if (!F(s, 'rosc') && Number(s.flags.roscScore) > 10) {
      s.flags.rosc = true; s.flags.arrest = false;
      s.vitals.hr = 118; s.vitals.sbp = 92; s.vitals.dbp = 54; s.vitals.spo2 = 94; s.vitals.rr = 14;
      log(s, 'There is a pulse. She is breathing over the bag.', 'good');
    }
    if (F(s, 'arrest')) {
      s.vitals.sbp = cpr ? 58 : 0; s.vitals.dbp = cpr ? 30 : 0; s.vitals.spo2 = clamp(F(s, 'airway') ? 86 : 70, 40, 100);
      s.flags.insult = 4;
    } else s.flags.insult = 0.4;
    if (cause === 'afe') {
      s.labs.fibrinogen = clamp(s.labs.fibrinogen - 4 + (s.given.cryo > 0 ? 6 : 0) + (s.given.ffp > 0 ? 2 : 0), 40, 700);
      s.bleedRate = s.fetus.delivered ? 70 : 20;
      if (s.labs.fibrinogen < 150 && !F(s, 'saidDic')) { s.flags.saidDic = true; log(s, 'Blood oozes from the cannula sites: the clotting has gone.', 'harm'); }
    }
    if (s.t === 4 && !s.fetus.delivered && !F(s, 'hysterotomy') && !F(s, 'rosc')) log(s, 'Four minutes without a pulse. The uterus is above the navel.', 'harm');
    if (s.t === 2 && !F(s, 'cpr')) log(s, 'Nobody is compressing her chest.', 'harm');
  },
  orders: ['call-code', 'cpr', 'lud', 'airway', 'defib', 'iv-above', 'stop-mag', 'detach-monitors', 'epi-code', 'epi-low', 'lipid', 'avoid-lido',
    'hysterotomy', 'call-hemorrhage', 'mtp', 'cryo', 'crystalloid', 'call-icu', 'call-nicu', 'vitals', 'left-tilt', 'oxytocin', 'qbl'],
  benchmarks: (cause) => [
    { key: 'cpr', label: 'Compressions, hands in the usual place', by: 1, why: 'High-quality compressions with continuous left uterine displacement, no tilt of the body.', src: ['sim-aha25'] },
    { key: 'call-code', label: 'Call the arrest team for a pregnant patient', by: 1, why: 'Obstetrics, anesthesia, neonatology and the arrest team, all at once.', src: ['sim-aha25'] },
    { key: 'prep', label: 'Airway early, line above the diaphragm, magnesium off with calcium, monitors off', by: 5, why: 'The 2025 algorithm lists these four as what makes a maternal arrest different.', src: ['sim-aha25'] },
    { key: 'hysterotomy', label: 'Resuscitative hysterotomy if there is no pulse', by: 4, why: 'Aim to have the baby out by 5 minutes. In the UK CAPS study collapse-to-birth was a median of 3 minutes in survivors and 12 in those who died.', src: ['sim-aha25', 'sim-caps17'] },
    { key: cause === 'last' ? 'lipid' : 'mtp', label: cause === 'last' ? 'Lipid emulsion 20%' : 'Massive transfusion for the coagulopathy', by: 8,
      why: cause === 'last'
        ? '1.5 mL/kg over 2 to 3 minutes, then an infusion; epinephrine boluses of 1 mcg/kg or less; no lidocaine, vasopressin, calcium channel blocker or beta blocker.'
        : 'Amniotic fluid embolism takes the clotting with it: start the massive transfusion protocol early and replace fibrinogen.',
      src: cause === 'last' ? ['sim-asra20'] : ['pl-smfm9', 'pl-clark16'] },
  ],
  finish: (s, cause) => {
    const harmList: string[] = [];
    if (!F(s, 'cpr')) harmList.push('Compressions were never started.');
    if (!F(s, 'lud')) harmList.push('The uterus was never displaced off the vena cava.');
    if (F(s, 'harmEpi')) harmList.push('A full arrest dose of epinephrine was used in local anesthetic toxicity.');
    if (F(s, 'harmLido')) harmList.push('Lidocaine was given for the arrhythmia.');
    const hyst = Number(s.flags.hysterotomy ?? NaN);
    if (Number.isNaN(hyst) && !F(s, 'rosc')) harmList.push('No resuscitative hysterotomy, with the uterus above the navel.');
    else if (!Number.isNaN(hyst) && hyst > 6) harmList.push(`The hysterotomy was started at ${hyst} minutes.`);
    return {
      motherAlive: F(s, 'rosc'),
      motherHarm: harmList,
      babyAlive: s.fetus.delivered ? (s.fetus.cordPh ?? 7) > 6.7 : false,
      babyNote: s.fetus.delivered ? `Born at ${s.fetus.deliveredAt} minutes, cord pH ${s.fetus.cordPh}, resuscitated by the newborn team.` : 'Never delivered.',
      reason: cause === 'last'
        ? 'Local anesthetic systemic toxicity: metallic taste and tinnitus, then a seizure and arrest soon after a top-up. Lipid emulsion, small epinephrine doses, long CPR.'
        : 'Amniotic fluid embolism: sudden hypoxia and collapse in labor, then coagulopathy, with no fever and no test that confirms it.',
    };
  },
  teaching: [
    'Cardiac arrest in pregnancy in the UK is about 1 in 36,000 maternities, and a quarter of cases followed obstetric anesthesia.',
    'Resuscitative hysterotomy is done where she lies, for the mother as much as the baby: emptying the uterus restores venous return.',
    'In 94 reported arrests before delivery, 54.3% of mothers survived to discharge, and delivery within 10 minutes of arrest was associated with better maternal outcome.',
    'Amniotic fluid embolism is a clinical diagnosis. The right heart fails first; spare the fluids and start blood products early.',
  ],
  src: ['sim-aha25', 'sim-caps17', 'sim-einav12', 'sim-asra20', 'pl-smfm9', 'pl-clark16'],
};
