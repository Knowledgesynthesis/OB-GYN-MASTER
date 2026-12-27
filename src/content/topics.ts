import { PLAYBOOKS } from './playbooks';

/** The quiz runner labels a question by the playbook it belongs to. */
export const TOPIC: Record<string, { name: string; hue: number }> = Object.fromEntries(
  PLAYBOOKS.map((p) => [p.id, { name: p.name, hue: p.hue }]),
);
