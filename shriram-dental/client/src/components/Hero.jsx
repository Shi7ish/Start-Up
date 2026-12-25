import { useEffect, useState } from 'react';
import { clinic, whatsappUrl } from '../content.js';

function isOpenNow() {
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  return clinic.openDays.includes(now.getDay()) && now.getHours() >= clinic.opensAt && now.getHours() < clinic.closesAt;
}

export default function Hero({ concern, onPick }) {
  const [open, setOpen] = useState(isOpenNow);

  useEffect(() => {
    const timer = setInterval(() => setOpen(isOpenNow()), 60_000);
    return () => clearInterval(timer);
  }, []);

  const message = concern
    ? `Hello, I would like an appointment. My concern: ${concern}.`
    : undefined;

  return (
    <section id="top" className="bg-sky-50">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.2fr_1fr] md:py-20">
        <div>
          <p className="flex items-center gap-2 text-sm font-semibold">
            <span className={`h-2.5 w-2.5 rounded-full ${open ? 'bg-emerald-500' : 'bg-amber-500'}`} />
            {open ? 'Open now' : 'Closed right now'} · Mukundwadi, N-2
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight md:text-5xl">{clinic.hero.title}</h1>
          <p className="mt-5 max-w-md text-lg text-slate-600">{clinic.hero.subtitle}</p>

          <p className="mt-8 font-semibold">What brings you in?</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {clinic.concerns.map(({ label }) => (
              <button key={label} type="button" aria-pressed={concern === label}
                onClick={() => onPick(concern === label ? '' : label)}
                className={`min-h-11 rounded-full border px-4 ${concern === label ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-300 bg-white hover:border-teal-600'}`}>
                {label}
              </button>
            ))}
          </div>
          {concern && (
            <p className="mt-3 text-sm text-slate-600" role="status">
              We would start by looking at: <strong>{clinic.concerns.find((c) => c.label === concern)?.service}</strong>
            </p>
          )}

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center rounded-full bg-teal-700 px-7 font-semibold text-white hover:bg-teal-800">
              Book on WhatsApp
            </a>
            <a href={`tel:${clinic.phoneLink}`} className="flex min-h-13 items-center justify-center rounded-full border-2 border-sky-500 bg-white px-7 font-semibold">
              Call {clinic.phoneDisplay}
            </a>
          </div>
        </div>

        {clinic.heroImage ? (
          <img src={clinic.heroImage} alt="Inside the clinic" className="aspect-[4/5] w-full rounded-t-full rounded-b-3xl object-cover" />
        ) : (
          <div className="grid aspect-[4/5] place-items-center rounded-t-full rounded-b-3xl bg-sky-200/60 p-8 text-center text-slate-600">
            Add a photo of your clinic or team here
          </div>
        )}
      </div>
    </section>
  );
}
