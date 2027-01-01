import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { portfolio, type Category } from '../config/eventConfig'
import Reveal from './Reveal'

const filters: ('All' | Category)[] = ['All', 'Wedding & Mandap', 'Haldi & Sangeet', 'Reception', 'Corporate & Gala']

export default function Portfolio() {
  const [active, setActive] = useState<(typeof filters)[number]>('All')
  const items = portfolio.filter((p) => active === 'All' || p.category === active)
  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal className="text-center">
        <p className="eyebrow">Portfolio</p>
        <h2 className="heading mt-3">Celebrations we have composed</h2>
      </Reveal>
      <div className="my-10 flex flex-wrap justify-center gap-2">
        {filters.map((f) => (
          <button key={f} aria-pressed={active === f} onClick={() => setActive(f)} className="relative rounded-full border border-espresso/15 px-5 py-2 text-sm">
            {active === f && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-espresso" />}
            <span className={`relative ${active === f ? 'text-ivory' : ''}`}>{f}</span>
          </button>
        ))}
      </div>
      <div key={active} className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        <AnimatePresence>
          {items.map((p, i) => (
            <motion.figure key={p.image} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="group mb-6 break-inside-avoid">
              <div className={`overflow-hidden ${p.tall ? 'aspect-[3/4]' : 'aspect-[4/3]'}`}>
                <img src={p.image} alt={`${p.title}, ${p.location}`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
              </div>
              <figcaption className="mt-3 border-b border-gold/40 pb-3">
                <span className="eyebrow">{p.location}</span>
                <span className="block font-serif text-2xl">{p.title}</span>
              </figcaption>
            </motion.figure>
          ))}
        </AnimatePresence>
      </div>
    </section>
  )
}
