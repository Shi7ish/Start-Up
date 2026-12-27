import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '../data/projects.js';
import Media from './Art.jsx';

const FILTERS = [
  ['all', 'All'],
  ['full', 'Full Home Interiors'],
  ['living', 'Living Room'],
  ['kitchen', 'Modular Kitchens'],
  ['commercial', 'Commercial'],
];

export default function Portfolio() {
  const [projects, setProjects] = useState(PROJECTS);
  const [active, setActive] = useState('all');
  const track = useRef(null);

  useEffect(() => {
    fetch('/api/projects')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((data) => data.length && setProjects(data))
      .catch(() => {}); // keep the built-in list
  }, []);

  // Braces matter: scrollTo can return a Promise, which React would treat as a cleanup function
  useEffect(() => {
    track.current.scrollTo({ left: 0 });
  }, [active]);

  const shown = projects.filter((p) => active === 'all' || p.category === active);
  const step = (dir) => {
    const card = track.current.firstElementChild;
    if (card) track.current.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' });
  };

  return (
    <section id="projects" className="mx-auto max-w-7xl py-16 md:py-28">
      <div className="px-4 md:px-8">
        <h2 className="h2">Selected projects</h2>
        <div role="group" aria-label="Filter projects" className="no-bar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 py-1 md:mx-0 md:flex-wrap md:px-0">
          {FILTERS.map(([key, label]) => (
            <button key={key} type="button" onClick={() => setActive(key)} aria-pressed={active === key}
              className="shrink-0 rounded-full border border-line px-5 py-2.5 text-sm font-medium hover:border-ink aria-pressed:border-forest aria-pressed:bg-forest aria-pressed:text-paper">
              {label}
            </button>
          ))}
        </div>
      </div>

      <div ref={track} className="no-bar mt-6 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-8 lg:grid-cols-3">
        {shown.map((p) => (
          <article key={p._id ?? p.title} className="group w-[80%] shrink-0 snap-start overflow-hidden rounded-lg border border-line bg-white sm:w-[46%] md:w-auto">
            <div className="aspect-[4/5] overflow-hidden bg-sand">
              <Media src={p.image} category={p.category} index={projects.indexOf(p)} label={`${p.title}, ${p.place}`} />
            </div>
            <div className="p-4">
              <h3 className="font-serif text-2xl font-semibold">{p.title}</h3>
              <p className="text-sm text-mute">{p.place}</p>
            </div>
          </article>
        ))}
      </div>
      {shown.length === 0 && <p className="px-4 text-mute md:px-8">No projects in this category yet.</p>}

      {shown.length > 1 && (
        <div className="mt-4 flex justify-end gap-2 px-4 md:hidden">
          <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="h-11 w-11 rounded-lg border border-line">←</button>
          <button type="button" onClick={() => step(1)} aria-label="Next project" className="h-11 w-11 rounded-lg border border-line">→</button>
        </div>
      )}
    </section>
  );
}
