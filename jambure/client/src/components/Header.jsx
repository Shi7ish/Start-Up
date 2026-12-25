import { useState } from 'react';
import { clinic } from '../content.js';
import Icon from './Icon.jsx';

const links = [['services', 'Services'], ['about', 'About'], ['hours', 'Hours'], ['contact', 'Contact']];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <a href="#top" className="flex min-w-0 items-center gap-2">
          <Icon name="tooth" className="h-8 w-8 shrink-0 text-teal-600" />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-display text-lg font-semibold">{clinic.shortName}</span>
            <span className="block truncate text-xs text-slate-500">{clinic.tagline}</span>
          </span>
        </a>
        <nav aria-label="Main" className="hidden gap-8 font-medium md:flex">
          {links.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="hover:text-teal-700">{label}</a>
          ))}
        </nav>
        <div className="flex gap-2">
          <a href="#book" className="hidden min-h-11 items-center rounded-full bg-teal-700 px-5 text-sm font-semibold text-white hover:bg-teal-800 sm:flex">
            Book Appointment
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open} className="grid h-11 w-11 place-items-center rounded-lg border border-slate-200 md:hidden">
            <Icon name="menu" />
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-slate-100 px-4 py-2 md:hidden">
          {[...links, ['book', 'Book Appointment']].map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 font-medium">{label}</a>
          ))}
        </nav>
      )}
    </header>
  );
}
