import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

/** **bold**, [[playbook-id]] links and "- " lists, nothing else. */
const inline = (t: string, key: string): ReactNode[] =>
  t.split(/(\*\*[^*]+\*\*|\[\[[a-z-]+\]\])/g).filter(Boolean).map((x, i) => {
    if (x.startsWith('**')) return <strong key={`${key}b${i}`}>{x.slice(2, -2)}</strong>;
    if (x.startsWith('[[')) {
      const id = x.slice(2, -2);
      return <Link key={`${key}l${i}`} to={`/playbook/${id}`} className="font-medium text-primary hover:underline">{id.replace(/-/g, ' ')}</Link>;
    }
    return <span key={`${key}t${i}`}>{x}</span>;
  });

export function Prose({ body, className = '' }: { body: string; className?: string }) {
  const out: ReactNode[] = [];
  let list: string[] = [];
  const flush = () => {
    if (!list.length) return;
    out.push(
      <ul key={`l${out.length}`} className="my-1 space-y-1">
        {list.map((l, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-current opacity-60" />
            <span>{inline(l, `${out.length}-${i}`)}</span>
          </li>
        ))}
      </ul>,
    );
    list = [];
  };
  body.split('\n').forEach((raw, i) => {
    const l = raw.trim();
    if (l.startsWith('- ')) list.push(l.slice(2));
    else { flush(); if (l) out.push(<p key={`p${i}`}>{inline(l, `p${i}`)}</p>); }
  });
  flush();
  return <div className={`space-y-2 text-sm leading-relaxed ${className}`}>{out}</div>;
}
