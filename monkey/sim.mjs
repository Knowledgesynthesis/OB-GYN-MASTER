// usage: node run.mjs <shard> <shards> <steps>
import { createRequire } from 'module';
const require = createRequire('/home/claude/testkit/');
const { JSDOM } = require('jsdom');
const [shard, shards, steps] = process.argv.slice(2).map(Number);
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/', pretendToBeVisual: true });
const w = dom.window; const g = globalThis;
for (const k of ['window', 'document', 'HTMLElement', 'SVGElement', 'Element', 'Node', 'Event', 'MouseEvent', 'KeyboardEvent', 'localStorage', 'CustomEvent', 'MutationObserver', 'getComputedStyle', 'HTMLInputElement', 'HTMLSelectElement', 'DOMRect'])
  if (k === 'window' || w[k]) Object.defineProperty(g, k, { value: k === 'window' ? w : w[k], configurable: true, writable: true });
Object.defineProperty(g, 'navigator', { value: w.navigator, configurable: true });
g.IS_REACT_ACT_ENVIRONMENT = true;
const rafs = new Map(); let rid = 0; let now = 0;
g.requestAnimationFrame = w.requestAnimationFrame = (f) => { rafs.set(++rid, f); return rid; };
g.cancelAnimationFrame = w.cancelAnimationFrame = (i) => rafs.delete(i);
const tick = (n = 2) => { for (let i = 0; i < n; i++) { now += 40; const l = [...rafs.values()]; rafs.clear(); l.forEach((f) => f(now)); } };
w.matchMedia = g.matchMedia = () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} });
w.scrollTo = g.scrollTo = () => {}; w.confirm = g.confirm = () => true;
w.Element.prototype.scrollIntoView = () => {};
w.Element.prototype.getBoundingClientRect = () => ({ x: 0, y: 0, left: 0, top: 0, right: 360, bottom: 240, width: 360, height: 240, toJSON() {} });
const problems = new Map(); let where = '';
const add = (m) => { const k = `${where} :: ${m}`.slice(0, 320); problems.set(k, (problems.get(k) ?? 0) + 1); };
console.error = (...a) => /ReactDOMTestUtils.act/.test(String(a[0])) ? 0 : add('console.error ' + a.map(String).join(' ').slice(0, 240));
console.warn = (...a) => { const s = a.map(String).join(' '); if (!/React Router Future Flag/.test(s)) add('console.warn ' + s.slice(0, 200)); };
w.addEventListener('error', (e) => add('window error ' + (e.error?.stack ?? e.message).slice(0, 260)));
process.on('uncaughtException', (e) => add('uncaught ' + (e.stack ?? e).slice(0, 260)));
const M = require('/tmp/monkey/app.cjs'); const { React, createRoot, act, App, SCENARIOS, PLAYBOOKS } = M;
const bad = /\bNaN\b|\bundefined\b|\bInfinity\b|\[object Object\]/;
const inspect = (root) => {
  const t = root.textContent ?? ''; const m = bad.exec(t);
  if (m) add(`text ${m[0]}: …${t.slice(Math.max(0, m.index - 60), m.index + 40)}…`);
  for (const el of root.querySelectorAll('svg *, [style]')) for (const a of el.attributes) if (bad.test(a.value)) { add(`attr <${el.tagName} ${a.name}="${a.value.slice(0, 60)}">`); break; }
  for (const el of root.querySelectorAll('rect,circle,ellipse')) for (const n of ['width', 'height', 'r']) { const v = el.getAttribute(n); if (v !== null && parseFloat(v) < 0) add(`negative ${el.tagName} ${n}=${v}`); }
  for (const el of root.querySelectorAll('polyline,path')) { const d = el.getAttribute('points') ?? el.getAttribute('d') ?? ''; if (bad.test(d)) add(`broken path on ${el.tagName}`); }
};
const rng = (s) => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
const poke = async (root, r) => {
  const els = [...root.querySelectorAll('button:not([disabled]),input,a[href^="/"]')];
  if (!els.length) return;
  const el = els[Math.floor(r() * els.length)];
  await act(async () => {
    el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, button: 0, cancelable: true, view: w }));
  });
  await act(async () => { tick(2); await new Promise((q) => setTimeout(q, 2)); });
};
class Catch extends React.Component { constructor(p) { super(p); this.state = { e: null }; } static getDerivedStateFromError(e) { return { e }; } componentDidCatch(e) { add('render crash ' + String(e?.stack ?? e).slice(0, 240)); } render() { return this.state.e ? null : this.props.children; } }
const paths = SCENARIOS.map((s) => '/sim/' + s.id).filter((_, i) => i % shards === shard);
let n = 0; const t0 = Date.now();
for (const p of paths) {
  for (let seedN = 0; seedN < 4; seedN++) {
    where = p + '#' + seedN;
    w.history.pushState({}, '', p);
    const host = w.document.createElement('div'); w.document.body.appendChild(host);
    const root = createRoot(host); const r = rng(p.length * 97 + seedN * 131 + 5);
    await act(async () => { root.render(React.createElement(Catch, null, React.createElement(App))); });
    for (let i = 0; i < 5; i++) await act(async () => { await new Promise((q) => setTimeout(q, 6)); });
    const main = host.querySelector('main') ?? host;
    inspect(host);
    if ((main.textContent ?? '').length < 40) add('page looks empty');
    if (/That page is not here/.test(main.textContent ?? '') && p !== '/nope') add('fell through to the not-found page');
    // click Start the case, then order things while the clock runs
    const startBtn = [...main.querySelectorAll('button')].find((b) => /Start the case/.test(b.textContent));
    if (!startBtn) add('no Start button on the case page');
    else { await act(async () => { startBtn.dispatchEvent(new w.MouseEvent('click', { bubbles: true, view: w })); }); await act(async () => { await new Promise((q) => setTimeout(q, 5)); }); }
    if (!/What is happening/.test(host.textContent ?? '')) add('the run did not start');
    const stepBtn = () => [...host.querySelectorAll('button[aria-label="One tick"]')][0];
    for (let i = 0; i < steps; i++) {
      const tray = [...host.querySelectorAll('button:not([disabled])')].filter((b) => !/Board|Different patient|End and debrief|Run it again|playbook|Questions on this/i.test(b.textContent ?? ''));
      if (tray.length) { const el = tray[Math.floor(r() * tray.length)]; await act(async () => { el.dispatchEvent(new w.MouseEvent('click', { bubbles: true, view: w })); }); await act(async () => { tick(1); await new Promise((q) => setTimeout(q, 2)); }); n++; }
      const sb = stepBtn();
      if (sb) { await act(async () => { sb.dispatchEvent(new w.MouseEvent('click', { bubbles: true, view: w })); }); }
      if (i % 6 === 5) inspect(host);
    }
    const endBtn = [...host.querySelectorAll('button')].find((b) => /End and debrief/.test(b.textContent));
    if (endBtn) { await act(async () => { endBtn.dispatchEvent(new w.MouseEvent('click', { bubbles: true, view: w })); }); await act(async () => { await new Promise((q) => setTimeout(q, 5)); }); }
    const txt = host.textContent ?? '';
    if (!/times against a good team/.test(txt)) add('no debrief after the run ended');
    if (!/(by \d+ min|by \d+ s)/.test(txt)) add('the debrief shows no target times');
    inspect(host);
    await act(async () => { root.unmount(); }); host.remove(); rafs.clear();
  }
}
process.stdout.write(`shard ${shard}: ${n} clicks over ${paths.length} pages, ${((Date.now() - t0) / 1000).toFixed(0)} s, ${problems.size} problems\n` + [...problems].map(([k, c]) => `  ${c}x ${k}`).join('\n') + '\n');
process.exit(0);
