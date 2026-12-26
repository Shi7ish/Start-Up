import { useState } from 'react';
import { STUDIO } from '../config.js';

export const LINKS = ['Projects', 'Services', 'Process', 'Contact'];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-paper/70 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-3">
        <a href="#top" className="min-w-0 truncate leading-tight">
          <span className="block truncate font-serif text-xl font-semibold sm:text-2xl">{STUDIO.name}</span>
          <span className="block truncate text-[10px] font-medium uppercase tracking-[0.16em] text-mute sm:text-xs">{STUDIO.subtitle}</span>
        </a>
        <nav aria-label="Main" className="hidden gap-8 text-sm font-medium md:flex">
          {LINKS.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-brass">{l}</a>)}
        </nav>
        <div className="flex shrink-0 items-center gap-1">
          <a href="#contact" className="rounded-lg bg-forest px-3 py-2.5 text-xs font-semibold text-paper hover:bg-ink sm:px-5 sm:text-sm">Book Consultation</a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} className="h-11 w-11 text-2xl md:hidden">
            {open ? '×' : '≡'}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-line bg-paper px-4 pb-4 font-serif text-3xl md:hidden">
          {LINKS.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block border-b border-line py-3 last:border-0">{l}</a>)}
        </nav>
      )}
    </header>
  );
}
