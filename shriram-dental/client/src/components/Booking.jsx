import { useState } from 'react';
import { clinic } from '../content.js';

const empty = { name: '', phone: '', date: '', note: '', website: '' };
const field = 'mt-1 min-h-12 w-full rounded-xl border border-slate-300 bg-white px-4';

export default function Booking({ concern, onConcern }) {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setStatus({ type: 'sending', message: '' });
    try {
      const res = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, concern }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setForm(empty);
      onConcern('');
      setStatus({ type: 'done', message: 'Request received. Your appointment is confirmed only after the clinic calls you.' });
    } catch (err) {
      const offline = err instanceof TypeError || err instanceof SyntaxError;
      setStatus({ type: 'error', message: offline ? `Could not send. Please call ${clinic.phoneDisplay}.` : err.message });
    }
  }

  return (
    <section id="book" className="mx-auto max-w-2xl px-4 py-16 md:py-24">
      <h2 className="text-3xl font-semibold md:text-4xl">Request an appointment</h2>
      <p className="mt-3 text-slate-600">Leave your number and a day that suits you. In severe pain? Please call instead.</p>
      <form onSubmit={submit} className="mt-8 grid gap-5 sm:grid-cols-2">
        <label className="font-medium">Your name
          <input className={field} name="name" value={form.name} onChange={update} autoComplete="name" required minLength={2} maxLength={60} />
        </label>
        <label className="font-medium">Mobile number
          <input className={field} name="phone" type="tel" value={form.phone} onChange={update} autoComplete="tel" required maxLength={20} />
        </label>
        <label className="font-medium">Preferred date
          <input className={field} name="date" type="date" min={today} value={form.date} onChange={update} required />
        </label>
        <label className="font-medium">Concern
          <select className={field} value={concern} onChange={(e) => onConcern(e.target.value)}>
            <option value="">General check-up</option>
            {clinic.concerns.map((c) => <option key={c.label}>{c.label}</option>)}
          </select>
        </label>
        <label className="font-medium sm:col-span-2">Anything we should know? (optional)
          <textarea className={`${field} py-3`} name="note" rows={3} maxLength={300} value={form.note} onChange={update} />
        </label>
        <input name="website" value={form.website} onChange={update} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <p className="text-sm text-slate-500 sm:col-span-2">We use these details only to arrange your visit.</p>
        <button disabled={status.type === 'sending'} className="min-h-13 rounded-full bg-teal-700 font-semibold text-white hover:bg-teal-800 disabled:opacity-60 sm:col-span-2">
          {status.type === 'sending' ? 'Sending…' : 'Send request'}
        </button>
        <p role="status" className={`sm:col-span-2 ${status.type === 'error' ? 'text-red-700' : 'text-teal-800'}`}>{status.message}</p>
      </form>
    </section>
  );
}
