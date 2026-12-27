import { Q_BLEEDING } from './pb-bleeding';
import { Q_CRITICAL } from './pb-critical';
import type { Question } from './types';

export const QUESTIONS: Question[] = [...Q_BLEEDING, ...Q_CRITICAL];
export const BY_TOPIC = (id: string) => QUESTIONS.filter((q) => q.topic === id);

/** A stable shuffle so a practice set is the same for one seed. */
export function shuffled(list: Question[], seed: number) {
  const a = [...list];
  let s = seed || 1;
  for (let i = a.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
