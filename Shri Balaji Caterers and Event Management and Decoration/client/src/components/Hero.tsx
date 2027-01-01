import { motion, useScroll, useTransform } from 'framer-motion'
import { eventConfig as c } from '../config/eventConfig'
import { whatsappLink } from '../lib/whatsapp'

export default function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 800], [0, 140])
  return (
    <section id="top" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-espresso px-6 pb-16 pt-28 text-center text-ivory">
      <motion.img src={c.heroImage} alt="" style={{ y }} className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-espresso/50 via-espresso/30 to-espresso/80" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="relative max-w-5xl">
        <p className="inline-block rounded-full border border-gold/60 bg-espresso/40 px-4 py-2 text-xs tracking-wider backdrop-blur">
          ★ {c.rating} Rated ({c.reviewCount}+ Reviews) · {c.trustLocation}
        </p>
        <h1 className="mt-8 font-serif text-5xl leading-[1.05] md:text-7xl lg:text-8xl">Grand Celebrations &amp; Unforgettable Feasts, <em className="block text-gold">Thoughtfully Managed.</em></h1>
        <p className="mx-auto mt-6 max-w-2xl font-light md:text-lg">Trusted by 187+ happy families across Chhatrapati Sambhajinagar. Complete wedding catering, royal mandap decor, and seamless event management under one roof.</p>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <a className="btn-gold" href={whatsappLink()} target="_blank" rel="noreferrer">Check Date on WhatsApp</a>
          <a className="btn border border-ivory/60 hover:bg-ivory hover:text-espresso" href="#portfolio">Explore Our Work</a>
        </div>
      </motion.div>
    </section>
  )
}
