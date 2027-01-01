import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { companyConfig as c } from '../config/companyConfig';
import { surveyMessage, waLink } from '../lib/utils';

const links = [
  ['Solutions', '#solutions'], ['Savings', '#savings'], ['Projects', '#projects'],
  ['Subsidy', '#subsidy'], ['Process', '#process'], ['Contact', '#contact'],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-50 px-3">
      <nav className="mx-auto max-w-6xl rounded-2xl border border-slate-200 bg-white/90 shadow-lg shadow-slate-900/5 backdrop-blur">
        <div className="flex items-center justify-between gap-3 px-4 py-3">
          <a href="#top" className="flex items-center gap-2 font-extrabold">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-navy text-amber"><Zap size={18} /></span>
            {c.companyName}
          </a>
          <div className="hidden gap-6 text-sm font-semibold text-slate-600 lg:flex">
            {links.map(([l, h]) => <a key={l} href={h} className="hover:text-navy">{l}</a>)}
          </div>
          <div className="flex items-center gap-2">
            <a href={waLink(surveyMessage)} target="_blank" rel="noreferrer" className="btn-primary hidden !py-2.5 sm:inline-flex">Free Site Survey</a>
            <button type="button" className="p-2 lg:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {open && (
            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden lg:hidden">
              <div className="flex flex-col border-t border-slate-200 px-4 py-2">
                {links.map(([l, h]) => <a key={l} href={h} onClick={() => setOpen(false)} className="py-2.5 font-semibold">{l}</a>)}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
