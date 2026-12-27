import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { Monitor, Strip } from '@/components/sim/Monitor';
import { Button } from '@/components/ui/Button';
import { Cite } from '@/components/ui/Cite';
import { Prose } from '@/components/ui/Prose';
import { BY_SCENARIO } from '@/content/playbooks';
import { clockLabel } from '@/sim/engine';
import { ORDER } from '@/sim/orders';
import { deliver, end, place, step, type Run } from '@/sim/run';
import { SCENARIO, pickCause } from '@/sim/cases';
import { useProgress } from '@/store/progress';
import type { Benchmark, OrderGroup, SimState } from '@/sim/types';
import { cn } from '@/lib/utils';

const GROUPS: { k: OrderGroup; label: string }[] = [
  { k: 'call', label: 'Call and move' },
  { k: 'move', label: 'Position' },
  { k: 'assess', label: 'Assess' },
  { k: 'drug', label: 'Drugs' },
  { k: 'blood', label: 'Blood' },
  { k: 'procedure', label: 'Procedures' },
];

/** Did the team meet this benchmark, and when? */
export function benchmarkHit(s: SimState, b: Benchmark) {
  const direct = s.orders.find((o) => o.id === b.key);
  if (direct) return direct.at;
  const special: Record<string, () => number | undefined> = {
    causeFound: () => s.orders.find((o) => ['inspect', 'ultrasound', 'explore-uterus', 'vaginal-exam', 'fundus'].includes(o.id))?.at,
    definitive: () => s.orders.find((o) => ['balloon', 'vacuum-device', 'manual-removal', 'repair', 'replace-uterus', 'laparotomy'].includes(o.id))?.at,
    internal: () => s.orders.find((o) => ['posterior-arm', 'rubin'].includes(o.id))?.at,
    delivered: () => s.fetus.deliveredAt,
    cause: () => s.orders.find((o) => ['vaginal-exam', 'ultrasound', 'scalp-stim', 'ctg'].includes(o.id))?.at,
    action: () => s.orders.find((o) => ['cesarean', 'stop-oxytocin', 'crystalloid', 'amnioinfusion', 'terbutaline'].includes(o.id))?.at,
    source: () => s.orders.find((o) => ['explore-uterus', 'clinda-add', 'laparotomy'].includes(o.id))?.at,
    prep: () => s.orders.find((o) => ['airway', 'iv-above', 'stop-mag', 'detach-monitors'].includes(o.id))?.at,
    abx: () => (typeof s.flags.abx === 'number' ? (s.flags.abx as number) : undefined),
    bpTreated: () => (typeof s.flags.bpTreated === 'number' ? (s.flags.bpTreated as number) : undefined),
    kneeChest: () => s.orders.find((o) => ['knee-chest', 'fill-bladder'].includes(o.id))?.at,
    oxygenAvoided: () => (s.flags.harmOxygen ? undefined : 0),
    noDelivery: () => (s.flags.harmDeliver ? undefined : 0),
  };
  return special[b.key]?.();
}

