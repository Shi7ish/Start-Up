import { useEffect } from 'react';
import { STUDIO, waProps, telProps } from './config.js';
import Header, { LINKS } from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Portfolio from './components/Portfolio.jsx';
import { Services, Process, Testimonials } from './components/Sections.jsx';
import Contact from './components/Contact.jsx';

export default function App() {
  useEffect(() => {
    document.title = `${STUDIO.name} | Architecture & Interiors, Vasanshah Rd, Jaripatka, Nagpur`;
  }, []);

  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Portfolio />
        <Services />
        <Process />
        <Testimonials />
        <Contact />
      </main>

      <footer className="bg-ink text-paper">
        <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-serif text-4xl">{STUDIO.name}</p>
            <p className="mt-1 text-sm text-white/70">{STUDIO.subtitle}</p>
            <address className="mt-3 max-w-md text-sm not-italic text-white/70">{STUDIO.address}</address>
            <p className="mt-2 text-sm text-white/70">{STUDIO.hours}</p>
            <div className="mt-2 flex gap-4 text-sm">
              <a {...telProps} className="hover:text-brass">{STUDIO.phone}</a>
              <a {...waProps} className="hover:text-brass">WhatsApp</a>
            </div>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
            {LINKS.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-brass">{l}</a>)}
            {STUDIO.instagram && <a href={STUDIO.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-brass">Instagram</a>}
          </nav>
        </div>
        <p className="border-t border-white/10 px-4 py-5 text-center text-xs text-white/60">
          © {new Date().getFullYear()} {STUDIO.name}. All rights reserved.
        </p>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-3 border-t border-line bg-paper/90 px-4 pb-[calc(.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl md:hidden">
        <a {...telProps} className="rounded-lg border border-ink py-3 text-center font-semibold">Call Now</a>
        <a {...waProps} className="rounded-lg bg-forest py-3 text-center font-semibold text-paper">WhatsApp Inquiry</a>
      </div>
    </>
  );
}
