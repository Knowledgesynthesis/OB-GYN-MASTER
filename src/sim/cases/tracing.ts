import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const TRACING: Scenario = {
  id: 'tracing',
  title: 'The tracing that will not settle',
  board: 'Room 3, 8 cm on oxytocin, late decelerations',
  where: 'Labor room 3',
  minutes: 60,
  level: 'core',
  brief:
    'G2 P1, 40+1, one previous cesarean, in labor at 8 cm with an epidural, oxytocin running. The midwife calls you to the tracing: the baseline is 150, variability has gone minimal and decelerations follow the contractions. The cause is for you to work out.',
  causes: [
    { id: 'tachysystole', label: 'Tachysystole from the oxytocin', weight: 3 },
    { id: 'hypotension', label: 'Hypotension after the epidural top-up', weight: 2 },
    { id: 'cord', label: 'Cord compression with ruptured membranes', weight: 2 },
    { id: 'rupture', label: 'Uterine rupture of the old scar', weight: 2 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: 96, sbp: cause === 'hypotension' ? 84 : 118, dbp: cause === 'hypotension' ? 48 : 70, rr: 16, spo2: 98, tempC: 37.1, gcsDrop: 0 },
      fetus: { present: true, weeks: 40, reserve: 72, baseline: 150, variability: 'minimal', decel: cause === 'cord' ? 'variable' : 'late', accels: false, ctx: cause === 'tachysystole' ? 7 : 4, delivered: false },
      cervixCm: 8,
      station: 0,
    });
    s.flags.tolac = true;
    s.flags.scanText = 'The fetus is cephalic; the lower segment is hard to see in labor.';
    s.flags.examText = cause === 'rupture' ? 'The head sits higher than it did an hour ago.' : 'The cervix is 8 cm, head at the spines.';
    s.flags.placentaFailing = cause === 'tachysystole' || cause === 'hypotension';
    log(s, 'Decelerations with most contractions, and the variability has flattened.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    if (cause === 'tachysystole') {
      if (F(s, 'oxytocinOff')) s.fetus.ctx = clamp(s.fetus.ctx - 0.4, 3, 12);
      s.flags.insult = s.fetus.ctx > 5 ? 1.2 : 0;
      s.flags.placentaFailing = s.fetus.ctx > 5;
    }
    if (cause === 'hypotension') {
      if (s.given.crystalloid > 0 || F(s, 'sideLying')) { s.vitals.sbp = clamp(s.vitals.sbp + 2.5, 70, 140); s.vitals.dbp = clamp(s.vitals.dbp + 1.5, 40, 90); }
      s.flags.placentaFailing = s.vitals.sbp < 100;
      s.flags.insult = s.vitals.sbp < 100 ? 1 : 0;
    }
    if (cause === 'cord') {
      s.flags.cordCompressed = !F(s, 'amnioinfusion');
      s.flags.insult = F(s, 'amnioinfusion') ? 0.2 : 1.4;
    }
    if (cause === 'rupture') {
      // the blood goes into the abdomen, so the drape stays almost clean
      s.flags.concealed = true;
      s.flags.placentaFailing = true;
      s.flags.insult = 1.4 + s.t * 0.12;
      s.bleedRate = 12 + s.t * 0.7;
      if (s.t === 10 && !F(s, 'rupClue1')) { s.flags.rupClue1 = true; log(s, 'The contractions have become irregular and she says the pain is now constant, through the epidural.', 'patient'); }
      if (s.t === 16 && !F(s, 'rupClue2')) { s.flags.rupClue2 = true; log(s, 'A long deceleration into the 70s that is not coming back up.', 'harm'); s.fetus.reserve = clamp(s.fetus.reserve - 12, 0, 100); }
      if (s.t === 22) s.station = -2;
    }
    const cs = Number(s.flags.cesareanStarted ?? NaN);
    if (!Number.isNaN(cs) && s.t >= cs + 10 && !s.fetus.delivered) s.flags.deliverNow = true;
    const ovd = Number(s.flags.ovdStarted ?? NaN);
    if (!Number.isNaN(ovd) && s.t >= ovd + 4 && !s.fetus.delivered) {
      if (s.cervixCm >= 10 && s.station >= 2) s.flags.deliverNow = true;
      else if (!F(s, 'harmOvd')) { s.flags.harmOvd = true; log(s, 'The cervix is not fully open and the head is not low enough: an instrument has no business here.', 'harm'); }
    }
    if (!s.fetus.delivered && s.t > 20 && s.cervixCm < 10 && s.t % 10 === 0) s.cervixCm = clamp(s.cervixCm + 1, 0, 10);
    if (s.fetus.delivered) s.bleedRate = F(s, 'oxytocinGiven') ? 10 : 20;
  },
  orders: ['call-help', 'ctg', 'stop-oxytocin', 'left-tilt', 'crystalloid', 'oxygen', 'scalp-stim', 'vaginal-exam', 'terbutaline', 'amnioinfusion', 'ultrasound',
    'vitals', 'call-anes', 'call-or', 'call-nicu', 'cesarean', 'operative-birth', 'labs-cbc', 'type-cross', 'oxytocin', 'qbl', 'mtp'],
  benchmarks: (cause) => [
    { key: 'stop-oxytocin', label: 'Stop the oxytocin and turn her on her side', by: 4, why: 'The first steps are the ones that cost nothing: position, oxytocin off, fluid, and look again in 15 to 20 minutes.', src: ['fe-bcmresus24'] },
    { key: 'cause', label: 'Name the cause', by: 15, why: 'Tachysystole, hypotension, cord, or a scar that has given way. The treatment is different for each.', src: ['fe-aafp20'] },
    { key: 'action', label: cause === 'rupture' ? 'Cesarean now' : 'Treat the cause and reassess', by: cause === 'rupture' ? 25 : 30,
      why: cause === 'rupture'
        ? 'A long bradycardia in a labor after cesarean is rupture until proved otherwise. All the babies born within 18 minutes in one series had a pH of 7.0 or more.'
        : 'Resuscitate, then reassess. A chart that counted significant decelerations cut primary cesareans from 19.8% to 18.3% and low 5-minute Apgar scores by a quarter.',
      src: cause === 'rupture' ? ['lb-holmgren12', 'lb-landon04'] : ['fe-iowatree', 'fe-shields18'] },
    { key: 'oxygenAvoided', label: 'No routine oxygen', by: 60, why: 'ACOG 2025 recommends against it without maternal hypoxia: 16 trials, 2,052 women, cord pH difference 0.00.', src: ['fe-cpg10', 'fe-oxygen21'] },
  ],
  finish: (s, cause) => {
    const harmList: string[] = [];
    if (F(s, 'harmOxygen')) harmList.push('Oxygen was given with a normal saturation.');
    if (F(s, 'harmOvd')) harmList.push('An instrument was tried before full dilation at an adequate station.');
    if (cause === 'rupture' && !s.fetus.delivered) harmList.push('A uterine rupture was not delivered.');
    const ph = s.fetus.cordPh;
    return {
      motherAlive: s.loss < 4000,
      motherHarm: harmList,
      babyAlive: s.fetus.delivered ? (ph ?? 7.2) > 6.8 : s.fetus.reserve > 20,
      babyNote: s.fetus.delivered ? `Born at ${s.fetus.deliveredAt} minutes, cord pH ${ph}.` : `Undelivered, with ${Math.round(s.fetus.reserve)}% of the reserve left on the model behind this tracing.`,
      reason: cause === 'tachysystole' ? 'Tachysystole: more than five contractions in 10 minutes, and each one cuts the flow.'
        : cause === 'hypotension' ? 'Hypotension after the epidural top-up: the placenta was never the problem.'
        : cause === 'cord' ? 'Cord compression after the membranes ruptured: the decelerations were variable, not late.'
        : 'Uterine rupture of the old scar: a long bradycardia, constant pain and a head that rose.',
    };
  },
  teaching: [
    'Category III is sinusoidal, or absent variability with recurrent late decelerations, recurrent variables or bradycardia. Minimal variability with late decelerations is Category II, which is most of labor.',
    'Rupture in a trial of labor after one low transverse cesarean is about 0.7%, and the first sign is nearly always the fetal heart, not pain or bleeding.',
    'An acceleration after scalp stimulation makes acidemia very unlikely (likelihood ratio 0.06).',
    'Amnioinfusion for recurrent variables: decelerations persisted half as often (RR 0.53) and cesareans fell (RR 0.62).',
  ],
  src: ['fe-nichd08', 'fe-aafp20', 'fe-cpg10', 'fe-bcmresus24', 'fe-iowatree', 'fe-skupski02', 'lb-landon04', 'lb-holmgren12'],
};
