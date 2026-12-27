import { useMemo } from 'react';
import { map, shockIndex } from '@/sim/engine';
import type { SimState } from '@/sim/types';
import { cn } from '@/lib/utils';

function Tile({ label, value, unit, tone, hint }: { label: string; value: string | number; unit?: string; tone?: 'ok' | 'warn' | 'bad'; hint?: string }) {
  return (
    <div className={cn('rounded-xl border px-2.5 py-2', tone === 'bad' ? 'border-rose-500/60 bg-rose-500/10' : tone === 'warn' ? 'border-amber-500/50 bg-amber-500/10' : 'bg-card')}>
      <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className="text-xl font-bold tabular-nums leading-tight">
        {value}
        {unit && <span className="ml-0.5 text-[11px] font-medium text-muted-foreground">{unit}</span>}
      </div>
      {hint && <div className="text-[10px] text-muted-foreground">{hint}</div>}
    </div>
  );
}

/** A generated fetal heart rate strip: 10 minutes of paper, redrawn each tick. */
export function Strip({ s, secPerTick }: { s: SimState; secPerTick: number }) {
  const f = s.fetus;
  const W = 600, H = 150, TOCO = 52;
  const pts = useMemo(() => {
    const n = 300;
    const amp = f.variability === 'absent' ? 0.6 : f.variability === 'minimal' ? 2.5 : f.variability === 'marked' ? 14 : 9;
    const perCtx = f.ctx > 0 ? Math.max(60, 600 / Math.max(1, f.ctx)) : 600;
    const fhr: string[] = [];
    const toco: string[] = [];
    let seed = (s.t * 7919 + 13) >>> 0;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296 - 0.5; };
    for (let i = 0; i < n; i++) {
      const sec = (i / n) * 600;
      const phase = (sec % perCtx) / perCtx;
      const ctxStrength = f.ctx > 0 ? Math.max(0, Math.sin(Math.PI * Math.min(1, phase / 0.35))) : 0;
      let v = f.baseline + amp * (Math.sin(sec / 7) * 0.5 + rnd() * 1.4);
      const depth = f.decel === 'late' ? 25 : f.decel === 'variable' ? 45 : f.decel === 'early' ? 18 : f.decel === 'prolonged' ? 55 : 0;
      if (depth && f.ctx > 0) {
        const shift = f.decel === 'late' ? 0.18 : 0;
        const p = Math.max(0, Math.sin(Math.PI * Math.min(1, Math.max(0, phase - shift) / 0.35)));
        v -= depth * (f.decel === 'variable' ? (p > 0.4 ? 1 : 0) : p);
      }
      if (f.decel === 'bradycardia') v = f.baseline + amp * rnd();
      if (f.accels && Math.floor(sec / 180) % 2 === 1 && phase > 0.6 && phase < 0.8) v += 18;
      const y = 10 + (200 - Math.max(50, Math.min(200, v))) / 160 * (H - TOCO - 20);
      fhr.push(`${((i / n) * W).toFixed(1)},${y.toFixed(1)}`);
      toco.push(`${((i / n) * W).toFixed(1)},${(H - 4 - ctxStrength * (TOCO - 12)).toFixed(1)}`);
    }
    return { fhr: fhr.join(' '), toco: toco.join(' ') };
  }, [s.t, f.baseline, f.variability, f.decel, f.ctx, f.accels]);

  if (!f.present || f.delivered) return null;
  return (
    <div className="rounded-xl border bg-card p-2">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-semibold">Fetal heart rate, ten minutes of paper</span>
        <span className="text-muted-foreground">baseline {f.baseline}, {f.variability} variability, {f.decel === 'none' ? 'no decelerations' : `${f.decel} decelerations`}, {f.ctx} contractions in 10 min</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" role="img" aria-label={`Fetal heart rate ${f.baseline} beats per minute, ${f.variability} variability, ${f.decel} decelerations, ${f.ctx} contractions in ten minutes`}>
        {[60, 90, 120, 150, 180].map((v) => {
          const y = 10 + (200 - v) / 160 * (H - TOCO - 20);
          return <g key={v}><line x1={0} x2={W} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.13} /><text x={2} y={y - 2} fontSize={8} fill="currentColor" opacity={0.5}>{v}</text></g>;
        })}
        {[110, 160].map((v) => { const y = 10 + (200 - v) / 160 * (H - TOCO - 20); return <line key={v} x1={0} x2={W} y1={y} y2={y} stroke="currentColor" strokeOpacity={0.3} strokeDasharray="4 4" />; })}
        {Array.from({ length: 11 }, (_, i) => <line key={i} x1={(i / 10) * W} x2={(i / 10) * W} y1={0} y2={H} stroke="currentColor" strokeOpacity={0.08} />)}
        <polyline points={pts.fhr} fill="none" stroke="hsl(var(--primary))" strokeWidth={1.6} strokeLinejoin="round" />
        <line x1={0} x2={W} y1={H - TOCO} y2={H - TOCO} stroke="currentColor" strokeOpacity={0.25} />
        <polyline points={pts.toco} fill="none" stroke="currentColor" strokeOpacity={0.55} strokeWidth={1.3} />
        <text x={W - 2} y={H - TOCO - 3} fontSize={8} textAnchor="end" fill="currentColor" opacity={0.5}>contractions</text>
      </svg>
      <p className="mt-1 text-[11px] text-muted-foreground">Paper at 3 cm a minute. The strip is drawn from the model behind this patient and redrawn every tick{secPerTick !== 60 ? `, and one tick here is ${secPerTick} seconds` : ''}.</p>
    </div>
  );
}

