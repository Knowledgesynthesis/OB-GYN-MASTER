import { log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

/** Each maneuver frees the shoulder only if the dystocia is loose enough for it. */
const FREES: Record<string, number> = { mcroberts: 1, suprapubic: 2, rotation: 3, 'posterior-arm': 4, allFours: 3 };
const HARDNESS: Record<string, number> = { easy: 1, moderate: 3, severe: 4 };

export const DYSTOCIA: Scenario = {
  id: 'dystocia',
  title: 'The shoulders will not come',
  board: 'Room 1, the head is out and nothing is following',
  where: 'Labor room 1',
  minutes: 24, // 24 ticks of 15 seconds = 6 minutes
  secPerTick: 15,
  level: 'core',
  brief:
    'G2 P1, 39+4, diabetes on insulin, estimated weight 4,400 g. The head delivers and draws back against the perineum. Gentle axial traction with the next contraction does nothing. The clock starts now, and it runs in seconds.',
  causes: [
    { id: 'easy', label: 'A dystocia that McRoberts alone relieves', weight: 3 },
    { id: 'moderate', label: 'A dystocia needing suprapubic pressure and a hand inside', weight: 3 },
    { id: 'severe', label: 'A dystocia needing rotation and the posterior arm', weight: 2 },
  ],
  init: () => {
    const s = baseState({
      vitals: { hr: 96, sbp: 124, dbp: 76, rr: 20, spo2: 98, tempC: 37.0, gcsDrop: 0 },
      fetus: { present: true, weeks: 39, reserve: 96, baseline: 110, variability: 'minimal', decel: 'prolonged', accels: false, ctx: 4, delivered: false },
      cervixCm: 10,
      station: 3,
    });
    s.flags.pain = true;
    s.flags.examText = 'The head is on the perineum, turtling with each push.';
    log(s, 'The head is out and the chin is pressed back. Nothing is following.', 'patient');
    return s;
  },
  tick: (s, cause) => {
    s.flags.insult = 2.6 + (F(s, 'harmFundal') ? 1.4 : 0);
    const need = HARDNESS[cause] ?? 3;
    const best = Math.max(0, ...Object.entries(FREES).filter(([k]) => F(s, k === 'posterior-arm' ? 'posteriorArm' : k)).map(([, v]) => v));
    const combo = (F(s, 'mcroberts') && F(s, 'suprapubic') ? 1 : 0) + (F(s, 'episiotomy') && (F(s, 'posteriorArm') || F(s, 'rotation')) ? 1 : 0);
    if (!s.fetus.delivered && best + combo >= need) {
      s.flags.deliverNow = true;
      log(s, 'The shoulder slips under the pubic bone and the baby delivers.', 'good');
    }
    if (s.t === 8 && !s.fetus.delivered) log(s, 'Two minutes. The pediatric team is in the room.', 'team');
    if (s.t === 20 && !s.fetus.delivered) log(s, 'Five minutes. Below a pH of 7.0 the risk of brain injury climbs steeply.', 'harm');
    s.bleedRate = s.fetus.delivered ? 14 : 0;
  },
  orders: ['call-help', 'call-nicu', 'mcroberts', 'suprapubic', 'episiotomy', 'posterior-arm', 'rubin', 'all-fours', 'fundal-pressure', 'push', 'catheter', 'ctg', 'vitals', 'oxytocin', 'qbl'],
  benchmarks: () => [
    { key: 'call-help', label: 'Say the words and call the team', by: 2, why: 'Name the dystocia out loud, note the time, stop pulling. The first three maneuvers freed 95% within 4 minutes.', src: ['lb-sd20', 'lb-bcmsd'] },
    { key: 'mcroberts', label: 'McRoberts', by: 3, why: 'Legs hyperflexed, bed flat. It is enough on its own in up to 42%.', src: ['lb-sd20'] },
    { key: 'suprapubic', label: 'Suprapubic pressure', by: 6, why: 'From behind the anterior shoulder, downward and across. Never fundal.', src: ['lb-sd20'] },
    { key: 'internal', label: 'A hand inside: posterior arm or rotation', by: 12, why: 'After the first two, any well-performed order is right. The posterior arm takes the most room off the problem.', src: ['lb-sd20', 'lb-sdscot'] },
    { key: 'delivered', label: 'Baby out', by: 20, why: 'Head to body under 5 minutes: pH under 7.0 in 0.5% and brain injury in 0.5%. At 5 minutes or more: 5.9% and 23.5%.', src: ['lb-leung11'] },
  ],
  finish: (s) => {
    const secs = (s.fetus.deliveredAt ?? s.t) * 15;
    const harmList: string[] = [];
    if (F(s, 'harmFundal')) harmList.push('Fundal pressure was used.');
    if (secs > 300) harmList.push('Head to body took more than 5 minutes.');
    const ph = s.fetus.cordPh ?? 7.0;
    return {
      motherAlive: true,
      motherHarm: harmList.concat(F(s, 'episiotomy') ? ['An episiotomy was cut; it makes room for a hand, not for bone.'] : []),
      babyAlive: s.fetus.delivered && ph > 6.75,
      babyNote: s.fetus.delivered
        ? `Head to body ${Math.round(secs)} seconds, cord pH ${ph}. ${ph < 7.0 ? 'Cool the baby and involve neonatology.' : 'Examine both arms and document which shoulder was anterior.'}`
        : 'The baby was not delivered within six minutes.',
      reason: s.fetus.delivered ? 'Delivered.' : 'Not delivered in the time of this drill.',
    };
  },
  teaching: [
    'Prediction is poor: large babies and diabetes together find only 55% of dystocias, and recurrence is about 10%.',
    'Offer a planned cesarean at an estimated 5,000 g, or 4,500 g with diabetes. At 4,500 g without diabetes a model needed 3,695 cesareans to prevent one permanent nerve injury.',
    'Brachial plexus injury follows up to 20% of dystocias and is permanent in about 10% of those. Up to 90% of Erb palsies recover by 12 months.',
    'The pH falls about 0.011 per minute of head-to-body time, not the 0.04 of older teaching.',
  ],
  src: ['lb-sd20', 'lb-bcmsd', 'lb-sdscot', 'lb-leung11', 'lb-rouse96'],
};
