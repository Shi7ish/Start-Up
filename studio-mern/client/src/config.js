// Edit this file to customise the site. [Brackets] are placeholders.
// Stats and testimonials are SAMPLES: use real ones before going live.
export const STUDIO = {
  name: 'Trisha Interiors And Design',
  area: 'Kamgar Chowk, Cidco',
  phone: '075178 55177',
  whatsapp: '917517855177',
  whatsappMessage: 'Hello, I would like a quote for my home interiors.',
  address: 'Kamgar Chowk, Mayanagar Colony, Cidco, Chhatrapati Sambhajinagar',
  hours: 'Mon–Sun: 9:00 AM – 10:00 PM',
  landmark: 'Located at Kamgar Chowk, Mayanagar Colony, Cidco — open all week from 9 AM to 10 PM.',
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
