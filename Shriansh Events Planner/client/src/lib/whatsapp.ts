import { eventConfig as c } from '../config/eventConfig'

export const whatsappLink = (message = `Hello ${c.companyName}, I would like to check date availability.`) =>
  `https://wa.me/${c.whatsappNumber}?text=${encodeURIComponent(message)}`

export const telLink = c.phone === '[Insert Phone Number]'
  ? 'tel:[Insert Phone Number]'
  : `tel:${c.phone.replace(/[^+\d]/g, '')}`
