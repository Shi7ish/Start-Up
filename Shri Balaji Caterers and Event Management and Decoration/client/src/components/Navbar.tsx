import { useState } from 'react'
import { eventConfig as c } from '../config/eventConfig'

const links = ['Portfolio', 'Services', 'Packages', 'Process', 'Contact']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-6xl rounded-3xl border border-white/50 bg-ivory/80 px-5 py-3 shadow-lg shadow-black/5 backdrop-blur-xl">
      <div className="flex items-center justify-between gap-4">
        <a href="#top" className="font-serif text-2xl font-semibold">{c.companyName}</a>
        <nav className="hidden gap-7 text-sm lg:flex">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-bronze">{l}</a>)}
        </nav>
        <a href="#contact" className="btn hidden bg-espresso !py-2.5 text-ivory hover:bg-black md:inline-flex">Check Date Availability</a>
        <button className="text-sm font-medium lg:hidden" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Menu'}</button>
      </div>
      {open && (
        <nav className="flex flex-col pb-2 pt-3 lg:hidden">
          {links.map((l) => <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="py-2 font-serif text-2xl">{l}</a>)}
        </nav>
      )}
    </header>
  )
}
