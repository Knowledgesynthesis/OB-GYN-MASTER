import { Link, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { ArrowLeft, Play } from 'lucide-react';
import { PLAYBOOK } from '@/content/playbooks';
import { BY_TOPIC } from '@/content/questions';
import { QuizRunner } from '@/components/quiz/QuizRunner';
import { Cite } from '@/components/ui/Cite';
import { Prose } from '@/components/ui/Prose';
import { TopicIcon } from '@/components/ui/TopicIcon';
import { useProgress } from '@/store/progress';

export default function PlaybookPage() {
  const { id = '' } = useParams();
  const p = PLAYBOOK[id];
  const markRead = useProgress((s) => s.markRead);
  useEffect(() => { if (p) markRead(p.id); }, [p, markRead]);
  if (!p) return <p className="py-10 text-center text-muted-foreground">No such playbook. <Link to="/playbooks" className="text-primary underline">All playbooks</Link></p>;
  const qs = BY_TOPIC(p.id);
  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <Link to="/playbooks" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Playbooks</Link>
      <header>
        <div className="flex items-center gap-2">
          <TopicIcon name={p.icon} className="h-6 w-6" style={{ color: `hsl(${p.hue} 65% 45%)` }} />
          <h1 className="text-2xl font-bold">{p.name}</h1>
        </div>
        <p className="mt-2 text-muted-foreground">{p.oneLiner}</p>
        {p.scenario && (
          <Link to={`/sim/${p.scenario}`} className="mt-3 inline-flex items-center gap-1.5 rounded-xl bg-primary px-3 py-1.5 text-sm font-medium text-primary-foreground hover:opacity-90">
            <Play className="h-4 w-4" /> Run this one on the ward
          </Link>
        )}
      </header>

      <section className="rounded-2xl border bg-card p-4" style={{ borderTop: `3px solid hsl(${p.hue} 65% 50%)` }}>
        <h2 className="font-semibold">The sequence</h2>
        <ol className="mt-2 space-y-1.5 text-sm">
          {p.sequence.map((x, i) => (
            <li key={i} className="flex gap-2">
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[11px] font-bold tabular-nums">{i + 1}</span>
              <span>{x}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="grid gap-2 sm:grid-cols-2">
        {p.numbers.map((n) => (
          <div key={n.label} className="rounded-xl border p-3">
            <div className="text-xs uppercase tracking-wide text-muted-foreground">{n.label}</div>
            <div className="font-semibold">{n.value}</div>
            <Cite ids={n.src} className="mt-1" />
          </div>
        ))}
      </section>

      {p.blocks.map((b) => (
        <section key={b.title} className="rounded-2xl border bg-card p-4">
          <h2 className="font-semibold">{b.title}{' '}{b.varies && <span className="ml-2 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">practice varies</span>}</h2>
          <Prose className="mt-1" body={b.body} />
          <div className="mt-2"><Cite ids={b.src} /></div>
        </section>
      ))}

      <section className="rounded-2xl border border-rose-500/40 bg-rose-500/5 p-4">
        <h2 className="font-semibold">Traps</h2>
        <ul className="mt-1 space-y-1 text-sm">
          {p.traps.map((t) => <li key={t} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />{t}</li>)}
        </ul>
      </section>

      {qs.length > 0 && (
        <section className="rounded-2xl border bg-card p-4">
          <h2 className="mb-2 font-semibold">{qs.length} questions on this</h2>
          <QuizRunner questions={qs} />
        </section>
      )}
    </div>
  );
}
