// Edit this file to customise the site. [Brackets] are placeholders.
// Stats and testimonials are SAMPLES: use real ones before going live.
export const STUDIO = {
  name: 'Just Homes - Sleek Studio',
  subtitle: 'Modular Kitchen & Wardrobe Studio',
  area: 'Beed Bypass Rd, Disha Nagari',
  phone: '099234 44423',
  whatsapp: '919923444423',
  whatsappMessage: 'Hello, I would like a quote for modular kitchen or wardrobe solutions.',
  address: 'JJ Towers, Beed Bypass Rd, opp. to Kamalnayan Bajaj Hospital, Disha Nagari, Chhatrapati Sambhajinagar',
  hours: 'Mon–Sun: 10:00 AM – 7:00 PM',
  landmark: 'Located at JJ Towers on Beed Bypass Road, right opposite Kamalnayan Bajaj Hospital — open all week from 10 AM to 7 PM.',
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
