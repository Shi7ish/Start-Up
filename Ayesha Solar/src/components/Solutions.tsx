import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Factory, FileText, Home } from 'lucide-react';
import { companyConfig as c } from '../config/companyConfig';
import { waLink } from '../lib/utils';
import Pills from './Pills';
import Reveal from './Reveal';

const filters = ['All', 'Residential Rooftop', 'Net Metering', 'Subsidy Paperwork', 'Electrical Engineering'] as const;
type Filter = (typeof filters)[number];

const solutions = [
  { cat: 'Residential Rooftop', icon: Home, title: 'Residential rooftop solar', size: 'On-grid & hybrid systems', detail: 'Design, supply & installation', text: 'End-to-end rooftop solar panel installations sized for homes, with system selection and commissioning support.' },
  { cat: 'Net Metering', icon: Building2, title: 'MSEDCL net metering', size: 'Application to commissioning', detail: 'Grid connection support', text: 'Guidance through MSEDCL net metering requirements, application steps and system interconnection.' },
  { cat: 'Subsidy Paperwork', icon: FileText, title: 'PM Surya Ghar subsidy paperwork', size: 'Documentation assistance', detail: 'Application guidance', text: 'Help organizing scheme documentation and navigating the subsidy application process.' },
  { cat: 'Electrical Engineering', icon: Factory, title: 'Electrical & transformer solutions', size: 'Residential & industrial', detail: 'Engineering services', text: 'Electrical engineering and transformer-related solutions for residential and industrial requirements.' },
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
                <p className="mt-4 border-t border-slate-200 pt-4 text-sm font-bold tabular-nums">{s.detail}</p>
                <a href={waLink(`Hi ${c.companyName}, I would like a quote for ${s.title} in ${c.city}.`)} target="_blank" rel="noreferrer" className="btn-dark mt-4">Get Quote</a>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