export default function Sim() {
  const { id = '' } = useParams();
  const [params] = useSearchParams();
  const sc = SCENARIO[id];
  const addRun = useProgress((st) => st.addRun);
  const [seed, setSeed] = useState(() => Number(params.get('seed')) || Math.floor(Math.random() * 100000));
  const cause = useMemo(() => (sc ? pickCause(sc, seed) : ''), [sc, seed]);
  const [run, setRun] = useState<Run | null>(null);
  const [, force] = useState(0);
  const redraw = useCallback(() => force((n) => n + 1), []);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [tab, setTab] = useState<OrderGroup>('call');
  const saved = useRef(false);
  const sec = sc?.secPerTick ?? 60;

  const start = useCallback(() => {
    if (!sc) return;
    saved.current = false;
    setRun({ scenario: sc, cause, state: sc.init(cause) });
    setPlaying(true);
    setTab('call');
  }, [sc, cause]);

  useEffect(() => {
    if (!run || !playing || run.state.over) return;
    const ms = Math.max(220, 1800 / speed);
    const h = window.setInterval(() => {
      if (document.hidden) return;
      step(run);
      if (run.state.flags.deliverNow && !run.state.fetus.delivered) {
        run.state.flags.deliverNow = false;
        deliver(run, run.state.flags.hysterotomy !== undefined && !run.state.fetus.delivered ? 'Born by resuscitative hysterotomy' : 'Baby born');
      }
      redraw();
    }, ms);
    return () => window.clearInterval(h);
  }, [run, playing, speed, redraw]);

  const s = run?.state;
  useEffect(() => {
    if (!run || !s?.over || saved.current) return;
    saved.current = true;
    const bms = run.scenario.benchmarks(run.cause);
    const hits = bms.filter((b) => { const t = benchmarkHit(s, b); return t !== undefined && t <= b.by; }).length;
    addRun({
      scenario: run.scenario.id, cause: run.cause, at: Date.now(), minutes: s.t,
      motherAlive: s.outcome?.motherAlive ?? true, babyAlive: s.outcome?.babyAlive,
      hits, total: bms.length, harms: s.outcome?.motherHarm.length ?? 0,
    });
  }, [s?.over, run, s, addRun]);

  if (!sc) return <p className="py-10 text-center text-muted-foreground">No such case. <Link className="text-primary underline" to="/">Back to the board</Link></p>;
  const pb = BY_SCENARIO[sc.id];

  if (!run) {
    return (
      <div className="mx-auto max-w-3xl space-y-4">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Board</Link>
        <h1 className="text-2xl font-bold">{sc.title}</h1>
        <div className="rounded-2xl border bg-card p-4">
          <div className="text-xs uppercase tracking-wide text-muted-foreground">{sc.where}</div>
          <p className="mt-2 leading-relaxed">{sc.brief}</p>
        </div>
        <div className="rounded-2xl border p-4 text-sm">
          <p className="font-semibold">How it runs</p>
          <ul className="mt-1 space-y-1 text-muted-foreground">
            <li>One tick is {sec === 60 ? 'a minute' : `${sec} seconds`}, and the clock keeps running while you read. Pause whenever you like.</li>
            <li>Orders take time to arrive: a drug a few minutes, blood longer, theatre longer still.</li>
            <li>The cause is hidden and changes between runs. {sc.causes.length} are possible here.</li>
            <li>At the end you get your times against the times a good team takes, with the source for each.</li>
          </ul>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button onClick={start}><Play className="h-4 w-4" /> Start the case</Button>
          <Button variant="outline" onClick={() => setSeed(Math.floor(Math.random() * 100000))}>Different patient</Button>
          {pb && <Link to={`/playbook/${pb.id}`} className="inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium hover:bg-muted">Read the playbook first</Link>}
        </div>
      </div>
    );
  }

  const state = run.state;
  const tray = sc.orders.map((o) => ORDER[o]).filter(Boolean).filter((o) => o.group === tab && (!o.when || o.when(state)));
  const pending = state.orders.filter((o) => !o.done);

  return (
    <div className="mx-auto max-w-5xl space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Link to="/" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" /> Board</Link>
        <h1 className="mr-auto text-lg font-bold">{sc.title}</h1>
        <span className="rounded-lg bg-muted px-2 py-1 text-lg font-bold tabular-nums">{sec === 60 ? clockLabel(state.t) : `${(state.t * sec / 60).toFixed(2).replace('.', ':')}`}</span>
        {!state.over && (
          <>
            <Button variant="outline" onClick={() => setPlaying((p) => !p)} aria-label={playing ? 'Pause' : 'Run'}>{playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}</Button>
            <Button variant="outline" onClick={() => { step(run); if (state.flags.deliverNow) { state.flags.deliverNow = false; deliver(run, 'Baby born'); } redraw(); }} aria-label="One tick"><SkipForward className="h-4 w-4" /></Button>
            <div className="flex overflow-hidden rounded-lg border text-xs">
              {[1, 2, 4].map((x) => <button key={x} type="button" onClick={() => setSpeed(x)} className={cn('px-2 py-1', speed === x && 'bg-primary text-primary-foreground')}>{x}×</button>)}
            </div>
          </>
        )}
      </div>

      {state.over ? <Debrief run={run} onAgain={() => { setSeed(Math.floor(Math.random() * 100000)); setRun(null); }} /> : (
        <>
          <Monitor s={state} />
          <Strip s={state} secPerTick={sec} />
          <div className="grid gap-3 lg:grid-cols-[1fr_320px]">
            <div className="rounded-2xl border bg-card p-3">
              <div className="mb-2 flex flex-wrap gap-1">
                {GROUPS.filter((g) => sc.orders.some((o) => ORDER[o]?.group === g.k)).map((g) => (
                  <button key={g.k} type="button" onClick={() => setTab(g.k)} className={cn('rounded-lg px-2.5 py-1 text-xs font-medium', tab === g.k ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground')}>{g.label}</button>
                ))}
              </div>
              <div className="grid gap-1.5 sm:grid-cols-2">
                {tray.map((o) => {
                  const placed = state.orders.find((x) => x.id === o.id);
                  const busy = placed && !placed.done;
                  return (
                    <button
                      key={o.id}
                      type="button"
                      disabled={Boolean(placed && !o.repeat)}
                      onClick={() => { place(state, o.id); redraw(); }}
                      className={cn('rounded-xl border p-2 text-left text-sm transition disabled:opacity-45', !placed && 'hover:border-primary hover:bg-primary/5', busy && 'border-amber-500/60')}
                    >
                      <span className="font-medium">{o.label}</span>
                      {o.sub && <span className="block text-[11px] text-muted-foreground">{o.sub}</span>}
                      {busy && <span className="block text-[11px] text-amber-600 dark:text-amber-400">arrives in {placed!.effectAt - state.t}</span>}
                      {placed?.done && !o.repeat && <span className="block text-[11px] text-emerald-600 dark:text-emerald-400">done at {clockLabel(placed.at)}</span>}
                    </button>
                  );
                })}
              </div>
              {pending.length > 0 && <p className="mt-2 text-[11px] text-muted-foreground">{pending.length} order{pending.length > 1 ? 's' : ''} on the way.</p>}
              <div className="mt-3 flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => { end(run, 'You stopped the case.'); redraw(); }}>End and debrief</Button>
              </div>
            </div>
            <div className="rounded-2xl border bg-card p-3">
              <h2 className="mb-1 text-sm font-semibold">What is happening</h2>
              <ol className="max-h-[420px] space-y-1.5 overflow-y-auto text-sm" aria-live="polite">
                {[...state.log].reverse().map((l, i) => (
                  <li key={i} className={cn('flex gap-2', l.kind === 'harm' && 'text-rose-600 dark:text-rose-400', l.kind === 'good' && 'text-emerald-700 dark:text-emerald-400', l.kind === 'you' && 'text-muted-foreground')}>
                    <span className="shrink-0 tabular-nums opacity-60">{sec === 60 ? clockLabel(l.t) : `${l.t * sec}s`}</span>
                    <span>{l.text}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function Debrief({ run, onAgain }: { run: Run; onAgain: () => void }) {
  const s = run.state;
  const sc = run.scenario;
  const sec = sc.secPerTick ?? 60;
  const bms = sc.benchmarks(run.cause);
  const pb = BY_SCENARIO[sc.id];
  const out = s.outcome!;
  const fmt = (t: number) => (sec === 60 ? `${t} min` : `${t * sec} s`);
  return (
    <div className="space-y-3">
      <div className={cn('rounded-2xl border p-4', out.motherAlive ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-rose-500/60 bg-rose-500/10')}>
        <h2 className="text-lg font-bold">{out.motherAlive ? 'She came through it.' : 'She did not survive this run.'}</h2>
        <p className="mt-1 text-sm">{out.reason}</p>
        {out.babyNote && <p className="mt-1 text-sm">{out.babyNote}</p>}
        {out.motherHarm.length > 0 && (
          <ul className="mt-2 space-y-1 text-sm">
            {out.motherHarm.map((h) => <li key={h} className="flex gap-2"><span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-current" />{h}</li>)}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <h3 className="font-semibold">Your times against a good team&apos;s</h3>
        <ul className="mt-2 divide-y">
          {bms.map((b) => {
            const t = benchmarkHit(s, b);
            const ok = t !== undefined && t <= b.by;
            return (
              <li key={b.key} className="py-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-medium">{b.label}</span>
                  <span className={cn('text-sm tabular-nums', ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400')}>
                    {t === undefined ? 'not done' : `at ${fmt(t)}`} <span className="text-muted-foreground">(by {fmt(b.by)})</span>
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-muted-foreground">{b.why} <Cite ids={b.src} /></p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-2xl border bg-card p-4">
        <h3 className="font-semibold">What this case teaches</h3>
        <Prose className="mt-1" body={sc.teaching.map((x) => `- ${x}`).join('\n')} />
        <div className="mt-2"><Cite ids={sc.src} /></div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button onClick={onAgain}><RotateCcw className="h-4 w-4" /> Run it again with another cause</Button>
        {pb && <Link to={`/playbook/${pb.id}`} className="inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium hover:bg-muted">Read the {pb.short.toLowerCase()} playbook</Link>}
        <Link to="/practice" className="inline-flex items-center rounded-xl border px-4 py-2 text-sm font-medium hover:bg-muted">Questions on this</Link>
      </div>
    </div>
  );
}
