// Edit this file to customise the site. [Brackets] are placeholders.
// Stats and testimonials are SAMPLES: use real ones before going live.
export const STUDIO = {
  name: 'RP Studios',
  subtitle: 'Interior Design & Modular Spaces Studio',
  area: 'New Usmanpura',
  phone: '094225 65911',
  whatsapp: '919422565911',
  whatsappMessage: 'Hello, I would like a quote for interior design.',
  address: 'Lodha Tower, behind Gopal Cultural Hall, opp. AP Tower, New Usmanpura, Chhatrapati Sambhajinagar',
  hours: 'Mon–Sat: 10:00 AM – 8:00 PM | Sun: Open 24 hours',
  landmark: 'Located at Lodha Tower, behind Gopal Cultural Hall and opposite AP Tower, New Usmanpura — open Monday to Saturday from 10 AM to 8 PM (and open Sundays by availability).',
  instagram: '',
  heroImage: '', // e.g. /images/hero.jpg, with the file in client/public/images
};

export const STATS = [
  { value: '50+', label: 'Homes delivered' },
  { value: '10-Year', label: 'Warranty' },
  { value: 'On-Time', label: 'Handover' },
];

export const TESTIMONIALS = [
  { quote: 'Sample: describe how the kitchen works for daily cooking.', name: '[Client name]', place: '[Locality]' },
  { quote: 'Sample: describe the design process and how changes were handled.', name: '[Client name]', place: '[Locality]' },
  { quote: 'Sample: describe the finish quality and the handover date.', name: '[Client name]', place: '[Locality]' },
];

const digits = STUDIO.whatsapp.replace(/\D/g, '');
const tel = STUDIO.phone.replace(/[^\d+]/g, '');

export const waLink = (text = STUDIO.whatsappMessage) =>
  digits.length >= 11 ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}` : null;

// Until real numbers are added, these buttons jump to the contact section
export const waProps = waLink()
  ? { href: waLink(), target: '_blank', rel: 'noopener noreferrer' }
  : { href: '#contact' };
export const telProps = { href: tel.length >= 10 ? `tel:${tel}` : '#contact' };
