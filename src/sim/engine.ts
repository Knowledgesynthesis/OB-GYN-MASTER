import type { Category, Decel, LogLine, SimState, Var, Vitals } from './types';

export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
export const round = (v: number, n = 0) => Number(v.toFixed(n));

/** Deterministic noise, so a run can be replayed from its seed. */
export function rng(seed: number) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export const map = (v: Vitals) => (v.sbp + 2 * v.dbp) / 3;
export const shockIndex = (v: Vitals) => v.hr / Math.max(1, v.sbp);

/** Blood volume near term, about 95 mL/kg at a healthy weight. */
export const bloodVolume = (kg: number) => Math.round(kg * 95);

export function log(s: SimState, text: string, kind: LogLine['kind'] = 'patient') {
  const last = s.log[s.log.length - 1];
  if (last && last.text === text && s.t - last.t < 3) return;
  s.log.push({ t: s.t, text, kind });
}

/**
 * Maternal response to blood loss. Pregnancy hides the first litre: pulse moves
 * first, pressure late. Replacement counts against the deficit.
 */
export function circulate(s: SimState, volume: number) {
  const replaced = s.given.crystalloid * 0.25 + (s.given.rbc + s.given.ffp) * 300 + s.given.plt * 200 + s.given.cryo * 100;
  const deficit = clamp(s.loss - replaced, 0, volume);
  const frac = deficit / volume; // fraction of blood volume down
  const target: Vitals = {
    hr: clamp(85 + frac * 230 + (s.flags.pain ? 8 : 0), 50, 190),
    sbp: clamp(118 - Math.max(0, frac - 0.15) * 330, 40, 200),
    dbp: clamp(72 - Math.max(0, frac - 0.15) * 230, 20, 130),
    rr: clamp(16 + frac * 55, 10, 48),
    spo2: clamp(99 - Math.max(0, frac - 0.3) * 60, 60, 100),
    tempC: s.vitals.tempC,
    gcsDrop: frac > 0.45 ? 2 : frac > 0.32 ? 1 : 0,
  };
  // vitals move toward the target rather than jumping
  const k = 0.5;
  s.vitals.hr = round(s.vitals.hr + (target.hr - s.vitals.hr) * k);
  s.vitals.sbp = round(s.vitals.sbp + (target.sbp - s.vitals.sbp) * k);
  s.vitals.dbp = round(s.vitals.dbp + (target.dbp - s.vitals.dbp) * k);
  s.vitals.rr = round(s.vitals.rr + (target.rr - s.vitals.rr) * k);
  s.vitals.spo2 = round(s.vitals.spo2 + (target.spo2 - s.vitals.spo2) * k);
  s.vitals.gcsDrop = Math.max(s.vitals.gcsDrop === 2 && target.gcsDrop < 2 ? 1 : target.gcsDrop, 0);
  return { deficit, frac };
}

/** Dilution and consumption as blood is lost and replaced. */
export function bleedLabs(s: SimState, lostThisMinute: number) {
  if (lostThisMinute > 0) {
    const f = lostThisMinute / 1000;
    s.labs.hb = clamp(s.labs.hb - 2.2 * f, 3, 16);
    s.labs.platelets = clamp(s.labs.platelets - 55 * f, 10, 400);
    s.labs.fibrinogen = clamp(s.labs.fibrinogen - 95 * f, 40, 700);
    s.labs.lactate = clamp(s.labs.lactate + 1.4 * f, 0.5, 18);
  }
  s.labs.hb = clamp(s.labs.hb + s.given.rbc * 0.0, 3, 16);
}

/** NICHD category from the three features the engine tracks. */
export function category(f: { variability: Var; decel: Decel; accels: boolean; baseline: number }): Category {
  const recurrentBad = f.decel === 'late' || f.decel === 'variable';
  if (f.variability === 'absent' && (recurrentBad || f.decel === 'bradycardia')) return 'III';
  if (f.decel === 'bradycardia' && f.baseline < 100) return 'III';
  if (f.baseline >= 110 && f.baseline <= 160 && f.variability === 'moderate' && (f.decel === 'none' || f.decel === 'early')) return 'I';
  return 'II';
}

