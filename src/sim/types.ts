/** Types for the labor ward simulator: one pure engine, scenarios as data. */

export type Sex = 'maternal';

/** Everything that can be true of a patient at one minute of the run. */
export interface Vitals {
  hr: number;
  sbp: number;
  dbp: number;
  rr: number;
  spo2: number;
  tempC: number;
  /** 0 alert, 1 drowsy, 2 unresponsive */
  gcsDrop: number;
}

export interface Labs {
  hb: number;          // g/dL
  platelets: number;   // x10^9/L
  fibrinogen: number;  // mg/dL
  lactate: number;     // mmol/L
  ph: number;          // maternal arterial
  glucose: number;     // mg/dL
  potassium: number;   // mmol/L
  creatinine: number;  // mg/dL
  ast: number;         // U/L
  anionGap: number;
  /** minute each panel was drawn, so the chart can show stale values */
  drawnAt: number;
}

export interface Fetus {
  present: boolean;
  weeks: number;
  /** oxygen reserve 0-100; drives the tracing and the cord pH at birth */
  reserve: number;
  baseline: number;
  /** 'absent' | 'minimal' | 'moderate' | 'marked' */
  variability: Var;
  decel: Decel;
  accels: boolean;
  /** contractions per 10 minutes */
  ctx: number;
  delivered: boolean;
  deliveredAt?: number;
  cordPh?: number;
  apgar?: number;
}

export type Var = 'absent' | 'minimal' | 'moderate' | 'marked';
export type Decel = 'none' | 'early' | 'variable' | 'late' | 'prolonged' | 'bradycardia';
export type Category = 'I' | 'II' | 'III';

export interface SimState {
  /** minutes since the scenario started */
  t: number;
  vitals: Vitals;
  labs: Labs;
  /** labs the learner has actually seen (sent and resulted) */
  resulted: Partial<Record<keyof Labs, number>>;
  fetus: Fetus;
  /** mL of blood lost in total */
  loss: number;
  /** mL/min right now */
  bleedRate: number;
  /** mL of crystalloid and products given */
  given: { crystalloid: number; rbc: number; ffp: number; plt: number; cryo: number; txaAt?: number };
  /** uterine tone 0 (boggy) to 100 (firm) */
  tone: number;
  cervixCm: number;
  station: number;
  /** named flags scenarios and orders set */
  flags: Record<string, number | boolean | string>;
  orders: PlacedOrder[];
  log: LogLine[];
  /** true once the run has ended */
  over: boolean;
  outcome?: Outcome;
}

export interface PlacedOrder {
  id: string;
  at: number;
  /** minute the effect lands */
  effectAt: number;
  done: boolean;
  /** free text the order carries, such as a dose choice */
  pick?: string;
}

export interface LogLine {
  t: number;
  text: string;
  kind: 'you' | 'patient' | 'team' | 'result' | 'harm' | 'good';
}

export interface Outcome {
  motherAlive: boolean;
  motherHarm: string[];
  babyAlive?: boolean;
  babyNote?: string;
  reason: string;
}

export type OrderGroup = 'assess' | 'drug' | 'blood' | 'procedure' | 'call' | 'move';

export interface OrderDef {
  id: string;
  label: string;
  group: OrderGroup;
  /** one line of what it is, shown under the label */
  sub?: string;
  /** minutes between ordering and effect */
  delay: number;
  /** only offered when this returns true */
  when?: (s: SimState) => boolean;
  /** can be given more than once */
  repeat?: boolean;
  /** applied once, at effectAt */
  apply: (s: SimState) => void;
  /** source ids for the debrief */
  src?: string[];
}

export interface Benchmark {
  /** order id, or a flag name the scenario sets */
  key: string;
  label: string;
  /** minute by which a good team has done it; 0 means at once */
  by: number;
  why: string;
  src: string[];
}

export interface Scenario {
  id: string;
  title: string;
  /** one line on the board */
  board: string;
  where: string;
  minutes: number;
  /** seconds one tick stands for; 60 unless the drill is faster */
  secPerTick?: number;
  level: 'core' | 'hard';
  /** what the learner is told at the start */
  brief: string;
  /** causes one of which is picked by the seed; the learner must work it out */
  causes: { id: string; label: string; weight: number }[];
  init: (cause: string) => SimState;
  /** called every minute after the physiology step */
  tick: (s: SimState, cause: string) => void;
  /** order ids offered, in tray order */
  orders: string[];
  benchmarks: (cause: string) => Benchmark[];
  /** decides the ending when time runs out or a stop condition fires */
  finish: (s: SimState, cause: string) => Outcome;
  teaching: string[];
  src: string[];
}
