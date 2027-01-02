import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { motion, MotionConfig } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, BadgeCheck, Calculator, Camera, CarFront, Check, ChevronRight, Clock3, FileCheck2, Fuel, Gauge, MapPin, Menu, Phone, Settings2, ShieldCheck, Tag, UserRound, Wallet, X } from 'lucide-react'
import { showroomConfig as showroom, type Vehicle, type VehicleCategory } from './config/showroomConfig'

const wrap = 'mx-auto w-full max-w-[1440px] px-5 sm:px-9 lg:px-14'
const btn = 'inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-5 py-2.5 text-center text-sm font-bold transition-colors'
const redBtn = `${btn} bg-racing text-white hover:bg-red-700`
const outlineBtn = `${btn} border border-white/25 bg-black/25 text-white hover:border-white/60 hover:bg-white/10`
const links = [
  ['Inventory', '#inventory'], ['Why Us', '#why-us'], ['Finance', '#finance'], ['Sold Gallery', '#sold'], ['Contact', '#contact'],
]
const filters: ('All' | VehicleCategory)[] = ['All', 'SUVs', 'Sedans', 'Hatchbacks', 'Luxury / Performance']
const number = new Intl.NumberFormat('en-IN')
const rupees = (value: number) => `₹${number.format(Math.round(value))}`
const lakhs = (value: number) => `₹${value.toFixed(2)} L`
const inquiry = (car: Vehicle) => `Hi ${showroom.name}, I'd like to book a test drive for the ${car.year} ${car.name} (${car.trim}). Is it available?`

function WhatsAppIcon({ size = 19 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.7 11.6a8.7 8.7 0 0 1-13 7.6L3 20.5l1.3-4.6a8.7 8.7 0 1 1 16.4-4.3Z"/><path d="M8.3 7.9c-.7.4-.9 1-.7 1.8.6 2.1 2.7 4.2 4.9 5 .8.3 1.6.4 2.3-.4.2-.3.6-.9.4-1.1l-1.8-1c-.2-.1-.4-.1-.6.2l-.5.6c-1.1-.4-2.5-1.7-2.9-2.8l.5-.6c.2-.2.2-.4.1-.6l-.7-1.5c-.2-.3-.7-.1-1 .4Z"/></svg>
}

function whatsappUrl(message: string) {
  const phone = showroom.whatsappNumber.replace(/\D/g, '')
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

function WhatsApp({ message, children, className = outlineBtn }: { message: string; children: ReactNode; className?: string }) {
  return <a className={className} href={whatsappUrl(message)} target="_blank" rel="noreferrer"><WhatsAppIcon />{children}</a>
}

function Brand() {
  return <a href="#home" aria-label={`${showroom.name} home`} className="inline-flex min-h-11 shrink-0 items-center gap-3">
    <svg aria-hidden="true" width="46" height="37" viewBox="0 0 46 37" fill="none"><path d="M8 3h24l-6 8H2l6-8Z" fill="#dc2626"/><path d="M16 14h28l-6 8H10l6-8Z" fill="#dc2626"/><path d="M7 25h24l-6 8H1l6-8Z" fill="#dc2626"/></svg>
    <span className="leading-none"><span className="block font-display text-[24px] font-bold tracking-[-.055em]">{showroom.name.split(' ')[0]}</span><span className="block text-xs font-extrabold uppercase tracking-[.12em]">{showroom.name.split(' ').slice(1).join(' ')}</span></span>
  </a>
}

function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="flex items-center gap-2.5 text-sm font-extrabold uppercase tracking-[.17em] text-signal"><span aria-hidden="true" className="h-px w-6 bg-signal" />{children}</p>
}

function Heading({ label, title, children }: { label: string; title: string; children?: ReactNode }) {
  return <div><Eyebrow>{label}</Eyebrow><h2 className="mt-3 font-display text-4xl font-bold leading-[1.05] tracking-[-.055em] sm:text-5xl">{title}</h2>{children && <p className="mt-3 max-w-xl text-sm leading-7 text-silver sm:text-base">{children}</p>}</div>
}

function Photo({ src, alt, className = '', eager = false }: { src: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  return failed || !src
    ? <div role={alt ? 'img' : undefined} aria-label={alt ? `${alt} — photo unavailable` : undefined} className={`grid place-items-center bg-gradient-to-br from-zinc-800 to-obsidian text-silver ${className}`}><span className="flex items-center gap-2 text-sm"><CarFront size={24} />Photo unavailable</span></div>
    : <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} onError={() => setFailed(true)} className={`object-cover ${className}`} />
}

function Header() {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0d0d10]/90 backdrop-blur-xl">
    <div className={`${wrap} flex min-h-[72px] items-center justify-between gap-5`}>
      <Brand />
      <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">{links.map(([label, url]) => <a key={url} href={url} className="flex min-h-11 items-center text-sm font-semibold text-silver transition hover:text-white">{label}</a>)}</nav>
      <a href="#visit" className={`${redBtn} hidden sm:inline-flex`}>Book Test Drive <ArrowUpRight size={17} aria-hidden="true" /></a>
      <button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close navigation' : 'Open navigation'} onClick={() => setOpen(!open)} className="grid size-11 place-items-center rounded-md border border-line lg:hidden">{open ? <X size={22} /> : <Menu size={22} />}</button>
    </div>
    <nav id="mobile-nav" aria-label="Mobile navigation" hidden={!open} className={`${wrap} absolute inset-x-0 top-full space-y-1 border-b border-line bg-obsidian py-3 lg:hidden`} onKeyDown={event => { if (event.key === 'Escape') { setOpen(false); document.querySelector<HTMLButtonElement>('[aria-controls="mobile-nav"]')?.focus() } }}>
      {[...links, ['Book Test Drive', '#visit']].map(([label, url]) => <a key={url} href={url} onClick={() => setOpen(false)} className="flex min-h-11 items-center justify-between px-2 text-sm font-semibold hover:text-signal">{label}<ChevronRight size={16} aria-hidden="true" /></a>)}
    </nav>
  </header>
}

