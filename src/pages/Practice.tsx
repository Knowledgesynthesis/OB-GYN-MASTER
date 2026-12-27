import { useMemo, useState } from 'react';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { Button } from '@/components/ui/Button';
import { PLAYBOOKS } from '@/content/playbooks';
import { QUESTIONS, shuffled } from '@/content/questions';
import { useProgress } from '@/store/progress';
import { cn } from '@/lib/utils';

export default function Practice() {
  const answers = useProgress((s) => s.answers);
  const [pick, setPick] = useState<string>('all');
  const [seed, setSeed] = useState(1);
  const list = useMemo(() => {
    const base = pick === 'all' ? QUESTIONS : pick === 'missed' ? QUESTIONS.filter((q) => answers[q.id] === false) : QUESTIONS.filter((q) => q.topic === pick);
    return shuffled(base, seed * 7919 + pick.length);
  }, [pick, seed, answers]);
  const done = Object.keys(answers).length;
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Questions</h1>
        <p className="mt-1 text-muted-foreground">{QUESTIONS.length} board-style questions across the ten emergencies, each with the reason and the source. You have answered {done}.</p>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {[{ id: 'all', name: 'Everything' }, { id: 'missed', name: 'The ones you missed' }, ...PLAYBOOKS.map((p) => ({ id: p.id, name: p.short }))].map((o) => (
          <button key={o.id} type="button" onClick={() => { setPick(o.id); setSeed((s) => s + 1); }} className={cn('rounded-lg px-2.5 py-1 text-xs font-medium', pick === o.id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground')}>{o.name}</button>
        ))}
      </div>
      <div className="rounded-2xl border bg-card p-4">
        {list.length ? <QuizRunner key={`${pick}-${seed}`} questions={list.slice(0, 20)} showTopic /> : <p className="text-sm text-muted-foreground">Nothing here yet. Answer some questions first.</p>}
      </div>
      <Button variant="outline" onClick={() => setSeed((s) => s + 1)}>Shuffle a new set</Button>
    </div>
  );
}
