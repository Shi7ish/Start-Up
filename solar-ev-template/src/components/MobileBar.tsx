import { MessageCircle, Phone } from 'lucide-react';
import { companyConfig as c } from '../config/companyConfig';
import { surveyMessage, waLink } from '../lib/utils';

export default function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-3 border-t border-slate-200 bg-white p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden">
      <a href={`tel:${c.phoneDial}`} className="btn-outline"><Phone size={16} />Call Now</a>
      <a href={waLink(surveyMessage)} target="_blank" rel="noreferrer" className="btn-primary"><MessageCircle size={16} />WhatsApp Survey</a>
    </div>
  );
}
