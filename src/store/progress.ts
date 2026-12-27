import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface RunRecord {
  scenario: string;
  cause: string;
  at: number;
  minutes: number;
  motherAlive: boolean;
  babyAlive?: boolean;
  hits: number;
  total: number;
  harms: number;
}

interface State {
  dark: boolean;
  answers: Record<string, boolean>;
  runs: RunRecord[];
  read: Record<string, boolean>;
  toggleDark: () => void;
  answer: (id: string, ok: boolean) => void;
  addRun: (r: RunRecord) => void;
  markRead: (id: string) => void;
  reset: () => void;
}

export const useProgress = create<State>()(
  persist(
    (set) => ({
      dark: typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-color-scheme: dark)').matches,
      answers: {},
      runs: [],
      read: {},
      toggleDark: () => set((s) => ({ dark: !s.dark })),
      answer: (id, ok) => set((s) => ({ answers: { ...s.answers, [id]: ok } })),
      addRun: (r) => set((s) => ({ runs: [...s.runs, r].slice(-60) })),
      markRead: (id) => set((s) => (s.read[id] ? s : { read: { ...s.read, [id]: true } })),
      reset: () => set({ answers: {}, runs: [], read: {} }),
    }),
    { name: 'obgyn-sim-v1', version: 1 },
  ),
);
