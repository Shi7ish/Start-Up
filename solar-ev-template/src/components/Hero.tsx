import { motion } from 'framer-motion';
import { BatteryCharging, IndianRupee, ShieldCheck, Sun } from 'lucide-react';
import { companyConfig as c } from '../config/companyConfig';
import { surveyMessage, waLink } from '../lib/utils';

export default function Hero() {
  const badge = [c.rating && `★ ${c.rating} Rated${c.reviewCount ? ` (${c.reviewCount} reviews)` : ''}`, c.empanelmentLabel]
    .filter(Boolean).join(' · ');
  const trust = [
    [Sun, `${c.homesPowered} Homes Powered`],
    [IndianRupee, 'Up to ₹78,000 Subsidy'],
    [ShieldCheck, `${c.panelWarrantyYears}-Year Panel Warranty`],
    [BatteryCharging, 'PM Surya Ghar Registered'],
  ] as const;

  return (
    <section id="top" className="relative overflow-hidden pb-14 pt-32 sm:pt-40">
      {/* faint panel grid */}
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(#e2e8f0_1px,transparent_1px),linear-gradient(90deg,#e2e8f0_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <motion.div className="wrap relative text-center" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
        {badge && <p className="mx-auto inline-block rounded-full border border-amber/40 bg-amber-50 px-4 py-1.5 text-xs font-bold text-amber-900 sm:text-sm">{badge}</p>}
        <h1 className="mx-auto mt-6 max-w-4xl text-balance text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl">
          Power Your Home with Rooftop Solar — <span className="text-emerald-600">Cut Bills by Up to 90%</span>
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-600">
          PM Surya Ghar registered vendor with 400+ residential rooftop installations across Chhatrapati Sambhajinagar. End-to-end solar panels, MSEDCL net metering &amp; subsidy support.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a href={waLink(surveyMessage)} target="_blank" rel="noreferrer" className="btn-primary !py-4">Book Free Site Survey on WhatsApp</a>
          <a href="#savings" className="btn-outline !py-4">Calculate Your Savings</a>
        </div>
        <ul className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-200 bg-slate-200 lg:grid-cols-4">
          {trust.filter(([, t]) => t).map(([Icon, t]) => (
            <li key={t} className="flex items-center justify-center gap-2 bg-white px-3 py-4 text-sm font-bold tabular-nums">
              <Icon size={18} className="shrink-0 text-emerald-600" />{t}
            </li>
          ))}
        </ul>
      </motion.div>
    </section>
  );
}
