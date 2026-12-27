# OB/GYN Master: the labor ward simulator

Ten obstetric emergencies, run as whole patients on a clock. The site is for residents, students, midwives, nurses and the emergency and family physicians who meet these patients without an obstetrician in the room.

Live: https://ob-gyn-master.vercel.app

The reference side of obstetrics and gynecology (62 topics, 198 interactive tools) lives on its sister site, [obgyn-master](https://obgyn-master.vercel.app). This one is for practising the emergencies.

## What it does

- **Ten cases**: postpartum hemorrhage, eclampsia, the tracing that will not settle, shoulder dystocia, cord prolapse, bleeding in late pregnancy, ruptured ectopic pregnancy, maternal sepsis, ketoacidosis in pregnancy, and collapse with cardiac arrest.
- **The cause is hidden** and changes between runs: 2 to 4 per case, 26 in all. A firm uterus that keeps bleeding is not atony, and the simulator will not tell you which patient you have.
- **Time is real**: the clock runs while you think, a drug takes a few minutes, blood takes longer, theatre longer still. One case runs in 15-second ticks because a shoulder dystocia does.
- **A generated tracing**: the fetal heart rate strip is drawn from the model behind the patient, so the baseline, variability and decelerations follow what you do and what you leave undone.
- **Orders that can harm**: routine oxygen with a normal saturation, methylergonovine in hypertension, fundal pressure in a dystocia, insulin before potassium, a full arrest dose of epinephrine in local anesthetic toxicity. Each one is scored.
- **A debrief**: your times against the times a good team takes, each with the guideline, label or trial behind it.
- **Ten playbooks** with the sequence, the doses, the numbers to know and the traps, plus 60 board-style questions.

## Running it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type check, content check, then build
npm run check    # the content and engine check on its own
```

`npm run check` verifies that every fact, question and benchmark carries a known source, that every scenario reaches an ending from every cause both when nothing is ordered and when everything is, that no value comes out as NaN or undefined, and that the engine's arithmetic still reproduces its hand-worked values.

## How it is put together

```
src/sim/engine.ts        the physiology: circulation, labs, the fetal reserve, cord pH
src/sim/orders.ts        every order on the ward, with its delay and its effect
src/sim/cases/*.ts       the ten scenarios: hidden causes, what each minute does, the benchmarks
src/content/pb-*.ts      the playbooks and questions
src/content/sources.ts   every source, with a note where it was read only in summary
scripts/check-content.ts the check that runs before each build
```

Progress is kept in the browser only, and the site works offline after the first visit.

## What it is not

A teaching model, not a validated patient simulator, and not a protocol. The physiology is a simplification: a real patient varies far more. Every dose here follows a label or an open guideline and is rounded for teaching. The Sources page lists what could not be confirmed in full primary text.
