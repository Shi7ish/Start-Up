import { useState } from 'react';
import { motion } from 'framer-motion';
import { calculatorConfig as cfg, type Segment } from '../config/calculatorConfig';
import { companyConfig as c } from '../config/companyConfig';
import { estimate } from '../lib/calculator';
import { inr, waLink } from '../lib/utils';
import Pills from './Pills';
import Reveal from './Reveal';

const keys = Object.keys(cfg.segments) as Segment[];
const labels = keys.map((k) => cfg.segments[k].label);

export default function Calculator() {
  const [bill, setBill] = useState(cfg.bill.initial);
  const [segment, setSegment] = useState<Segment>('residential');
  const r = estimate(bill, segment);
  const label = cfg.segments[segment].label;
  const billText = inr(bill) + (bill === cfg.bill.max ? '+' : '');
  const message = `Hi ${c.companyName}, please send me an exact quote for a ${r.kw} kW ${label} solar system in ${c.city}. My monthly electricity bill is about ${billText}.`;

  const results = [
    ['Recommended System Size', `${r.kw} kW`],
    [segment === 'commercial' ? 'PM Surya Ghar Subsidy' : 'Estimated PM Surya Ghar Subsidy', segment === 'commercial' ? 'Not eligible' : inr(r.subsidy)],
    ['Estimated Yearly Savings', inr(r.yearlySavings)],
    ['Estimated Payback Period', `${r.paybackYears.toFixed(1)} years`],
  ];

  return (
    <section id="savings" className="bg-navy py-20 text-white">
      <div className="wrap">
        <Reveal>
          <h2 className="h2">Solar Savings &amp; Subsidy Calculator</h2>
          <p className="mt-3 text-slate-300">Move the slider to your average monthly bill.</p>
        </Reveal>
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-700 bg-slate-800/50 p-6 sm:p-8">
            <div className="text-navy">
              <Pills label="Property type" options={labels} value={label} onChange={(l) => setSegment(keys[labels.indexOf(l)])} />
            </div>
            <label htmlFor="bill" className="mt-10 block text-sm font-semibold text-slate-300">Monthly electricity bill</label>
            <output htmlFor="bill" className="mt-1 block text-5xl font-extrabold tabular-nums text-amber">{billText}</output>
            <input
              id="bill" type="range" min={cfg.bill.min} max={cfg.bill.max} step={cfg.bill.step} value={bill}
              onChange={(e) => setBill(Number(e.target.value))}
              aria-valuetext={`${billText} per month`}
              className="mt-6 h-2 w-full cursor-pointer accent-solar"
            />
            <div className="mt-2 flex justify-between text-xs tabular-nums text-slate-400">
              <span>{inr(cfg.bill.min)}</span><span>{inr(cfg.bill.max)}+</span>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-6 text-navy sm:p-8">
            <dl className="grid grid-cols-2 gap-6">
              {results.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs font-semibold text-slate-500">{k}</dt>
                  <motion.dd key={v} initial={{ opacity: 0.3 }} animate={{ opacity: 1 }} className="mt-1 text-2xl font-extrabold tabular-nums sm:text-3xl">{v}</motion.dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 rounded-xl bg-paper p-4 text-sm tabular-nums text-slate-600">
              Indicative cost {inr(r.cost)}{r.subsidy > 0 && <> − subsidy {inr(r.subsidy)} = <b className="text-navy">{inr(r.netCost)}</b></>}
            </p>
            <a href={waLink(message)} target="_blank" rel="noreferrer" className="btn-primary mt-5 w-full !py-4 text-center">
              Get Exact Quote for This System on WhatsApp
            </a>
          </div>
        </div>

        <div id="subsidy" className="mt-14 scroll-mt-24">
          <h3 className="text-xl font-extrabold">PM Surya Ghar subsidy at a glance</h3>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              ['Homes', '₹30,000 per kW for the first 2 kW, ₹18,000 for the 3rd kW. Maximum ₹78,000.'],
              ['Housing societies / RWAs', '₹18,000 per kW for common facilities, including EV charging, up to 500 kW (at 3 kW per house).'],
              ['Commercial & industrial', 'No PM Surya Ghar central subsidy. Ask us about tax depreciation with your CA.'],
            ].map(([t, d]) => (
              <div key={t} className="rounded-2xl border border-slate-700 p-5">
                <h4 className="font-bold text-solar">{t}</h4>
                <p className="mt-2 text-sm tabular-nums text-slate-300">{d}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-slate-400">
            Estimates only. Assumes about {cfg.unitsPerKwPerMonth} units per kW per month and ₹{cfg.segments[segment].tariff} per unit. Actual savings depend on
            roof shade, tariff slab, usage and {c.discomName} approval. Subsidy eligibility and release are decided under the scheme rules.
          </p>
        </div>
      </div>
    </section>
  );
}
