import { NOT_CONFIRMED, SOURCES } from '@/content/sources';
import { Button } from '@/components/ui/Button';
import { useProgress } from '@/store/progress';

export default function Sources() {
  const reset = useProgress((s) => s.reset);
  const runs = useProgress((s) => s.runs);
  const byUrl = new Map<string, (typeof SOURCES)[number]>();
  for (const s of SOURCES) { const prev = byUrl.get(s.url); if (!prev || (prev.note && !s.note)) byUrl.set(s.url, s); }
  const sorted = [...byUrl.values()].sort((a, b) => b.year - a.year || a.label.localeCompare(b.label));
  const partial = sorted.filter((s) => s.note).length;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Sources, and what the simulator is</h1>
        <p className="mt-1 text-muted-foreground">
          Every threshold, dose, interval and trial result on this site was checked in December 2026 against the guideline, label, regulation or paper it comes from:
          ACOG, SMFM, WHO, FIGO, CDC, NICE, RCOG, AHA, ASRA, AAFP and the original trials. Many ACOG bulletins are closed, so their numbers were confirmed
          in open summaries or in the trials themselves and written here in our own words. An asterisk marks one of the {partial} sources read only as an abstract or a summary.
        </p>
      </div>
      <section className="rounded-2xl border border-amber-500/40 bg-amber-500/5 p-4 text-sm">
        <h2 className="font-semibold">What this is, and what it is not</h2>
        <p className="mt-1">The engine is a teaching model. Vital signs, the tracing, the laboratory values and the cord pH move the way the sources describe, but they are a simplification: a real patient varies far more, and no simulator can be a protocol. Doses here follow the labels and open guidelines and are rounded for teaching. Use your own unit&apos;s protocol at the bedside.</p>
      </section>
      <section className="rounded-2xl border p-4 text-sm">
        <h2 className="font-semibold">Not confirmed in full text</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5">{NOT_CONFIRMED.map((x) => <li key={x}>{x}</li>)}</ul>
      </section>
      <section>
        <h2 className="mb-2 font-semibold">{sorted.length} sources</h2>
        <ul className="divide-y rounded-2xl border">
          {sorted.map((s) => (
            <li key={s.id} className="flex items-start gap-3 p-3 text-sm">
              <span className="w-12 shrink-0 font-semibold tabular-nums text-muted-foreground">{s.year}</span>
              <span className="min-w-0 flex-1">
                <a href={s.url} target="_blank" rel="noreferrer" className="font-medium text-primary hover:underline">{s.label}</a>
                {s.note && <span className="block text-xs text-muted-foreground">* {s.note}</span>}
              </span>
            </li>
          ))}
        </ul>
      </section>
      <section className="rounded-2xl border p-4 text-sm">
        <h2 className="font-semibold">Your progress</h2>
        <p className="mt-1 text-muted-foreground">{runs.length} run{runs.length === 1 ? '' : 's'} saved in this browser only. The site works offline after the first visit.</p>
        <Button variant="outline" className="mt-3" onClick={() => { if (confirm('Clear all progress?')) reset(); }}>Reset progress</Button>
      </section>
    </div>
  );
}