/**
 * Fetal reserve: falls with maternal hypotension, hypoxia, tachysystole, bleeding
 * behind the placenta or a squeezed cord, and recovers when those are fixed.
 * The tracing is read off the reserve, not set by hand.
 */
export function fetalStep(s: SimState, insult: number) {
  const f = s.fetus;
  if (!f.present || f.delivered) return;
  const mapNow = map(s.vitals);
  const hypo = mapNow < 65 ? (65 - mapNow) / 10 : 0;
  const hypoxia = s.vitals.spo2 < 94 ? (94 - s.vitals.spo2) / 6 : 0;
  const tachysystole = f.ctx > 5 ? (f.ctx - 5) * 0.5 : 0;
  const recovery = (s.flags.sideLying ? 0.5 : 0) + (s.flags.bolusRunning ? 0.4 : 0) + (s.flags.oxytocinOff ? 0.5 : 0) + (s.flags.amnioinfusion ? 0.4 : 0) + (s.flags.coldHand ? 0.6 : 0);
  const drop = insult + hypo + hypoxia + tachysystole - recovery;
  f.reserve = clamp(f.reserve - drop, 0, 100);

  f.variability = f.reserve > 70 ? 'moderate' : f.reserve > 45 ? 'minimal' : 'absent';
  f.accels = f.reserve > 75 && !s.flags.sedated;
  if (insult >= 4 || s.flags.cordCompressed) f.decel = f.reserve < 35 ? 'bradycardia' : 'prolonged';
  else if (s.flags.placentaFailing) f.decel = f.reserve < 80 ? 'late' : 'none';
  else if (tachysystole > 0) f.decel = 'late';
  else if (f.reserve < 60) f.decel = 'variable';
  else f.decel = f.ctx > 0 ? 'early' : 'none';
  f.baseline = clamp(
    (s.flags.chorio ? 170 : 140) - (f.reserve < 30 ? 60 : 0) + (f.reserve < 55 && f.reserve >= 30 ? 10 : 0),
    60, 200,
  );
  if (f.decel === 'bradycardia') f.baseline = clamp(70 + f.reserve * 0.4, 50, 110);
}

/** Cord pH at birth from the reserve left and how long it was gone. */
export function cordPh(reserve: number, minutesFlat: number) {
  return round(clamp(7.32 - (100 - reserve) * 0.0035 - minutesFlat * 0.009, 6.6, 7.4), 2);
}

export function apgarFrom(ph: number) {
  return ph >= 7.2 ? 9 : ph >= 7.1 ? 8 : ph >= 7.0 ? 6 : ph >= 6.9 ? 4 : 2;
}

export const clockLabel = (t: number) => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`;

/** Self-tests for the content check. */
export const TESTS: [string, number, number, number][] = [
  ['map 120/80', map({ hr: 80, sbp: 120, dbp: 80, rr: 16, spo2: 99, tempC: 37, gcsDrop: 0 }), 93.33, 0.02],
  ['shock index 110/90', shockIndex({ hr: 110, sbp: 90, dbp: 60, rr: 16, spo2: 99, tempC: 37, gcsDrop: 0 }), 1.22, 0.01],
  ['blood volume 70 kg', bloodVolume(70), 6650, 1],
  ['cord pH full reserve', cordPh(100, 0), 7.32, 0.001],
  ['cord pH after 20 min flat', cordPh(0, 20), 6.79, 0.011],
  ['apgar at pH 6.95', apgarFrom(6.95), 4, 0],
  ['category III absent + late', category({ variability: 'absent', decel: 'late', accels: false, baseline: 140 }) === 'III' ? 1 : 0, 1, 0],
  ['category II minimal + late', category({ variability: 'minimal', decel: 'late', accels: false, baseline: 140 }) === 'II' ? 1 : 0, 1, 0],
  ['category I', category({ variability: 'moderate', decel: 'early', accels: true, baseline: 140 }) === 'I' ? 1 : 0, 1, 0],
];
