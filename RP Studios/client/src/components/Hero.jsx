import { STUDIO, STATS, waProps } from '../config.js';
import Media from './Art.jsx';

export default function Hero() {
  return (
    <>
      <section className="wrap grid items-center gap-10 pb-14 pt-10 md:grid-cols-[1.1fr_.9fr] md:gap-16 md:py-20">
        <div>
          <h1 className="text-balance font-serif text-[3.25rem] font-medium leading-[0.98] tracking-tight sm:text-7xl lg:text-[6rem]">
            Thoughtful <em className="text-forest">Interiors &amp; Modern Living Spaces</em>
          </h1>
          <p className="mt-6 max-w-md text-base text-mute md:text-lg">Bespoke residential and commercial interiors crafted for modern living in New Usmanpura, Chhatrapati Sambhajinagar.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn-primary">Explore Projects</a>
            <a {...waProps} className="btn border border-ink hover:bg-ink hover:text-paper">Free WhatsApp Quote</a>
          </div>
        </div>
        <figure className="relative mx-auto w-full max-w-md md:max-w-none">
          <div className="rounded-t-full border border-brass/60 p-3">
            <div className="aspect-[4/5] overflow-hidden rounded-t-full bg-sand">
              <Media src={STUDIO.heroImage} label="Interior showcase" />
            </div>
          </div>
          <figcaption className="absolute bottom-6 left-0 max-w-[85%] rounded-lg border border-line bg-paper/90 px-4 py-3 text-xs font-semibold backdrop-blur">
            Open Mon–Sat · 10:00 AM – 8:00 PM · {STUDIO.area}
          </figcaption>
        </figure>
      </section>

      <section aria-label="Studio highlights" className="border-y border-line bg-sand">
        <dl className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-line">
          {STATS.map((s) => (
            <div key={s.label} className="flex min-w-0 flex-col-reverse justify-end px-2 py-6 text-center md:py-10">
              <dt className="text-xs text-mute md:text-sm">{s.label}</dt>
              <dd className="font-serif text-[1.65rem] font-semibold leading-tight md:text-5xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
