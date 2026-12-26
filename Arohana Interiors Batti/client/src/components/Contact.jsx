import { useState } from 'react';
import { STUDIO, waLink, waProps, telProps } from '../config.js';

const TYPES = ['3D Rendering & Visualization', 'Modular Kitchen', 'Wardrobes & Storage', 'Living & Dining', 'Full Home / Turnkey Renovation'];
const EMPTY = { name: '', phone: '', projectType: '', budgetArea: '', website: '' };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState({ state: 'idle' });
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ state: 'sending' });
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error);
      const text = `Quote request\nName: ${form.name}\nPhone: ${form.phone}\nProject: ${form.projectType}\nBudget / Area: ${form.budgetArea || '-'}`;
      setStatus({ state: 'done', link: waLink(text) });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ state: 'error', message: err.message || 'Could not send. Please call or WhatsApp us.' });
    }
  }

  return (
    <section id="contact" className="wrap grid gap-10 py-16 md:grid-cols-2 md:gap-16 md:py-28">
      <div className="min-w-0">
        <h2 className="h2">Visit the studio</h2>
        <p className="mt-4 max-w-md text-mute">{STUDIO.landmark}</p>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          <div className="py-4"><dt className="text-sm text-mute">Address</dt><dd className="mt-1 break-words">{STUDIO.address}</dd></div>
          <div className="py-4"><dt className="text-sm text-mute">Hours</dt><dd className="mt-1">{STUDIO.hours}</dd></div>
          <div className="py-4"><dt className="text-sm text-mute">Phone</dt><dd className="mt-1"><a {...telProps}>{STUDIO.phone}</a></dd></div>
        </dl>
        <a {...waProps} className="btn-primary mt-6 inline-block">Chat on WhatsApp</a>
      </div>

      <form onSubmit={submit} className="min-w-0 rounded-lg border border-line bg-white p-5 md:p-8">
        <h3 className="font-serif text-3xl font-semibold">Request a quote</h3>
        <div className="mt-5 grid gap-4">
          <label className="text-sm font-medium">Name
            <input name="name" value={form.name} onChange={set} required maxLength={80} autoComplete="name" className="field" /></label>
          <label className="text-sm font-medium">Phone
            <input name="phone" type="tel" value={form.phone} onChange={set} required pattern="\+?[0-9 \-]{10,15}" title="Enter a 10 to 15 digit phone number" autoComplete="tel" className="field" /></label>
          <label className="text-sm font-medium">Project type
            <select name="projectType" value={form.projectType} onChange={set} required className="field">
              <option value="">Choose one</option>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select></label>
          <label className="text-sm font-medium">Budget / Area
            <input name="budgetArea" value={form.budgetArea} onChange={set} maxLength={120} placeholder="e.g. ₹5 lakh, or 3BHK in Cidco" className="field" /></label>
          <input name="website" value={form.website} onChange={set} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <button disabled={status.state === 'sending'} className="btn-primary disabled:opacity-60">
            {status.state === 'sending' ? 'Sending…' : 'Send enquiry'}
          </button>
          <p role="status" className="text-sm text-mute">
            {status.state === 'done' && <>Enquiry received. {status.link && <a href={status.link} target="_blank" rel="noopener noreferrer" className="font-semibold underline">Also send it on WhatsApp</a>}</>}
            {status.state === 'error' && <span className="text-red-700">{status.message}</span>}
          </p>
        </div>
      </form>
    </section>
  );
}
