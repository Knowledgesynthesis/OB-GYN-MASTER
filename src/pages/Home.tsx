import { Link } from 'react-router-dom';
import { Activity, BookOpen, Clock } from 'lucide-react';
import { SCENARIOS } from '@/sim/cases';
import { BY_SCENARIO } from '@/content/playbooks';
import { useProgress } from '@/store/progress';
import { cn } from '@/lib/utils';

export default function Home() {
  const runs = useProgress((s) => s.runs);
  const best = (id: string) => {
    const mine = runs.filter((r) => r.scenario === id);
    if (!mine.length) return null;
    return mine.reduce((a, b) => (b.hits / b.total > a.hits / a.total ? b : a));
  };
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border bg-card p-5">
        <h1 className="text-2xl font-bold sm:text-3xl">The labor ward, on a clock</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Ten obstetric emergencies as whole patients. The clock runs while you think, orders take the time they really take,
          the cause is hidden and changes between runs, and the tracing is drawn from the patient rather than replayed. At the end you get your
          times against the times a good team takes, each one with the guideline or trial it comes from.
        </p>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <Link to="/playbooks" className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-medium hover:bg-muted"><BookOpen className="h-4 w-4" /> Playbooks</Link>
          <Link to="/practice" className="inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-medium hover:bg-muted"><Activity className="h-4 w-4" /> Questions</Link>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-bold">The board</h2>
        <div className="grid gap-3 md:grid-cols-2">
          {SCENARIOS.map((sc) => {
            const pb = BY_SCENARIO[sc.id];
            const b = best(sc.id);
            return (
              <div key={sc.id} className="flex flex-col rounded-2xl border bg-card p-4" style={{ borderTop: `3px solid hsl(${pb?.hue ?? 200} 65% 50%)` }}>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold">{sc.title}</h3>
                  <span className={cn('shrink-0 rounded-full px-2 py-0.5 text-[11px] font-medium', sc.level === 'hard' ? 'bg-rose-500/15 text-rose-700 dark:text-rose-300' : 'bg-muted text-muted-foreground')}>{sc.level === 'hard' ? 'harder' : 'core'}</span>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{sc.board}</p>
                <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" /> {sc.secPerTick === 15 ? 'a six-minute drill in 15-second ticks' : `up to ${sc.minutes} minutes of ward time`} · {sc.causes.length} possible causes</p>
                {b && <p className="mt-1 text-xs">Best run: {b.hits} of {b.total} steps on time{b.harms ? `, ${b.harms} thing${b.harms > 1 ? 's' : ''} that harmed her` : ''}.</p>}
                <div className="mt-auto flex gap-2 pt-3">
                  <Link to={`/sim/${sc.id}`} className="flex-1 rounded-xl bg-primary px-3 py-1.5 text-center text-sm font-medium text-primary-foreground hover:opacity-90">Take the call</Link>
                  {pb && <Link to={`/playbook/${pb.id}`} className="rounded-xl border px-3 py-1.5 text-sm font-medium hover:bg-muted">Playbook</Link>}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
