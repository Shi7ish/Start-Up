import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { companyConfig as c } from '../config/companyConfig';
import Pills from './Pills';
import Reveal from './Reveal';

const filters = ['All', 'Residential', 'Society', 'Commercial', 'EV Charger'] as const;

/** Drawn placeholder used until a project has a photo */
function PanelArt() {
  return (
    <div aria-hidden className="relative h-44 overflow-hidden bg-gradient-to-b from-sky-100 to-slate-100">
      <div className="absolute right-6 top-5 h-10 w-10 rounded-full bg-amber" />
      <div className="absolute -bottom-6 left-1/2 grid w-[85%] -translate-x-1/2 -skew-x-12 grid-cols-6 gap-1 bg-slate-300 p-1">
        {Array.from({ length: 18 }, (_, i) => <span key={i} className="h-8 bg-gradient-to-br from-slate-700 to-navy" />)}
      </div>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All');
  return (
    <section id="projects" className="py-20">
      <div className="wrap">
        <Reveal><h2 className="h2">{c.showSampleLabel ? 'Installations gallery' : 'Completed installations'}</h2></Reveal>
        <div className="mt-6"><Pills label="Filter projects" options={filters} value={filter} onChange={setFilter} /></div>
        <motion.ul layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {c.projects.filter((p) => filter === 'All' || p.type === filter).map((p) => {
              const label = p.label ?? (p.type === 'EV Charger' ? 'Home EV Charger' : p.type);
              const details = [p.size, label].filter(Boolean).join(' ');
              const tag = `${[p.area, p.city].filter(Boolean).join(', ')} · ${details}`;
              return (
                <motion.li layout key={tag} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white">
                  {p.image ? <img src={p.image} alt={tag} loading="lazy" className="h-44 w-full object-cover" /> : <PanelArt />}
                  {c.showSampleLabel && <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1 text-xs font-bold">Sample project</span>}
                  <p className="flex items-center gap-2 p-4 text-sm font-bold tabular-nums"><MapPin size={16} className="shrink-0 text-emerald-600" />{tag}</p>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
