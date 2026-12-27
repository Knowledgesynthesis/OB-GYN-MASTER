// Content and engine check, run before every build. Exits non-zero on any failure.
import { NOT_CONFIRMED, SOURCES } from '@/content/sources';
import { PLAYBOOKS } from '@/content/playbooks';
import { QUESTIONS } from '@/content/questions';
import { SCENARIOS, pickCause } from '@/sim/cases';
import { ORDER, ORDERS } from '@/sim/orders';
import { TESTS } from '@/sim/engine';
import { deliver, place, step, type Run } from '@/sim/run';

const errs: string[] = [];
const fail = (m: string) => errs.push(m);

const ids = new Set<string>();
for (const s of SOURCES) {
  if (ids.has(s.id)) fail(`duplicate source ${s.id}`);
  ids.add(s.id);
  if (!/^https:\/\/\S+$/.test(s.url)) fail(`source ${s.id}: url is not https`);
  if (s.year < 1900 || s.year > 2027) fail(`source ${s.id}: year ${s.year}`);
}
if (!NOT_CONFIRMED.length) fail('NOT_CONFIRMED is empty');
const used = new Set<string>();
const refs = (where: string, list: string[] | undefined, required = true) => {
  if (required && !(list ?? []).length) fail(`${where}: no source`);
  (list ?? []).forEach((id) => { used.add(id); if (!ids.has(id)) fail(`${where}: unknown source ${id}`); });
};

const pbIds = new Set<string>();
for (const p of PLAYBOOKS) {
  if (pbIds.has(p.id)) fail(`duplicate playbook ${p.id}`);
  pbIds.add(p.id);
  if (p.sequence.length < 5) fail(`playbook ${p.id}: sequence too short`);
  if (p.blocks.length < 5) fail(`playbook ${p.id}: fewer than 5 blocks`);
  if (p.numbers.length < 4) fail(`playbook ${p.id}: fewer than 4 numbers`);
  if (p.traps.length < 3) fail(`playbook ${p.id}: fewer than 3 traps`);
  refs(`playbook ${p.id}`, p.src);
  p.blocks.forEach((b, i) => {
    refs(`playbook ${p.id} block ${i + 1}`, b.src);
    for (const m of b.body.matchAll(/\[\[([a-z-]+)\]\]/g)) if (!PLAYBOOKS.some((x) => x.id === m[1])) fail(`playbook ${p.id}: unknown link ${m[1]}`);
    if (/https?:\/\//.test(b.body)) fail(`playbook ${p.id} block ${i + 1}: a web address in the prose`);
  });
  p.numbers.forEach((n, i) => refs(`playbook ${p.id} number ${i + 1}`, n.src));
  if (p.scenario && !SCENARIOS.some((s) => s.id === p.scenario)) fail(`playbook ${p.id}: unknown scenario ${p.scenario}`);
}

const qIds = new Set<string>();
const perTopic: Record<string, number> = {};
let longest = 0;
for (const q of QUESTIONS) {
  if (qIds.has(q.id)) fail(`duplicate question ${q.id}`);
  qIds.add(q.id);
  refs(`question ${q.id}`, q.src);
  if (!pbIds.has(q.topic)) fail(`question ${q.id}: unknown topic ${q.topic}`);
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) fail(`question ${q.id}: answer out of range`);
  if (new Set(q.choices).size !== q.choices.length) fail(`question ${q.id}: duplicate choices`);
  if (q.choices.length < 4) fail(`question ${q.id}: fewer than 4 choices`);
  if (q.why.length < 80) fail(`question ${q.id}: explanation too short`);
  perTopic[q.topic] = (perTopic[q.topic] ?? 0) + 1;
  const max = Math.max(...q.choices.map((c) => c.length));
  if (q.choices[q.answer].length === max) longest += 1;
}
for (const p of PLAYBOOKS) if ((perTopic[p.id] ?? 0) < 5) fail(`playbook ${p.id} has ${perTopic[p.id] ?? 0} questions (fewer than 5)`);
if (longest > QUESTIONS.length / 3) fail(`the right answer is the longest choice in ${longest} of ${QUESTIONS.length} questions`);

