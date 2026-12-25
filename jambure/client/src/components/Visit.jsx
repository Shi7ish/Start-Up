import { clinic } from '../content.js';

export default function Visit() {
  const search = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${clinic.name}, ${clinic.address}`)}`;

  return (
    <section id="hours" className="bg-slate-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
        <div>
          <h2 className="text-3xl font-semibold md:text-4xl">Come and see us</h2>
          <p className="mt-3 text-slate-600">{clinic.landmark}</p>
          <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            {clinic.hours.map((h) => (
              <div key={h.day} className="flex flex-wrap justify-between gap-2 py-4">
                <dt className="font-semibold">{h.day}</dt>
                <dd>{h.time}</dd>
              </div>
            ))}
          </dl>
          <div id="contact" className="mt-8 scroll-mt-20">
            <address className="not-italic">{clinic.address}</address>
            <a href={`tel:${clinic.phoneLink}`} className="mt-2 inline-block py-2 text-xl font-semibold text-teal-700">{clinic.phoneDisplay}</a>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          {clinic.mapEmbedUrl ? (
            <iframe src={clinic.mapEmbedUrl} title={`Map to ${clinic.name}`} loading="lazy" className="min-h-80 w-full flex-1 rounded-3xl border-0" />
          ) : (
            <div className="grid min-h-80 flex-1 place-items-center rounded-3xl border-2 border-dashed border-slate-300 bg-white text-slate-500">
              Google Map goes here
            </div>
          )}
          <a href={search} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center justify-center rounded-full border border-teal-700 font-semibold text-teal-700">
            Open in Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
