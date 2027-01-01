import { useState, type FormEvent } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { companyConfig as c } from '../config/companyConfig';
import { waLink } from '../lib/utils';

const ranges = ['Under ₹3,000', '₹3,000 – ₹7,000', '₹7,000 – ₹15,000', '₹15,000 – ₹25,000', 'Above ₹25,000'];

export default function Footer() {
  const [area, setArea] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bill, setBill] = useState('');
  const [sent, setSent] = useState('');

  function submit(e: FormEvent) {
    e.preventDefault();
    const url = waLink(`Free site survey request\nName: ${name.trim()}\nPhone: ${phone}\nArea: ${area.trim()}\nMonthly bill: ${bill}`);
    setSent(url);
    window.open(url, '_blank', 'noopener');
  }

  const info = [
    [MapPin, c.address, undefined],
    [Clock, c.openingHours, undefined],
    [Phone, c.phoneDisplay, `tel:${c.phoneDial}`],
    [Mail, c.email, `mailto:${c.email}`],
  ] as const;

  return (
    <footer id="contact" className="bg-navy pb-28 pt-20 text-white md:pb-10">
      <div className="wrap grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="h2">{c.companyName}</h2>
          <p className="mt-1 text-sm text-slate-300">Operated by {c.legalName}</p>
          <p className="mt-2 text-sm text-slate-300">{c.focus}</p>
          <p className="mt-3 text-sm text-slate-300">Serving {c.serviceAreas.join(', ')} and nearby areas.</p>
          <ul className="mt-6 space-y-3 text-sm tabular-nums">
            {info.filter(([, t]) => t).map(([Icon, t, href]) => (
              <li key={t} className="flex gap-3"><Icon size={18} className="shrink-0 text-solar" />{href ? <a href={href} className="hover:underline">{t}</a> : t}</li>
            ))}
          </ul>
          <div className="mt-6 grid h-64 place-items-center overflow-hidden rounded-2xl border border-slate-700 bg-slate-800 text-sm text-slate-400">
            {c.mapEmbedUrl
              ? <iframe src={c.mapEmbedUrl} title="Office location map" loading="lazy" className="h-full w-full border-0" referrerPolicy="no-referrer-when-downgrade" />
              : <p className="px-4 text-center">Google Maps embed (set mapEmbedUrl in the config)</p>}
          </div>
        </div>

        <form onSubmit={submit} className="h-fit space-y-4 rounded-2xl border border-slate-700 p-6 sm:p-8">
          <h3 className="text-xl font-extrabold">Free Site Survey</h3>
          <input className="field" required autoComplete="name" placeholder="Name" aria-label="Name" value={name} onChange={(e) => setName(e.target.value)} pattern=".*\S.*" />
          <input className="field" required type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" aria-label="Phone" maxLength={10} pattern="[6-9][0-9]{9}" title="Enter a 10-digit Indian mobile number" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} />
          <input className="field" required list="areas" placeholder="City / Area" aria-label="City or area" value={area} onChange={(e) => setArea(e.target.value)} />
          <datalist id="areas">{c.serviceAreas.map((a) => <option key={a} value={a} />)}</datalist>
          <select className="field" required aria-label="Monthly bill range" value={bill} onChange={(e) => setBill(e.target.value)}>
            <option value="" disabled>Monthly bill range</option>
            {ranges.map((r) => <option key={r}>{r}</option>)}
          </select>
          <button type="submit" className="btn-primary w-full !py-4">Request Survey on WhatsApp</button>
          <p className="text-xs text-slate-400">Opens WhatsApp with your details filled in. Press send there to submit.</p>
          {sent && <p role="status" className="text-sm">WhatsApp didn't open? <a href={sent} target="_blank" rel="noreferrer" className="font-bold text-solar underline">Tap here</a>.</p>}
        </form>
      </div>
      <p className="wrap mt-12 text-xs text-slate-500">© {new Date().getFullYear()} {c.companyName}. All rights reserved.</p>
    </footer>
  );
}