// Orders and scenarios
const orderIds = new Set(ORDERS.map((o) => o.id));
if (orderIds.size !== ORDERS.length) fail('duplicate order id');
for (const o of ORDERS) refs(`order ${o.id}`, o.src, false);
for (const sc of SCENARIOS) {
  if (!sc.orders.length) fail(`scenario ${sc.id}: empty tray`);
  for (const id of sc.orders) if (!ORDER[id]) fail(`scenario ${sc.id}: unknown order ${id}`);
  if (new Set(sc.orders).size !== sc.orders.length) fail(`scenario ${sc.id}: an order is listed twice`);
  refs(`scenario ${sc.id}`, sc.src);
  if (sc.teaching.length < 3) fail(`scenario ${sc.id}: fewer than 3 teaching points`);
  for (const c of sc.causes) {
    const bms = sc.benchmarks(c.id);
    if (bms.length < 4) fail(`scenario ${sc.id}/${c.id}: fewer than 4 benchmarks`);
    for (const b of bms) refs(`scenario ${sc.id} benchmark ${b.key}`, b.src);
    // a run that does nothing must still finish without throwing or printing a broken number
    const run: Run = { scenario: sc, cause: c.id, state: sc.init(c.id) };
    for (let i = 0; i < sc.minutes + 2; i++) {
      step(run);
      if (run.state.flags.deliverNow && !run.state.fetus.delivered) { run.state.flags.deliverNow = false; deliver(run, 'Born'); }
    }
    if (!run.state.over) fail(`scenario ${sc.id}/${c.id}: the run never ended`);
    const text = JSON.stringify(run.state) + JSON.stringify(run.state.outcome);
    if (/NaN|Infinity|undefined,|"undefined"/.test(text)) fail(`scenario ${sc.id}/${c.id}: a value came out as NaN, Infinity or undefined`);
    for (const v of Object.values(run.state.vitals)) if (!Number.isFinite(v)) fail(`scenario ${sc.id}/${c.id}: a vital sign is not a number`);
    // and a run that orders everything in the tray must also survive
    const run2: Run = { scenario: sc, cause: c.id, state: sc.init(c.id) };
    sc.orders.forEach((id) => place(run2.state, id));
    for (let i = 0; i < sc.minutes + 2; i++) {
      step(run2);
      if (run2.state.flags.deliverNow && !run2.state.fetus.delivered) { run2.state.flags.deliverNow = false; deliver(run2, 'Born'); }
    }
    if (!run2.state.over) fail(`scenario ${sc.id}/${c.id}: the everything run never ended`);
    if (/NaN|Infinity/.test(JSON.stringify(run2.state))) fail(`scenario ${sc.id}/${c.id}: NaN or Infinity in the everything run`);
  }
  // every cause must be reachable from some seed
  const seen = new Set<string>();
  for (let seed = 0; seed < 400; seed++) seen.add(pickCause(sc, seed));
  for (const c of sc.causes) if (!seen.has(c.id)) fail(`scenario ${sc.id}: cause ${c.id} never comes up`);
}

const near = (name: string, got: number, want: number, tol: number) => { if (!(Math.abs(got - want) <= tol)) fail(`${name}: got ${got}, want ${want}`); };
for (const [name, got, want, tol] of TESTS) near(name, got, want, tol);
if (TESTS.length < 8) fail('fewer than 8 engine self-tests');

const unused = SOURCES.filter((s) => !used.has(s.id)).map((s) => s.id);
if (unused.length) fail(`sources cited nowhere: ${unused.join(', ')}`);

if (errs.length) {
  console.error(`Content check failed (${errs.length}):\n- ${errs.join('\n- ')}`);
  process.exit(1);
}
console.log(`Content OK: ${SOURCES.length} sources, ${PLAYBOOKS.length} playbooks, ${QUESTIONS.length} questions, ${SCENARIOS.length} scenarios, ${ORDERS.length} orders, ${TESTS.length} engine tests.`);
