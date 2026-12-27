import { ABRUPTION } from './abruption';
import { COLLAPSE } from './collapse';
import { CORD } from './cord';
import { DKA } from './dka';
import { DYSTOCIA } from './dystocia';
import { ECLAMPSIA } from './eclampsia';
import { ECTOPIC } from './ectopic';
import { PPH } from './pph';
import { SEPSIS } from './sepsis';
import { TRACING } from './tracing';
import type { Scenario } from '../types';

export const SCENARIOS: Scenario[] = [PPH, ECLAMPSIA, TRACING, DYSTOCIA, CORD, ABRUPTION, ECTOPIC, SEPSIS, DKA, COLLAPSE];
export const SCENARIO: Record<string, Scenario> = Object.fromEntries(SCENARIOS.map((s) => [s.id, s]));

/** Pick a cause from the seed, weighted. */
export function pickCause(sc: Scenario, seed: number) {
  const total = sc.causes.reduce((n, c) => n + c.weight, 0);
  let x = ((seed * 9301 + 49297) % 233280) / 233280 * total;
  for (const c of sc.causes) { x -= c.weight; if (x <= 0) return c.id; }
  return sc.causes[0].id;
}
