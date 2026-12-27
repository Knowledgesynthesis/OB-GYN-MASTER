import { clamp, log } from '../engine';
import { baseState } from '../run';
import type { Scenario, SimState } from '../types';

const F = (s: SimState, k: string) => Boolean(s.flags[k]);

export const DKA: Scenario = {
  id: 'dka',
  title: 'Vomiting at 28 weeks',
  board: 'Triage, type 1 diabetes, vomiting since last night',
  where: 'Triage bay 1',
  minutes: 90,
  level: 'hard',
  brief:
    'G1, 28+3, type 1 diabetes on a pump, 66 kg. Vomiting since last night, the pump site looks red, and her meter reads 248 mg/dL. She was given betamethasone yesterday for a short cervix. The tracing shows minimal variability with shallow late decelerations.',
  causes: [
    { id: 'classic', label: 'Diabetic ketoacidosis with a glucose of 248 mg/dL', weight: 3 },
    { id: 'euglycemic', label: 'Ketoacidosis with a glucose of 168 mg/dL', weight: 2 },
  ],
  init: (cause) => {
    const s = baseState({
      vitals: { hr: 118, sbp: 104, dbp: 62, rr: 28, spo2: 99, tempC: 37.2, gcsDrop: 0 },
      labs: { hb: 11.0, platelets: 260, fibrinogen: 480, lactate: 2.0, ph: 7.12, glucose: cause === 'euglycemic' ? 168 : 248, potassium: 3.1, creatinine: 1.0, ast: 24, anionGap: 22, drawnAt: -1 },
      fetus: { present: true, weeks: 28, reserve: 58, baseline: 165, variability: 'minimal', decel: 'late', accels: false, ctx: 1, delivered: false },
      cervixCm: 1,
      station: -3,
    });
    s.flags.weightKg = 66;
    s.flags.placentaFailing = true;
    s.flags.insult = 1.2;
    s.flags.scanText = 'A fetus of about 1,150 g, normal fluid, and a cervix of 22 mm.';
    s.flags.examText = 'The cervix is closed.';
    log(s, 'She is breathing deeply and says she cannot keep water down.', 'patient');
    return s;
  },
  tick: (s) => {
    const fluids = s.given.crystalloid;
    const k = s.labs.potassium;
    if (F(s, 'insulinOn')) {
      s.labs.glucose = clamp(s.labs.glucose - (F(s, 'dextrose') ? 1.2 : 3.0), 55, 600);
      s.labs.anionGap = clamp(s.labs.anionGap - 0.14, 8, 30);
      s.labs.ph = clamp(s.labs.ph + 0.004, 6.8, 7.45);
      s.labs.potassium = clamp(k - 0.012 + (F(s, 'potassium-given') ? 0.02 : 0), 1.8, 6);
    } else {
      s.labs.anionGap = clamp(s.labs.anionGap + 0.05, 8, 34);
      s.labs.ph = clamp(s.labs.ph - 0.0016, 6.7, 7.45);
    }
    if (fluids > 0) { s.vitals.hr = clamp(s.vitals.hr - 0.25, 70, 160); s.labs.glucose = clamp(s.labs.glucose - 0.4, 55, 600); }
    if (s.labs.glucose < 200 && !F(s, 'dextrose') && !F(s, 'saidDex')) { s.flags.saidDex = true; log(s, 'The glucose has come down to 200 mg/dL, and the gap is still open.', 'team'); }
    if (s.labs.glucose < 70 && !F(s, 'hypoHarm')) { s.flags.hypoHarm = true; log(s, 'Her glucose is 70 mg/dL: insulin without dextrose.', 'harm'); }
    if (s.labs.potassium < 3.0 && !F(s, 'kHarm')) { s.flags.kHarm = true; log(s, 'Potassium 2.9 mmol/L and ectopics on the monitor.', 'harm'); }
    // the fetus follows the mother's acidosis
    const better = s.labs.ph > 7.25;
    s.flags.placentaFailing = !better;
    s.flags.insult = better ? -0.6 : 1.2;
    if (better && !F(s, 'saidTracing')) { s.flags.saidTracing = true; log(s, 'As the acidosis corrects, the variability comes back and the decelerations fade.', 'good'); }
    if (F(s, 'cesareanStarted') && !F(s, 'harmDeliver')) { s.flags.harmDeliver = true; log(s, 'A cesarean at 28 weeks for a tracing that was going to recover with the mother: ketoacidosis is not usually a reason to deliver.', 'harm'); }
    s.bleedRate = 0;
  },
  orders: ['call-help', 'vitals', 'abg-ketones', 'labs-cbc', 'crystalloid', 'potassium', 'insulin', 'dextrose', 'bicarb', 'ctg', 'ultrasound', 'call-icu', 'oxygen', 'abx-sepsis', 'cesarean', 'mag-load', 'vaginal-exam'],
  benchmarks: () => [
    { key: 'abg-ketones', label: 'Gas, ketones, glucose and potassium', by: 10, why: 'Pregnancy makes ketoacidosis come faster and at lower glucose: 21% of episodes in one series had a glucose under 250 mg/dL.', src: ['md-dka', 'sim-dka22'] },
    { key: 'crystalloid', label: 'Fluid first', by: 12, why: '0.9% saline 15 to 20 mL/kg in the first hour, then 5 to 15 mL/kg an hour. The deficit is litres.', src: ['sim-dka22'] },
    { key: 'potassium', label: 'Potassium before insulin if it is 3.3 or less', by: 18, why: 'Insulin drives potassium into cells. Hold the insulin until potassium is above 3.3 mmol/L; the fluids run anyway.', src: ['sim-dka22'] },
    { key: 'insulin', label: 'Insulin 0.1 unit/kg an hour', by: 25, why: 'A fixed-rate infusion, with hourly glucose. Dextrose is added at 200 mg/dL so the insulin can keep closing the gap.', src: ['sim-dka22'] },
    { key: 'noDelivery', label: 'Treat the mother, watch the fetus', by: 90, why: 'The tracing recovers with the acidosis. Ketoacidosis is usually not an indication for delivery, and 28 weeks is a high price for a tracing that was going to mend.', src: ['sim-dka22', 'md-dka'] },
  ],
  finish: (s) => {
    const harmList: string[] = [];
    if (F(s, 'harmK')) harmList.push('Insulin went in with a potassium of 3.1 mmol/L.');
    if (F(s, 'harmBicarb')) harmList.push('Bicarbonate was given with a pH above 7.0.');
    if (F(s, 'hypoHarm')) harmList.push('She became hypoglycemic: dextrose was not added at 200 mg/dL.');
    if (F(s, 'harmDeliver')) harmList.push('She had a cesarean at 28 weeks for a tracing that was recovering.');
    const fixed = s.labs.ph > 7.3 && s.labs.anionGap <= 12;
    return {
      motherAlive: s.labs.ph > 6.85,
      motherHarm: harmList,
      babyAlive: true,
      babyNote: s.fetus.delivered
        ? `Delivered at 28 weeks, cord pH ${s.fetus.cordPh}.`
        : fixed ? 'Still inside, with a tracing that recovered as the mother did.' : 'Still inside, on a tracing that has not yet recovered because the acidosis has not.',
      reason: fixed ? 'The gap closed and the pH came back.' : `At the end the pH was ${s.labs.ph.toFixed(2)} with a gap of ${Math.round(s.labs.anionGap)}.`,
    };
  },
  teaching: [
    'Fetal loss in one series was 17.2%, and steroids and infection are common triggers. Betamethasone raises glucose for days.',
    'Resolution: ketones under 0.6 mmol/L, anion gap 12 or less, venous pH above 7.3, bicarbonate above 15 mmol/L.',
    'Continuous fetal monitoring above 24 weeks during the episode. Reduced variability and late decelerations usually reverse once the mother is corrected.',
    'Transition to subcutaneous insulin with a 2 to 4 hour overlap, and restart the pump only after the acidosis has gone.',
  ],
  src: ['sim-dka22', 'md-dka', 'md-ada26'],
};
