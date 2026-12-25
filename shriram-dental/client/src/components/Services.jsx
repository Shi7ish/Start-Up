import { clinic } from '../content.js';
import Icon from './Icon.jsx';

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-16 md:py-24">
      <h2 className="text-3xl font-semibold md:text-4xl">What we can help with</h2>
      <p className="mt-3 text-slate-600">Not sure which one you need? That is what the first visit is for.</p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {clinic.services.map((service) => (
          <article key={service.title} className="rounded-3xl border border-slate-200 p-6 transition hover:border-teal-500">
            <Icon name={service.icon} className="h-9 w-9 text-teal-600" />
            <p className="mt-5 text-sm font-medium text-sky-700">{service.when}</p>
            <h3 className="mt-1 text-xl font-semibold">{service.title}</h3>
            <p className="mt-2 text-slate-600">{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
