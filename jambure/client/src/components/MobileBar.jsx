import { clinic, whatsappUrl } from '../content.js';

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 border-t border-slate-200 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <a href={`tel:${clinic.phoneLink}`} className="flex min-h-13 items-center justify-center rounded-xl border-2 border-teal-700 font-semibold text-teal-700">
        Call Now
      </a>
      <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="flex min-h-13 items-center justify-center rounded-xl bg-teal-700 px-2 text-center text-sm font-semibold leading-tight text-white">
        WhatsApp Appointment
      </a>
    </div>
  );
}
