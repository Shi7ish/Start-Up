import { clinic } from '../content.js';

export default function About() {
  return (
    <section id="about" className="bg-ink text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-[1fr_1.5fr] md:py-24">
        <h2 className="text-3xl font-semibold md:text-4xl">What you can expect from us</h2>
        <dl className="divide-y divide-white/15">
          {clinic.promises.map((p) => (
            <div key={p.title} className="py-5 first:pt-0">
              <dt className="font-display text-xl text-sky-300">{p.title}</dt>
              <dd className="mt-1 text-slate-200">{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
