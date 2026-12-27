import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const ABRUPTION: Scenario = {
  id: 'abruption',
  title: 'Bleeding at 33 weeks',
  board: 'Triage, 33 weeks, bleeding and constant pain',
  where: 'Triage bay 3',
  minutes: 70,
  level: 'hard',
  brief:
    'G2 P1, 33+1, arrives with vaginal bleeding that started an hour ago. She is 68 kg, her pressure at booking ran high, and she smokes. She is holding her abdomen. No scan has been done in this pregnancy since 20 weeks, and no one has examined her yet.',
  causes: [
    { id: 'abruption', label: 'Placental abruption, partly concealed', weight: 4 },
    { id: 'previa', label: 'Placenta previa', weight: 2 },
    { id: 'vasa', label: 'Ruptured vasa previa', weight: 1 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: cause === 'abruption' ? 112 : 96, sbp: cause === 'abruption' ? 128 : 118, dbp: 80, rr: 20, spo2: 98, tempC: 36.8, gcsDrop: 0 },
      labs: { hb: 10.8, platelets: 190, fibrinogen: cause === 'abruption' ? 260 : 450, lactate: 1.9, ph: 7.37, glucose: 98, potassium: 4.0, creatinine: 0.8, ast: 26, anionGap: 11, drawnAt: -1 },
      fetus: { present: true, weeks: 33, reserve: cause === 'vasa' ? 55 : cause === 'abruption' ? 70 : 92, baseline: 150, variability: 'minimal', decel: cause === 'previa' ? 'none' : 'late', accels: false, ctx: cause === 'abruption' ? 6 : 1, delivered: false },
      loss: 300,
      tone: cause === 'abruption' ? 95 : 60,
    });
    s.flags.weightKg = 68;
    s.flags.rhNegative = true;
    s.flags.placentaFailing = cause === 'abruption';
    s.flags.insult = cause === 'vasa' ? 2.2 : cause === 'abruption' ? 1.1 : 0;
    s.flags.scanText = cause === 'previa'
      ? 'The placenta covers the internal os. No retroplacental clot.'
      : cause === 'vasa'
        ? 'The placenta is fundal with a second lobe, and colour Doppler shows a vessel running across the os.'
        : 'A normally sited placenta. No clot is seen, which does not exclude an abruption: the scan finds about a quarter of them.';
    s.flags.examText = 'Blood at the introitus.';
    log(s, cause === 'abruption' ? 'The uterus is hard and tender and does not relax between tightenings.' : 'Bright red bleeding, and she says the pain is mild.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    const delivered = s.fetus.delivered;
    if (cause === 'abruption') {
      s.bleedRate = delivered ? (F(s, 'oxytocinGiven') ? 18 : 55) : clamp(26 + s.t * 0.5, 20, 90);
      s.flags.insult = delivered ? 0 : 1.1 + s.t * 0.02;
      s.labs.fibrinogen = clamp(s.labs.fibrinogen - 3.2 + (s.given.cryo > 0 ? 2 : 0), 40, 700);
      if (s.labs.fibrinogen < 200 && !F(s, 'saidFib')) { s.flags.saidFib = true; log(s, 'Blood in the tube is not clotting well.', 'harm'); }
    } else if (cause === 'previa') {
      s.bleedRate = delivered ? 20 : F(s, 'harmDigital') ? 110 : 22;
      s.flags.insult = 0.1;
    } else {
      s.bleedRate = delivered ? 16 : 10; // the blood is the fetus's, not hers
      s.flags.insult = delivered ? 0 : 2.4;
      if (s.t === 6 && !F(s, 'saidSin')) { s.flags.saidSin = true; log(s, 'The tracing takes on a smooth sine-wave shape at about 4 cycles a minute.', 'harm'); }
    }
    if (F(s, 'vaginal-exam-done') && !F(s, 'scanned') && !F(s, 'harmDigital')) {
      s.flags.harmDigital = true;
      log(s, 'A digital examination before the scan: if this is a previa, the finger can start a torrent.', 'harm');
    }
    const cs = Number(s.flags.cesareanStarted ?? NaN);
    if (!Number.isNaN(cs) && s.t >= cs + 10 && !s.fetus.delivered) s.flags.deliverNow = true;
    if (s.t === 25 && !s.fetus.delivered && !F(s, 'steroidsAsked')) {
      s.flags.steroidsAsked = true;
      log(s, 'She is 33 weeks: steroids and magnesium matter, but only if there is time.', 'team');
    }
  },
  orders: ['call-help', 'vitals', 'ultrasound', 'vaginal-exam', 'ctg', 'labs-cbc', 'type-cross', 'crystalloid', 'rbc2', 'mtp', 'cryo', 'calcium-tx', 'txa',
    'anti-d', 'mag-load', 'call-anes', 'call-or', 'call-nicu', 'cesarean', 'oxytocin', 'qbl', 'call-icu', 'oxygen', 'ct'],
  benchmarks: (cause) => [
    { key: 'ultrasound', label: 'Scan before any finger', by: 8, why: 'After 20 weeks nobody puts a finger in the cervix until a scan has excluded previa. A speculum and a transvaginal probe are safe.', src: ['pl-merckprevia'] },
    { key: 'labs-cbc', label: 'Count, clotting and fibrinogen', by: 10, why: 'Abruption is the commonest cause of disseminated intravascular coagulation in pregnancy, and fibrinogen is the number that predicts severity.', src: ['pl-collins19', 'pl-brandt23'] },
    { key: 'type-cross', label: 'Crossmatch', by: 10, why: 'Concealed loss can be litres: pain and shock run ahead of what you can see.', src: ['pl-brandt23'] },
    { key: 'cesarean', label: 'Deliver when mother or fetus is failing', by: cause === 'previa' ? 60 : 30, why: 'Unstable mother or a failing fetus: resuscitate and deliver by the fastest route. Stable at 34 weeks or more: deliver anyway.', src: ['pl-brandt23', 'pl-bcmprevia25'] },
    { key: 'anti-d', label: 'Rh immune globulin for an Rh negative mother', by: 45, why: 'Any late bleed or abdominal trauma in an Rh negative patient, with a Kleihauer-Betke to say whether one vial is enough.', src: ['pl-fmh11'] },
  ],
  finish: (s, cause) => {
    const harmList: string[] = [];
    if (F(s, 'harmDigital')) harmList.push('A digital examination was done before the placenta was located.');
    if (s.labs.fibrinogen < 200 && !F(s, 'cryoGiven') && s.given.cryo === 0) harmList.push('Fibrinogen fell below 200 mg/dL without cryoprecipitate or concentrate.');
    if (!F(s, 'antiD')) harmList.push('No Rh immune globulin for an Rh negative mother after a late bleed.');
    if (F(s, 'harmCt')) harmList.push('She went to the CT scanner while bleeding.');
    const ph = s.fetus.cordPh;
    return {
      motherAlive: s.loss < 5000,
      motherHarm: harmList,
      babyAlive: s.fetus.delivered ? (ph ?? 7) > 6.8 : cause === 'vasa' ? false : undefined,
      babyNote: s.fetus.delivered
        ? `Born at ${s.fetus.deliveredAt} minutes, cord pH ${ph}. At 33 weeks the newborn team will want the hemoglobin at birth and again a few hours later.`
        : cause === 'vasa' ? 'Undelivered. In vasa previa the blood lost is the baby\u2019s, and a fetus holds only about 80 to 100 mL per kg.' : 'Undelivered at the end of the hour.',
      reason: cause === 'abruption'
        ? 'Concealed abruption: a hard tender uterus, a scan that showed nothing, and fibrinogen falling.'
        : cause === 'previa' ? 'Placenta previa: painless bleeding past a soft uterus.' : 'Ruptured vasa previa: a well mother, a dying fetus, and a sinusoidal tracing.',
    };
  },
  teaching: [
    'Ultrasound finds about 24% of abruptions (specificity 96%): a normal scan does not exclude it, because fresh clot is the same grey as placenta.',
    'Late-pregnancy fibrinogen is 400 to 600 mg/dL. A "normal" 250 is a warning; 200 or less predicted severe hemorrhage in every patient in the derivation study.',
    'Vasa previa found before labor: 97% of babies survive. Missed: about 56% die.',
    'After major trauma, monitor at least 4 hours, extend to 24 for 6 or more contractions in the first 4 hours, bleeding, tenderness, a worrying tracing or a positive Kleihauer-Betke.',
  ],
  src: ['pl-brandt23', 'pl-msdabruption', 'pl-collins19', 'pl-merckprevia', 'pl-oyelese23', 'pl-fmh11', 'pl-trauma14'],
};
