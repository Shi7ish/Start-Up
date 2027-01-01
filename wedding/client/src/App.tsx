import { useEffect } from 'react'
import { eventConfig as c } from './config/eventConfig'
import { telLink, whatsappLink } from './lib/whatsapp'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Portfolio from './components/Portfolio'
import Services from './components/Services'
import Process from './components/Process'
import Contact from './components/Contact'

export default function App() {
  useEffect(() => { document.title = 'Blue Flare Events | Wedding Planner & Luxury Decorator, Garkheda Parisar, Chhatrapati Sambhajinagar' }, [])
  return (
    <>
      <Navbar />
      <main><Hero /><Portfolio /><Services /><Process /></main>
      <Contact />
      <div className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 grid grid-cols-2 gap-2 rounded-full border border-white/50 bg-ivory/80 p-2 shadow-xl backdrop-blur-xl md:hidden">
        <a href={telLink} className="btn border border-espresso/20 whitespace-nowrap !px-2 !py-3 !text-xs !tracking-normal">Call Now</a>
        <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn bg-espresso whitespace-nowrap !px-2 !py-3 !text-xs !tracking-normal text-ivory">WhatsApp Date Check</a>
      </div>
    </>
  )
}
