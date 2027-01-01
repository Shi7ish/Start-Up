import { eventConfig as c } from '../config/eventConfig'
import Reveal from './Reveal'

const services = [
  ['Wedding & Event Catering', 'Full-service menus, attentive hospitality and live counters planned around your celebration.'],
  ['Bespoke Mandap & Stage Decor', 'Floral architecture, drapery and lighting designed around your venue and rituals.'],
  ['Sangeet, Haldi & Theme Parties', 'Colour stories, performance stages and playful details for every function.'],
  ['Corporate & Cultural Production', 'Galas, launches and festive evenings with stage, sound and show direction.'],
]

export default function Services() {
  return (
    <>
      <section id="services" className="bg-white/60 px-5 py-24">
        <div className="mx-auto max-w-6xl">
          <Reveal><p className="eyebrow">Signature Services</p><h2 className="heading mt-3">Crafted end to end</h2></Reveal>
          <div className="mt-12 grid gap-px bg-gold/30 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(([title, text], i) => (
              <Reveal key={title} delay={i * 0.1} className="bg-ivory p-8">
                <span className="font-serif text-xl italic text-bronze">0{i + 1}</span>
                <h3 className="mt-8 font-serif text-3xl leading-tight">{title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-espresso/70">{text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section id="packages" className="px-5 py-20 text-center">
        <Reveal className="mx-auto max-w-2xl">
          <p className="eyebrow">Packages</p>
          <h2 className="heading mt-3">{c.startingPriceNote}</h2>
          <p className="mt-5 text-espresso/70">Every proposal is tailored to your date, guest count and design vision.</p>
          <a href="#contact" className="btn-gold mt-8">Request a Quote</a>
        </Reveal>
      </section>
    </>
  )
}
