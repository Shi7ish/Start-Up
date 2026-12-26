import { TESTIMONIALS } from '../config.js';
import Reveal from './Reveal.jsx';

const SERVICES = [
  ['Modular Kitchens', 'Factory-built cabinets and counters planned around the way your family cooks.', 'M5 18h30v17H5zM15 18v17M25 18v17M5 5h30v7H5z'],
  ['Wardrobes & Storage', 'Sliding and hinged wardrobes, lofts and niches that give every item a place.', 'M7 4h26v30H7zM20 4v30M17 17v5M23 17v5M11 34v3M29 34v3'],
  ['Living & Dining Interiors', 'TV walls, dining corners, lighting and furniture composed as one calm room.', 'M8 20v-7a3 3 0 0 1 3-3h18a3 3 0 0 1 3 3v7M4 22a4 4 0 0 1 8 0v3h16v-3a4 4 0 0 1 8 0v9H4zM8 31v4M32 31v4'],
  ['3D Rendering & Visualization', 'Photorealistic kitchen and home views that help you approve materials and layouts before execution.', 'M4 19 20 6l16 13M8 16v19h24V16M16 35V24h8v11'],
];

const STEPS = [
  ['Site Visit & Brief', 'We measure your home and note how you use it.'],
  ['3D Design & Material Selection', 'You review 3D views and choose finishes and hardware.'],
  ['Factory Execution', 'Modules are cut and finished to the approved drawings.'],
  ['Handover', 'We install, check every shutter and drawer, and hand over.'],
];

export function Services() {
  return (
    <section id="services" className="bg-sand py-16 md:py-28">
      <div className="wrap">
        <h2 className="h2">What we make</h2>
        <p className="mt-3 max-w-2xl text-mute">Kitchen interiors are available starting from ₹65,000, with a design plan tailored to your layout and finishes.</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map(([title, text, icon]) => (
            <Reveal key={title} className="rounded-lg border border-line bg-paper p-6 hover:border-brass">
              <svg className="h-10 w-10 text-brass" viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d={icon} /></svg>
              <h3 className="mt-8 font-serif text-2xl font-semibold">{title}</h3>
              <p className="mt-2 text-mute">{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="wrap py-16 md:py-28">
      <h2 className="h2">How we work</h2>
      <ol className="mt-10 grid md:grid-cols-4 md:gap-6">
        {STEPS.map(([title, text], i) => (
          <li key={title}>
            <Reveal className="h-full border-l border-brass pb-8 pl-5 md:border-l-0 md:border-t md:pl-0 md:pt-5">
              <span className="font-serif text-5xl text-brass">0{i + 1}.</span>
              <h3 className="mt-2 font-semibold">{title}</h3>
              <p className="mt-1 text-mute">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Testimonials() {
  const isSample = TESTIMONIALS.some((t) => t.quote.startsWith('Sample'));
  return (
    <section className="bg-sand py-16 md:py-28">
      <div className="wrap">
        <h2 className="h2">Client words</h2>
        {isSample && <p className="mt-2 text-sm text-mute">Sample layout. These are not real reviews.</p>}
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.quote} className="flex flex-col rounded-lg border border-line bg-paper p-6">
              <div className="tracking-widest text-brass" role="img" aria-label="5 out of 5 stars">★★★★★</div>
              <blockquote className="mt-4 flex-1 font-serif text-2xl leading-snug">{t.quote}</blockquote>
              <figcaption className="mt-6 text-sm text-mute">{t.name} · {t.place}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