export function Monitor({ s }: { s: SimState }) {
  const si = shockIndex(s.vitals);
  const m = map(s.vitals);
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        <Tile label="Pulse" value={s.vitals.hr} unit="/min" tone={s.vitals.hr > 120 ? 'bad' : s.vitals.hr > 100 ? 'warn' : 'ok'} />
        <Tile label="Pressure" value={`${s.vitals.sbp}/${s.vitals.dbp}`} tone={s.vitals.sbp >= 160 || s.vitals.sbp < 90 ? 'bad' : s.vitals.sbp < 100 || s.vitals.sbp >= 140 ? 'warn' : 'ok'} hint={`mean ${Math.round(m)}`} />
        <Tile label="Saturation" value={s.vitals.spo2} unit="%" tone={s.vitals.spo2 < 92 ? 'bad' : s.vitals.spo2 < 95 ? 'warn' : 'ok'} />
        <Tile label="Breathing" value={s.vitals.rr} unit="/min" tone={s.vitals.rr > 24 ? 'warn' : 'ok'} />
        <Tile label="Temperature" value={s.vitals.tempC.toFixed(1)} unit="°C" tone={s.vitals.tempC >= 38 ? 'bad' : s.vitals.tempC >= 37.5 ? 'warn' : 'ok'} />
        <Tile label="Shock index" value={si.toFixed(2)} tone={si >= 1.7 ? 'bad' : si >= 0.9 ? 'warn' : 'ok'} hint={si >= 0.9 ? 'raised' : 'reassuring'} />
      </div>
      {s.loss > 0 && (s.flags.concealed ? (
        <div className="rounded-xl border bg-card p-2 text-xs">
          <span className="font-semibold">Visible loss</span>
          <span className="float-right tabular-nums">little or none</span>
          <p className="mt-1 text-[11px] text-muted-foreground">What you can see is not what she has lost. Pain, tone and the pulse run ahead of the drape.</p>
        </div>
      ) : (
        <div className="rounded-xl border bg-card p-2">
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold">{s.flags.qbl ? 'Weighed loss' : 'Loss, by eye'}</span>
            <span className="tabular-nums">{s.flags.qbl ? Math.round(s.loss) : `about ${Math.round((s.loss * 0.6) / 50) * 50}`} mL{s.bleedRate > 0 ? `, ${Math.round(s.bleedRate)} mL a minute` : ''}</span>
          </div>
          <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-rose-500 transition-all" style={{ width: `${Math.min(100, (s.loss / 3000) * 100)}%` }} />
          </div>
          {!s.flags.qbl && <p className="mt-1 text-[11px] text-muted-foreground">Nobody has weighed it. Visual estimates run 33 to 50% low.</p>}
        </div>
      ))}
      {s.vitals.gcsDrop > 0 && <div className="rounded-xl border border-rose-500/50 bg-rose-500/10 p-2 text-sm">{s.vitals.gcsDrop === 2 ? 'She is unresponsive.' : 'She is drowsy and slow to answer.'}</div>}
    </div>
  );
}
