import Reveal from './Reveal'

const steps = [
  ['Concept & Vision Call', 'We learn your families, rituals, taste and budget.'],
  ['Moodboard & 3D Decor Design', 'See palettes, florals and stage renders before anything is built.'],
  ['Venue Styling & Execution', 'Our crew fabricates, sources and installs to the approved design.'],
  ['Seamless Event Day Management', 'A lead coordinator runs the timeline so you can be present.'],
]

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-5 py-24">
      <Reveal><p className="eyebrow">Process</p><h2 className="heading mt-3">Four unhurried steps</h2></Reveal>
      <ol className="mt-14 grid gap-10 md:grid-cols-4">
        {steps.map(([title, text], i) => (
          <li key={title}>
            <Reveal delay={i * 0.15} className="h-full border-l border-gold pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-6">
              <span className="font-serif text-6xl text-gold">0{i + 1}</span>
              <h3 className="mt-3 font-serif text-2xl">{title}</h3>
              <p className="mt-2 text-sm text-espresso/70">{text}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
