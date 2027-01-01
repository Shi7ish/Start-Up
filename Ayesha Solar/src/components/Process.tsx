import { motion } from 'framer-motion';
import { companyConfig as c } from '../config/companyConfig';
import Reveal from './Reveal';

export default function Process() {
  const steps = [
    ['Free Site Survey & Shadow Analysis', 'We check roof area, shade, wiring and your recent bills.'],
    ['Custom 3D Layout & Quote', 'You see panel placement, expected generation and an itemised price.'],
    ['Fast Installation & Earthing', 'Structure, panels, inverter, earthing and lightning protection.'],
    [`${c.discomName} Net Metering & Subsidy Release`, 'We file the application, coordinate inspection and follow up on your subsidy.'],
  ];
  return (
    <section id="process" className="border-y border-slate-200 bg-white py-20">
      <div className="wrap">
        <Reveal><h2 className="h2">Turnkey in 4 steps</h2></Reveal>
        <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
          <motion.div aria-hidden className="absolute left-0 right-0 top-6 hidden h-0.5 origin-left bg-solar md:block" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }} />
          {steps.map(([t, d], i) => (
            <li key={t} className="relative">
              <Reveal delay={i * 0.15}>
                <span className="grid h-12 w-12 place-items-center rounded-full bg-navy font-extrabold tabular-nums text-white ring-8 ring-white">0{i + 1}</span>
                <h3 className="mt-5 font-extrabold">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{d}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
