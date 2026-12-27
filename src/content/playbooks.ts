import { PB_BLEEDING } from './pb-bleeding';
import { PB_CRITICAL } from './pb-critical';
import type { Playbook } from './types';

/** Teaching order: what you meet first on a shift, then the rarer and harder. */
const ORDER = ['pph', 'eclampsia', 'tracing', 'dystocia', 'cord', 'abruption', 'ectopic', 'sepsis', 'dka', 'collapse'];

export const PLAYBOOKS: Playbook[] = [...PB_BLEEDING, ...PB_CRITICAL].sort((a, b) => ORDER.indexOf(a.id) - ORDER.indexOf(b.id));
export const PLAYBOOK: Record<string, Playbook> = Object.fromEntries(PLAYBOOKS.map((p) => [p.id, p]));
export const BY_SCENARIO: Record<string, Playbook> = Object.fromEntries(PLAYBOOKS.filter((p) => p.scenario).map((p) => [p.scenario as string, p]));
