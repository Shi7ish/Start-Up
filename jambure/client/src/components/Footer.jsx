import { clinic, whatsappUrl } from '../content.js';

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <p className="font-display text-xl font-semibold">{clinic.name}</p>
        <address className="mt-3 not-italic text-slate-600">{clinic.address}</address>
        <nav aria-label="Footer" className="mt-4 flex flex-wrap gap-x-6">
          {['services', 'about', 'hours', 'contact'].map((id) => (
            <a key={id} href={`#${id}`} className="py-2 capitalize">{id}</a>
          ))}
          <a href={`tel:${clinic.phoneLink}`} className="py-2">{clinic.phoneDisplay}</a>
          <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="py-2">WhatsApp</a>
        </nav>
        <p className="mt-6 text-sm text-slate-500">© {new Date().getFullYear()} {clinic.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
