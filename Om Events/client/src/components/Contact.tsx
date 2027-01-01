import { useState, type FormEvent } from 'react'
import { eventConfig as c } from '../config/eventConfig'
import { telLink, whatsappLink } from '../lib/whatsapp'

const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10)

export default function Contact() {
  const [link, setLink] = useState('')

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>
    const url = whatsappLink(
      `Hello ${c.companyName}, I would like to check date availability.\n\nName: ${data.name}\nPhone: ${data.phone}\nEvent: ${data.eventType}\nPreferred date: ${data.date.split('-').reverse().join('-')}\nGuests: ${data.guests}`,
    )
    // Open first, inside the click, so popup blockers allow it. Saving the lead must never block the guest.
    window.open(url, '_blank', 'noopener')
    setLink(url)
    fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data), keepalive: true })
      .catch(() => {})
  }

  return (
    <footer id="contact" className="bg-espresso px-5 pb-32 pt-24 text-ivory md:pb-12">
      <div className="mx-auto grid max-w-6xl gap-16 lg:grid-cols-2">
        <div>
          <p className="eyebrow !text-gold">Availability & Quote</p>
          <h2 className="heading mt-3">Is your date open?</h2>
          <p className="mt-4 max-w-xl text-sm text-ivory/70">{c.companyTagline}</p>
          <form onSubmit={submit} className="mt-10 grid gap-6 sm:grid-cols-2">
            <label className="text-sm">Name<input name="name" required maxLength={80} autoComplete="name" className="field" /></label>
            <label className="text-sm">Phone<input name="phone" type="tel" required pattern="[0-9+ \-]{10,16}" title="10 to 16 digits" autoComplete="tel" className="field" /></label>
            <label className="text-sm">Event Type
              <select name="eventType" className="field [&>option]:text-espresso">
                {['Wedding', 'Reception', 'Sangeet', 'Corporate'].map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label className="text-sm">Preferred Date<input name="date" type="date" required min={today()} className="field [color-scheme:dark]" /></label>
            <label className="text-sm sm:col-span-2">Guest Count<input name="guests" type="number" required min={1} max={10000} className="field" /></label>
            <button className="btn-gold sm:col-span-2">Send on WhatsApp</button>
          </form>
          {link && <p className="mt-4 text-sm" role="status">Press send in WhatsApp to finish. <a className="text-gold underline" href={link} target="_blank" rel="noreferrer">Open WhatsApp again</a></p>}
        </div>
        <div>
          <iframe title="Venue location" loading="lazy" className="h-72 w-full border-0 grayscale" src={`https://www.google.com/maps?q=${encodeURIComponent(c.mapQuery)}&output=embed`} />
          <dl className="mt-8 space-y-5 text-sm">
            <div><dt className="text-gold">Address</dt><dd>{c.address}</dd></div>
            <div><dt className="text-gold">Opening hours</dt><dd>{c.hours}</dd></div>
            <div><dt className="text-gold">Phone</dt><dd><a href={telLink}>{c.phone}</a></dd></div>
            <div><dt className="text-gold">Service areas</dt><dd>{c.serviceAreas.join(', ')}</dd></div>
          </dl>
          <a className="mt-6 inline-block underline decoration-gold underline-offset-4" href={c.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
      <p className="mx-auto mt-20 max-w-6xl border-t border-ivory/15 pt-6 text-xs text-ivory/60">© {new Date().getFullYear()} {c.companyName}, {c.city}</p>
    </footer>
  )
}
