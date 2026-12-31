import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Factory, Home, PlugZap } from 'lucide-react';
import { companyConfig as c } from '../config/companyConfig';
import { waLink } from '../lib/utils';
import Pills from './Pills';
import Reveal from './Reveal';

const filters = ['All', 'Residential Rooftop', 'Housing Societies', 'Commercial & Industrial', 'EV Chargers'] as const;
type Filter = (typeof filters)[number];

const solutions = [
  { cat: 'Residential Rooftop', icon: Home, title: 'On-grid home solar', size: '1–10 kW', roi: 'Typical payback 3–4.5 years', text: 'High-efficiency Mono PERC modules, including Waaree panels, with a string inverter and net meter for independent homes and bungalows.' },
  { cat: 'Residential Rooftop', icon: Home, title: 'Hybrid solar with battery', size: '3–10 kW', roi: 'Longer payback, adds backup', text: 'Keeps essential loads running during power cuts. Best where outages matter more than fastest return.' },
  { cat: 'Housing Societies', icon: Building2, title: 'Society common-area solar', size: '10–500 kW', roi: 'Typical payback 3–4 years', text: 'Powers lifts, pumps and lighting. We help with the AGM proposal and subsidy paperwork.' },
  { cat: 'Commercial & Industrial', icon: Factory, title: 'Commercial & factory rooftops', size: '20 kW and above', roi: 'Typical payback 3–4.5 years', text: 'Sized to your daytime load, with structure design and generation monitoring.' },
  { cat: 'EV Chargers', icon: PlugZap, title: 'Home EV wall charger', size: '3.3–7.4 kW', roi: 'Cheaper per km than public fast charging', text: 'Dedicated circuit, earthing and protection, ready to pair with your solar system.' },
  { cat: 'EV Chargers', icon: PlugZap, title: 'Society & office charging', size: '7.4–22 kW AC', roi: 'ROI depends on usage and billing', text: 'Shared charging points with load planning and per-user metering options.' },
] as const;

export default function Solutions() {
  const [filter, setFilter] = useState<Filter>('All');
  return (
    <section id="solutions" className="py-20">
      <div className="wrap">
        <Reveal><h2 className="h2">Solutions &amp; services</h2></Reveal>
        <div className="mt-6"><Pills label="Filter solutions" options={filters} value={filter} onChange={setFilter} /></div>
        <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {solutions.filter((s) => filter === 'All' || s.cat === filter).map((s) => (
              <motion.article layout key={s.title} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} className="card flex flex-col">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><s.icon size={22} /></span>
                <p className="mt-5 text-sm font-bold tabular-nums text-emerald-700">{s.size}</p>
                <h3 className="mt-1 text-lg font-extrabold">{s.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.text}</p>
                <p className="mt-4 border-t border-slate-200 pt-4 text-sm font-bold tabular-nums">{s.roi}</p>
                <a href={waLink(`Hi ${c.companyName}, I would like a quote for ${s.title} in ${c.city}.`)} target="_blank" rel="noreferrer" className="btn-dark mt-4">Get Quote</a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
