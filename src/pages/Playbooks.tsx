import { Link } from 'react-router-dom';
import { PLAYBOOKS } from '@/content/playbooks';
import { TopicIcon } from '@/components/ui/TopicIcon';

export default function Playbooks() {
  return (
    <div className="space-y-4">
      <div>
        <h1 className="text-2xl font-bold">Playbooks</h1>
        <p className="mt-1 text-muted-foreground">One page for each emergency: what it is, how it is recognised, the numbers that decide, the doses, and the traps. Every line links to the guideline, label or trial it comes from.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {PLAYBOOKS.map((p) => (
          <Link key={p.id} to={`/playbook/${p.id}`} className="rounded-2xl border bg-card p-4 transition hover:border-primary" style={{ borderLeft: `4px solid hsl(${p.hue} 65% 50%)` }}>
            <div className="flex items-center gap-2">
              <TopicIcon name={p.icon} className="h-5 w-5" style={{ color: `hsl(${p.hue} 65% 45%)` }} />
              <h2 className="font-semibold">{p.name}</h2>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{p.oneLiner}</p>
            <p className="mt-2 text-xs text-muted-foreground">{p.sequence.length} steps · {p.blocks.length} sections · {p.numbers.length} numbers to know</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
