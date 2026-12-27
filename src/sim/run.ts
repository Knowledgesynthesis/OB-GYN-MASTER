import { apgarFrom, bleedLabs, bloodVolume, circulate, cordPh, fetalStep, log } from './engine';
import { ORDER } from './orders';
import type { Scenario, SimState, Vitals } from './types';

export interface Run {
  scenario: Scenario;
  cause: string;
  state: SimState;
}

export const vitalsOf = (p: Partial<Vitals> = {}): Vitals => ({ hr: 88, sbp: 118, dbp: 72, rr: 16, spo2: 99, tempC: 37.0, gcsDrop: 0, ...p });

export function baseState(p: Partial<SimState> = {}): SimState {
  return {
    t: 0,
    vitals: vitalsOf(p.vitals),
    labs: { hb: 11.8, platelets: 230, fibrinogen: 480, lactate: 1.2, ph: 7.4, glucose: 92, potassium: 4.1, creatinine: 0.6, ast: 22, anionGap: 10, drawnAt: -1, ...p.labs },
    resulted: {},
    fetus: { present: false, weeks: 39, reserve: 100, baseline: 140, variability: 'moderate', decel: 'none', accels: true, ctx: 0, delivered: false, ...p.fetus },
    loss: 0,
    bleedRate: 0,
    given: { crystalloid: 0, rbc: 0, ffp: 0, plt: 0, cryo: 0 },
    tone: 80,
    cervixCm: 10,
    station: 0,
    flags: { weightKg: 72, ...p.flags },
    orders: [],
    log: [],
    over: false,
    ...p,
  };
}

/** Order placed by the learner. Returns false when it is not available. */
export function place(s: SimState, id: string) {
  const def = ORDER[id];
  if (!def || s.over) return false;
  if (!def.repeat && s.orders.some((o) => o.id === id)) return false;
  s.orders.push({ id, at: s.t, effectAt: s.t + def.delay, done: def.delay === 0 });
  log(s, def.label + (def.delay > 1 ? ` (ready in ${def.delay} min)` : ''), 'you');
  if (def.delay === 0) def.apply(s);
  return true;
}

export const didOrder = (s: SimState, id: string) => s.orders.find((o) => o.id === id);
export const timeOf = (s: SimState, id: string) => didOrder(s, id)?.at;

/** One minute of the run. */
export function step(run: Run) {
  const { state: s, scenario, cause } = run;
  if (s.over) return;
  s.t += 1;
  for (const o of s.orders) {
    if (!o.done && s.t >= o.effectAt) { o.done = true; ORDER[o.id]?.apply(s); }
  }
  scenario.tick(s, cause);

  const vol = bloodVolume(Number(s.flags.weightKg) || 72);
  const lost = Math.max(0, s.bleedRate);
  s.loss += lost;
  bleedLabs(s, lost);
  circulate(s, vol);
  if (s.flags.feverDrive) s.vitals.tempC = Math.min(40.5, s.vitals.tempC + 0.03);
  fetalStep(s, Number(s.flags.insult) || 0);

  if (!s.fetus.delivered && s.fetus.present) {
    s.flags.flatMinutes = (Number(s.flags.flatMinutes) || 0) + (s.fetus.reserve < 15 ? 1 : 0);
  }
  if (s.t >= scenario.minutes && !s.over) end(run, 'The hour is up.');
}

export function deliver(run: Run, how: string) {
  const s = run.state;
  if (!s.fetus.present || s.fetus.delivered) return;
  const flat = Number(s.flags.flatMinutes) || 0;
  const ph = cordPh(s.fetus.reserve, flat);
  s.fetus.delivered = true;
  s.fetus.deliveredAt = s.t;
  s.fetus.cordPh = ph;
  s.fetus.apgar = apgarFrom(ph);
  log(s, `${how}. Cord arterial pH ${ph.toFixed(2)}, Apgar ${s.fetus.apgar} at 5 minutes.`, ph >= 7.1 ? 'good' : 'patient');
}

export function end(run: Run, reason: string) {
  const s = run.state;
  if (s.over) return;
  s.over = true;
  s.outcome = { ...run.scenario.finish(s, run.cause), reason };
}
