import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Shell } from '@/components/layout/Shell';
import Home from '@/pages/Home';

const Sim = lazy(() => import('@/pages/Sim'));
const Playbooks = lazy(() => import('@/pages/Playbooks'));
const PlaybookPage = lazy(() => import('@/pages/PlaybookPage'));
const Practice = lazy(() => import('@/pages/Practice'));
const Sources = lazy(() => import('@/pages/Sources'));
const NotFound = lazy(() => import('@/pages/NotFound'));

/** Links from the first version of this app, which had seven reading modules. */
const OLD: [string, string][] = [
  ['/module/prenatal', '/playbooks'], ['/module/hypertension', '/playbook/eclampsia'], ['/module/labor', '/playbook/tracing'],
  ['/module/fetal-monitoring', '/playbook/tracing'], ['/module/postpartum', '/playbook/pph'], ['/module/gyn-emergencies', '/playbook/ectopic'],
  ['/module/infections', '/playbook/sepsis'], ['/assessment', '/practice'], ['/cases', '/'], ['/case', '/'], ['/glossary', '/playbooks'], ['/settings', '/sources'],
];

export default function App() {
  return (
    <BrowserRouter>
      <Shell>
        <Suspense fallback={<div className="py-20 text-center text-muted-foreground">Loading…</div>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sim/:id" element={<Sim />} />
            <Route path="/playbooks" element={<Playbooks />} />
            <Route path="/playbook/:id" element={<PlaybookPage />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/sources" element={<Sources />} />
            {OLD.flatMap(([from, to]) => [
              <Route key={from} path={from} element={<Navigate to={to} replace />} />,
              <Route key={`${from}/*`} path={`${from}/*`} element={<Navigate to={to} replace />} />,
            ])}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </Shell>
    </BrowserRouter>
  );
}
