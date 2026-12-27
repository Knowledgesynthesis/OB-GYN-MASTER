import { log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const CORD: Scenario = {
  id: 'cord',
  title: 'A loop of cord in the vagina',
  board: 'Room 4, membranes just ruptured, the heart rate drops',
  where: 'Labor room 4',
  minutes: 40,
  level: 'core',
  brief:
    'G3 P2, 37+5, breech turned to cephalic last week, head high. The membranes rupture with a gush during a contraction and the heart rate falls to 70. The midwife feels a pulsating loop below the head. Oxytocin has been running for augmentation.',
  causes: [
    { id: 'overt', label: 'Overt cord prolapse with bradycardia', weight: 4 },
    { id: 'presentation', label: 'A cord presentation beside the head, with deep variables', weight: 2 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: 102, sbp: 122, dbp: 74, rr: 18, spo2: 99, tempC: 36.9, gcsDrop: 0 },
      fetus: { present: true, weeks: 38, reserve: cause === 'overt' ? 88 : 92, baseline: cause === 'overt' ? 70 : 120, variability: 'minimal', decel: cause === 'overt' ? 'bradycardia' : 'variable', accels: false, ctx: 5, delivered: false },
      cervixCm: 5,
      station: -2,
    });
    s.flags.cordCompressed = cause === 'overt';
    s.flags.insult = cause === 'overt' ? 3.4 : 1.6;
    s.flags.examText = cause === 'overt' ? 'A pulsating cord lies in front of the head.' : 'The cord is beside the head, not below it.';
    log(s, 'The heart rate is down and there is cord in the vagina.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    const relieved = F(s, 'coldHand') || F(s, 'kneeChest') || F(s, 'bladderFilled');
    s.flags.cordCompressed = cause === 'overt' && !relieved;
    s.flags.insult = s.flags.cordCompressed ? 3.4 : relieved ? 0.2 : 1.4;
    if (F(s, 'oxytocinOff')) s.flags.insult = Number(s.flags.insult) * 0.7;
    if (!relieved && s.t === 5 && !F(s, 'warned')) { s.flags.warned = true; log(s, 'Nobody is holding the head up. The rate is still in the 70s.', 'harm'); }
    if (relieved && !F(s, 'saidBetter')) { s.flags.saidBetter = true; log(s, 'With the head lifted the rate climbs back toward 120.', 'good'); }
    const cs = Number(s.flags.cesareanStarted ?? NaN);
    if (!Number.isNaN(cs) && s.t >= cs + 10 && !s.fetus.delivered) s.flags.deliverNow = true;
    if (F(s, 'ovdStarted') && s.cervixCm < 10 && !F(s, 'harmOvd')) { s.flags.harmOvd = true; log(s, 'The cervix is 5 cm: an instrument has nothing to pull through.', 'harm'); }
    s.bleedRate = s.fetus.delivered ? 10 : 0;
  },
  orders: ['call-help', 'elevate-head', 'knee-chest', 'stop-oxytocin', 'terbutaline', 'fill-bladder', 'ctg', 'vaginal-exam', 'call-or', 'call-anes', 'call-nicu', 'cesarean', 'operative-birth', 'to-or', 'oxygen', 'vitals', 'crystalloid'],
  benchmarks: () => [
    { key: 'elevate-head', label: 'Lift the presenting part and keep the hand there', by: 2, why: 'The hand that lifts the head stays until the baby is out. Handle the cord as little as possible.', src: ['lb-cord18'] },
    { key: 'call-help', label: 'Call the team and open theatre', by: 2, why: 'Birth by the fastest safe route, usually cesarean, within about 30 minutes; faster with a bradycardia.', src: ['lb-cordggc'] },
    { key: 'stop-oxytocin', label: 'Stop the oxytocin', by: 4, why: 'Every contraction squeezes the cord against the pelvis.', src: ['fe-cpg10sum'] },
    { key: 'kneeChest', label: 'Knee-chest or hips raised', by: 5, why: 'Knee-chest gives the greatest elevation, then 500 mL in the bladder, then head-down tilt.', src: ['lb-cordrev21'] },
    { key: 'delivered', label: 'Baby out', by: 25, why: 'With bradycardia the cord pH falls about 0.009 a minute: 80% were below 7.0 when bradycardia lasted more than 20 minutes, against 17% under 20.', src: ['lb-cordph21'] },
  ],
  finish: (s, cause) => {
    const ph = s.fetus.cordPh;
    const harmList: string[] = [];
    if (F(s, 'harmOvd')) harmList.push('An assisted vaginal birth was attempted at 5 cm.');
    if (!F(s, 'coldHand')) harmList.push('Nobody held the presenting part off the cord.');
    return {
      motherAlive: true,
      motherHarm: harmList,
      babyAlive: s.fetus.delivered ? (ph ?? 7) > 6.8 : false,
      babyNote: s.fetus.delivered ? `Born at ${s.fetus.deliveredAt} minutes, cord pH ${ph}.` : 'The baby was not delivered.',
      reason: cause === 'overt' ? 'Overt cord prolapse: the cord was below the presenting part.' : 'A cord presentation beside the head, which is less dangerous but needs the same urgency when the rate falls.',
    };
  },
  teaching: [
    'Cord prolapse complicates 0.1 to 0.6% of births, and up to half follow something we did, such as rupturing membranes with a high head.',
    'Decision-to-delivery time did not correlate with cord pH; the bradycardia-to-delivery time did. That is the clock that matters.',
    'Fill the bladder with 500 mL only for a long wait or a transfer, and empty it before birth.',
    'In-hospital perinatal death is about 3%; most of the harm is in the babies who wait.',
  ],
  src: ['lb-cord18', 'lb-cordggc', 'lb-cordrev21', 'lb-cordph21'],
};