const trust = [
  { icon: ShieldCheck, title: '150+ Point Inspection', detail: 'Checked, not just claimed' },
  { icon: Wallet, title: 'Easy Loan & EMI', detail: 'Finance that fits' },
  { icon: FileCheck2, title: 'Clean Title & RC Transfer', detail: 'Paperwork taken care of' },
  { icon: Tag, title: 'Zero Hidden Charges', detail: 'The price you see is the price you pay' },
]

function Hero() {
  return <>
    <section className="relative isolate flex min-h-[660px] overflow-hidden sm:min-h-[550px] lg:min-h-[548px]">
      <Photo src="/showroom/hero.webp" alt="" eager className="absolute inset-0 -z-20 h-full w-full object-[73%_center] sm:object-[center_57%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,#09090b_0%,#09090be8_31%,#09090b35_78%,#09090b_100%)] sm:bg-[linear-gradient(90deg,#09090bf0_0%,#09090bba_29%,#09090b1a_68%,#09090b0d_100%),linear-gradient(0deg,#09090b_0%,transparent_24%)]" />
      <div className={`${wrap} relative flex items-start pb-36 pt-12 sm:items-center sm:py-16`}>
        <motion.div initial={{ y: 9 }} animate={{ y: 0 }} transition={{ duration: .45, ease: 'easeOut' }} className="max-w-[760px]">
          <p className="inline-flex max-w-full items-center gap-2.5 rounded-full border border-white/20 bg-obsidian/55 px-3.5 py-2 text-sm font-semibold leading-5 text-zinc-200"><span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-racing shadow-[0_0_12px_#dc2626]" />{showroom.city} <span aria-hidden="true">·</span> Verified Cars &amp; Easy Finance</p>
          <h1 className="mt-6 font-display text-[clamp(2.85rem,6.2vw,6.25rem)] font-bold leading-[.97] tracking-[-.065em]">Driven by Quality.<br /><span className="text-signal">Built for</span><br className="min-[410px]:hidden" /><span className="text-signal"> Enthusiasts.</span></h1>
          <p className="mt-6 max-w-[435px] text-base leading-7 text-zinc-300 sm:text-lg">Curated pre-owned cars, transparent pricing, and hassle-free RC transfer &amp; finance at {showroom.name}.</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#inventory" className={redBtn}>Browse Inventory <ArrowDown size={17} aria-hidden="true" /></a>
            <WhatsApp message={`Hi ${showroom.name}, I'd like to know more about your cars.`}>Chat on WhatsApp</WhatsApp>
          </div>
        </motion.div>
        <p aria-hidden="true" className="absolute bottom-7 right-14 hidden items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-zinc-300 lg:flex"><span className="h-px w-8 bg-racing" /> The enthusiast’s showroom</p>
      </div>
    </section>
    <div className="border-y border-line bg-[#101012]">
      <ul className={`${wrap} grid grid-cols-2 lg:grid-cols-4`}>
        {trust.map(({ icon: Icon, title, detail }, index) => <li key={title} className={`flex items-start gap-2.5 py-4 sm:gap-3 sm:py-5 ${index % 2 ? 'border-l border-line pl-3 sm:pl-5' : 'pr-3 lg:pl-5'} ${index < 2 ? 'border-b border-line lg:border-b-0' : ''} ${index === 2 ? 'lg:border-l' : ''} ${index === 0 ? 'lg:pl-0' : ''}`}><Icon size={22} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" /><div><p className="text-sm font-extrabold leading-5">{title}</p><p className="mt-1 hidden text-sm leading-5 text-silver sm:block">{detail}</p></div></li>)}
      </ul>
    </div>
  </>
}

function Specs({ car }: { car: Vehicle }) {
  return <ul className="flex flex-wrap gap-1.5">{[{ icon: Fuel, value: car.fuel }, { icon: Settings2, value: car.transmission }, { icon: Gauge, value: `${number.format(car.kms)} km` }, { icon: UserRound, value: car.owner }].map(({ icon: Icon, value }) => <li key={value} className="inline-flex items-center gap-1.5 rounded border border-line bg-obsidian/70 px-2 py-1.5 text-sm tabular-nums text-silver"><Icon size={14} aria-hidden="true" />{value}</li>)}</ul>
}

function VehicleCard({ car, onSelect }: { car: Vehicle; onSelect: (car: Vehicle) => void }) {
  return <motion.article layout="position" transition={{ duration: .23 }} className="group relative overflow-hidden rounded-xl border border-line bg-panel transition-colors hover:border-zinc-600">
    <button type="button" onClick={() => onSelect(car)} aria-label={`View ${car.year} ${car.name} details`} className="absolute inset-0 z-10 cursor-pointer rounded-xl focus-visible:outline-offset-[-4px]" />
    <div className="relative aspect-[1.68] overflow-hidden bg-zinc-900">
      <Photo src={car.image} alt={car.name} className="h-full w-full transition-transform duration-500 group-hover:scale-[1.04]" />
      <span className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded px-2.5 py-1.5 text-xs font-extrabold uppercase tracking-wider ${car.sold ? 'bg-racing text-white' : 'bg-obsidian/90 text-white'}`}>{car.sold ? 'Sold' : <><BadgeCheck className="text-signal" size={15} aria-hidden="true" />{showroom.demoInventory ? 'Sample listing' : 'Verified'}</>}</span>
    </div>
    <div className="p-4 sm:p-5">
      <p className="text-sm font-semibold tabular-nums text-silver">{car.year} <span className="px-1 text-signal">/</span> {car.trim}</p>
      <h3 className="mt-1 font-display text-[1.55rem] font-bold leading-tight tracking-tight">{car.name}</h3>
      {!car.sold && <p className="mb-4 mt-2 font-display text-2xl font-bold tabular-nums text-white">{lakhs(car.price)}</p>}
      <div className={car.sold ? 'mt-4' : ''}><Specs car={car} /></div>
      {!car.sold && <WhatsApp message={inquiry(car)} className={`${outlineBtn} relative z-20 mt-5 w-full border-line bg-transparent`}>Book Test Drive <ArrowUpRight size={16} className="ml-auto text-signal" aria-hidden="true" /></WhatsApp>}
    </div>
  </motion.article>
}

function VehicleDialog({ car, onClose }: { car: Vehicle; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const element = dialog.current
    if (!element) return
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null
    element.showModal()
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previous
      opener?.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={dialog} aria-labelledby="vehicle-title" onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === event.currentTarget) onClose() }} className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[min(94vw,640px)] overflow-auto rounded-xl border border-line bg-panel text-white backdrop:bg-black/80 backdrop:backdrop-blur-sm">
    <div className="relative">
      <Photo src={car.image} alt={car.name} className="aspect-[2] w-full" />
      <button type="button" autoFocus onClick={onClose} aria-label="Close vehicle details" className="absolute right-3 top-3 grid size-11 cursor-pointer place-items-center rounded-full bg-obsidian hover:bg-zinc-700"><X size={21} /></button>
      <div className="p-5 sm:p-7">
        <Eyebrow>{car.sold ? 'Sold gallery' : `${car.year} / ${car.trim}`}</Eyebrow>
        <h2 id="vehicle-title" className="my-3 font-display text-3xl font-bold tracking-tight">{car.name}</h2>
        {!car.sold && <p className="mb-4 font-display text-2xl font-bold tabular-nums">{lakhs(car.price)}</p>}
        <Specs car={car} />
        <h3 className="mb-2 mt-5 font-bold">Vehicle highlights</h3>
        <ul className="mb-5 space-y-2">{car.highlights.map(item => <li key={item} className="flex items-center gap-2 text-sm text-silver"><Check size={16} className="text-signal" aria-hidden="true" />{item}</li>)}</ul>
        <WhatsApp className={redBtn} message={car.sold ? `Hi ${showroom.name}, I'm looking for a car like the ${car.year} ${car.name} (${car.trim}). Can you help?` : inquiry(car)}>{car.sold ? 'Ask About Similar Cars' : 'Ask on WhatsApp'}</WhatsApp>
      </div>
    </div>
  </dialog>
}

function Inventory({ onSelect }: { onSelect: (car: Vehicle) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const cars: Vehicle[] = showroom.inventory
  const available = cars.filter(car => !car.sold && (filter === 'All' || car.categories.includes(filter)))
  return <section id="inventory" className={`${wrap} py-14 sm:py-[72px]`}>
    <Heading label="01 / The showroom" title="Explore Our Inventory">Handpicked cars. Thoroughly inspected. Ready for the road.</Heading>
    <div className="mb-6 mt-7 flex flex-wrap items-center justify-between gap-3">
      <div aria-label="Filter inventory" role="group" className="flex flex-wrap gap-2">{filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 cursor-pointer rounded-full border px-4 text-sm font-bold transition-colors ${filter === item ? 'border-racing bg-racing text-white' : 'border-line bg-panel text-silver hover:border-zinc-500 hover:text-white'}`}>{item}</button>)}</div>
      <p aria-live="polite" className="font-display text-sm tabular-nums text-silver"><span className="font-bold text-white">{String(available.length).padStart(2, '0')}</span> {available.length === 1 ? 'car' : 'cars'} available</p>
    </div>
    {available.length ? <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{available.map(car => <VehicleCard key={car.id} car={car} onSelect={onSelect} />)}</div> : <p className="rounded-xl border border-line bg-panel p-6 text-silver">No cars in this category right now. Try another filter.</p>}
    {showroom.demoInventory && <p className="mt-5 text-sm text-silver">Sample listings with illustrative photos, specs, and prices.</p>}
  </section>
}

function Slider({ label, value, min, max, step, format, setValue }: { label: string; value: number; min: number; max: number; step: number; format: (value: number) => string; setValue: (value: number) => void }) {
  return <label className="block">
    <span className="flex justify-between gap-3 text-sm font-bold"><span>{label}</span><span className="text-signal tabular-nums">{format(value)}</span></span>
    <input aria-valuetext={format(value)} type="range" className="block h-11 w-full cursor-pointer accent-racing disabled:cursor-not-allowed" min={min} max={max} step={step} value={value} disabled={min === max} onChange={event => setValue(Number(event.currentTarget.value))} />
    <span className="flex justify-between text-sm tabular-nums text-silver"><span>{format(min)}</span><span>{format(max)}</span></span>
  </label>
}

function Finance() {
  const [price, setPrice] = useState(1500000)
  const [down, setDown] = useState(300000)
  const [rate, setRate] = useState(9.5)
  const [years, setYears] = useState(5)
  const principal = price - down
  const months = years * 12
  const monthlyRate = rate / 1200
  const emi = monthlyRate ? principal * monthlyRate / (1 - (1 + monthlyRate) ** -months) : principal / months
  const message = `Hi ${showroom.name}, I'd like to check loan eligibility. Car price: ${rupees(price)}; down payment: ${rupees(down)}; tenure: ${years} years; estimate at ${rate}%: ${rupees(emi)}/month.`
  return <section id="finance" className="border-y border-line bg-[#0e0e11]">
    <div className={`${wrap} py-14 sm:py-[72px]`}>
      <Heading label="02 / Finance" title="Find Your Monthly EMI">Plan your purchase before you visit. Adjust the numbers to see what works for you.</Heading>
      <div className="mt-7 grid overflow-hidden rounded-xl border border-line bg-panel md:grid-cols-[1.15fr_.85fr]">
        <div className="space-y-5 p-5 sm:p-8">
          <Slider label="Car price" value={price} min={300000} max={6000000} step={25000} format={value => `₹${value / 100000} L`} setValue={value => { setPrice(value); setDown(Math.min(down, value)) }} />
          <Slider label="Down payment" value={down} min={0} max={price} step={25000} format={rupees} setValue={setDown} />
          <Slider label="Annual interest rate" value={rate} min={0} max={20} step={.25} format={value => `${value}%`} setValue={setRate} />
          <Slider label="Loan tenure" value={years} min={1} max={7} step={1} format={value => `${value} ${value === 1 ? 'year' : 'years'}`} setValue={setYears} />
        </div>
        <div className="flex flex-col justify-center border-t border-line bg-[radial-gradient(ellipse_at_top_right,#301416,transparent_75%)] p-5 md:border-l md:border-t-0 sm:p-8">
          <span className="mb-5 grid size-12 place-items-center rounded-lg border border-red-900 bg-red-950/50 text-signal"><Calculator size={23} aria-hidden="true" /></span>
          <p className="text-sm font-bold uppercase tracking-[.14em] text-silver">Estimated monthly EMI</p>
          <output aria-live="polite" className="mt-1 block font-display text-5xl font-bold tabular-nums tracking-tight sm:text-6xl">{rupees(emi)}<span className="ml-1.5 font-sans text-sm tracking-normal text-silver">/ month</span></output>
          <dl className="my-6 space-y-3 border-y border-line py-4 text-sm tabular-nums"><div className="flex justify-between gap-3"><dt className="text-silver">Loan amount</dt><dd className="font-bold">{rupees(principal)}</dd></div><div className="flex justify-between gap-3"><dt className="text-silver">Total interest</dt><dd className="font-bold">{rupees(Math.max(0, emi * months - principal))}</dd></div></dl>
          <WhatsApp message={message} className={redBtn}>Check Loan Eligibility on WhatsApp</WhatsApp>
          <p className="mt-3 text-sm leading-6 text-silver">Estimates exclude lender fees. Actual rates and approval depend on the lender.</p>
        </div>
      </div>
    </div>
  </section>
}

const benefits = [
  { icon: ShieldCheck, title: 'Verified Service History & Inspection', detail: 'Know how your car was maintained and what we checked before it reached the showroom.' },
  { icon: Wallet, title: 'Instant Finance & Exchange Options', detail: 'Explore financing or put your current car’s exchange value toward your next one.' },
  { icon: FileCheck2, title: 'Complete Paperwork & RC Transfer', detail: 'Get help with the documents and ownership transfer from start to finish.' },
  { icon: Tag, title: 'Honest, Transparent Pricing', detail: 'Upfront prices and clearly explained costs, with no surprises at handover.' },
]

function WhyUs() {
  return <section id="why-us" className={`${wrap} py-14 sm:py-[72px]`}>
    <Heading label="03 / Why PS Motorsport" title="Buy With Confidence">A straightforward buying experience, from the first look to the handover.</Heading>
    <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{benefits.map(({ icon: Icon, title, detail }) => <article key={title} className="rounded-xl border border-line bg-panel p-5"><Icon size={25} className="mb-4 text-signal" aria-hidden="true" /><h3 className="font-display text-xl font-bold leading-tight">{title}</h3><p className="mt-2 text-sm leading-6 text-silver">{detail}</p></article>)}</div>
    <aside className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-xl border border-red-900/70 bg-[linear-gradient(105deg,#281114,#151215)] p-5 sm:p-8">
      <div><Eyebrow>Sell / Exchange</Eyebrow><h3 className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl">Want to upgrade or sell your car?</h3><p className="mt-2 text-sm text-silver">Get a fair quote in 15 minutes.</p></div>
      <WhatsApp className={redBtn} message={`Hi ${showroom.name}, I'd like a valuation for my car. Can you tell me what details you need?`}>Get Valuation on WhatsApp</WhatsApp>
    </aside>
  </section>
}

function SoldGallery({ onSelect }: { onSelect: (car: Vehicle) => void }) {
  const sold = showroom.inventory.filter(car => car.sold)
  return <section id="sold" className="border-y border-line bg-[#0e0e11]"><div className={`${wrap} py-14 sm:py-[72px]`}>
    <div className="grid items-start gap-7 md:grid-cols-[1fr_1.2fr]">
      <div><Heading label="04 / Delivered" title="Sold Gallery">A look at cars that have found their next owner. If something catches your eye, we can help you find a similar car.</Heading>{showroom.demoInventory && <p className="mt-3 text-sm text-silver">Illustrative gallery, not a record of showroom sales.</p>}<a href="#visit" className={`${outlineBtn} mt-5`}>Request a Similar Car <ArrowRight size={16} aria-hidden="true" /></a></div>
      {sold.length ? <div className="grid gap-4 min-[1150px]:grid-cols-2">{sold.map(car => <VehicleCard key={car.id} car={car} onSelect={onSelect} />)}</div> : <p className="rounded-xl border border-line bg-panel p-5 text-silver">There are no sold vehicles in the gallery yet.</p>}
    </div>
  </div></section>
}

const field = 'min-h-12 w-full rounded-md border border-line bg-obsidian px-3 py-2 text-sm text-white placeholder:text-silver'

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = `Hi ${showroom.name}, I'd like to request a car or book a visit.\nName: ${data.get('name')}\nPhone: ${data.get('phone')}\nPreferred car/budget: ${data.get('preference')}`
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer')
    setSubmitted(true)
  }
  return <footer id="contact" className="border-t border-line">
    <div className={`${wrap} py-14 sm:py-[72px]`}>
      <Heading label="05 / Visit us" title="See You at the Showroom.">Come take a closer look in {showroom.city}, {showroom.state}.</Heading>
      <div className="mt-7 grid gap-5 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl border border-line bg-panel">
          {showroom.mapsEmbedUrl ? <iframe src={showroom.mapsEmbedUrl} title={`${showroom.name} showroom map`} loading="lazy" className="h-52 w-full border-0" /> : <a className="relative isolate grid min-h-44 place-items-center overflow-hidden border-b border-line bg-[#171719] text-center hover:bg-zinc-800" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(showroom.address)}`} target="_blank" rel="noreferrer"><svg className="absolute inset-0 -z-10 h-full w-full" viewBox="0 0 420 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path d="M-20 40 140 10l75 150 228-22M-10 126l116-32 146-4 170-68M52-20l86 218M326-20l-46 218M-10 167 280 23 420 67M-18 12l380 189M216-20l24 219" stroke="#303036" strokeWidth="3" fill="none"/></svg><span className="rounded-md border border-line bg-obsidian px-4 py-3 text-sm font-bold"><MapPin className="mx-auto mb-2 text-signal" size={23} />Open city map <ArrowUpRight size={15} className="inline" aria-hidden="true" /></span></a>}
          <address className="grid gap-4 p-5 text-sm not-italic text-silver sm:p-7">
            <p className="flex items-start gap-3"><MapPin size={18} className="shrink-0 text-signal" aria-hidden="true" /><span><strong className="block text-white">{showroom.name}</strong>{showroom.address}</span></p>
            <p className="flex items-start gap-3"><Clock3 size={18} className="shrink-0 text-signal" aria-hidden="true" /><span>{showroom.openingHours}</span></p>
            <div className="flex flex-wrap gap-3">
              {showroom.phone ? <a href={`tel:${showroom.phone}`} className={outlineBtn}><Phone size={16} />{showroom.phone}</a> : <p className="flex items-center gap-3"><Phone size={16} className="text-signal" aria-hidden="true" />Phone not yet listed</p>}
              {showroom.instagramUrl && <a href={showroom.instagramUrl} className={outlineBtn} target="_blank" rel="noreferrer"><Camera size={17} aria-hidden="true" />Instagram</a>}
            </div>
          </address>
        </div>
        <form id="visit" onSubmit={submit} className="rounded-xl border border-line bg-panel p-5 sm:p-7">
          <h3 className="font-display text-2xl font-bold tracking-tight">Request a Car / Book a Visit</h3>
          <p className="mb-5 mt-2 text-sm leading-6 text-silver">Tell us what you’re looking for. We’ll open your message in WhatsApp for you to send.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-bold"><span>Name</span><input required name="name" autoComplete="name" placeholder="Your name" className={field} /></label>
            <label className="space-y-2 text-sm font-bold"><span>Phone</span><input required name="phone" autoComplete="tel" type="tel" pattern={'\\+?[0-9][0-9 \\-]{6,19}'} placeholder="Your mobile number" className={field} /></label>
            <label className="space-y-2 text-sm font-bold sm:col-span-2"><span>Preferred car / budget</span><input required name="preference" placeholder="e.g. Automatic SUV under ₹15 L" className={field} /></label>
          </div>
          <button type="submit" className={`${redBtn} mt-5 w-full cursor-pointer sm:w-auto`}><WhatsAppIcon />Continue on WhatsApp</button>
          {submitted && <p role="status" className="mt-3 text-sm text-silver">Your message is ready in WhatsApp. Review it and tap Send there.</p>}
          {!showroom.whatsappNumber && <p className="mt-3 text-sm leading-6 text-silver">The showroom number isn’t configured yet. WhatsApp opens a message draft without a preset recipient.</p>}
        </form>
      </div>
    </div>
    <div className="border-t border-line"><div className={`${wrap} flex flex-wrap items-center justify-between gap-4 py-5 pb-24 md:pb-5`}><Brand /><p className="text-sm text-silver">© {new Date().getFullYear()} {showroom.name} · {showroom.city}</p></div></div>
  </footer>
}

export default function App() {
  const [selected, setSelected] = useState<Vehicle | null>(null)
  return <MotionConfig reducedMotion="user">
    <div id="home">
      <a className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-obsidian focus:p-3" href="#inventory">Skip to inventory</a>
      <Header />
      <main>
        <Hero />
        <Inventory onSelect={setSelected} />
        <Finance />
        <WhyUs />
        <SoldGallery onSelect={setSelected} />
      </main>
      <Contact />
      <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-2 border-t border-white/15 bg-obsidian/90 px-3 pt-2 pb-[max(.5rem,env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden">
        {showroom.phone ? <a href={`tel:${showroom.phone}`} className={`${outlineBtn} px-2`}><Phone size={17} aria-hidden="true" />Call Now</a> : <a href="#contact" className={`${outlineBtn} px-2`}><Phone size={17} aria-hidden="true" />Contact Details</a>}
        <WhatsApp className={`${redBtn} px-2`} message={`Hi ${showroom.name}, I'd like to enquire about the showroom.`}>WhatsApp Showroom</WhatsApp>
      </div>
      {selected && <VehicleDialog car={selected} onClose={() => setSelected(null)} />}
    </div>
  </MotionConfig>
}
