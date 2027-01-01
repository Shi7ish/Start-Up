/**
 * REBRAND HERE. Everything business-specific lives in this file.
 *
 * Confirm contact details and business claims before publishing.
 * Leave a text value as '' to hide that item.
 */
export const companyConfig = {
  companyName: 'Ayesha Solar',
  legalName: 'Ayesha Engineering & Multi Services',
  focus: 'Residential Rooftop Solar, Net Metering & Electrical Engineering',
  city: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  serviceAreas: [
    'Chhatrapati Sambhajinagar',
    'Waluj MIDC',
    'CIDCO',
    'Garkheda',
    'Satara Parisar',
    'Surrounding Marathwada areas',
  ],
  discomName: 'MSEDCL',

  phoneDisplay: '+91 80555 06082',
  phoneDial: '+918055506082',
  /** Country code + number, digits only. */
  whatsappNumber: '918055506082',
  email: 'ayeshaengineering3663@gmail.com',

  address: '',
  openingHours: 'Mon–Sat: 9:30 AM – 7:30 PM',
  pageTitle: 'Ayesha Solar | Ayesha Engineering & Multi Services, Chhatrapati Sambhajinagar',
  metaDescription: 'Ayesha Solar | Ayesha Engineering & Multi Services, Chhatrapati Sambhajinagar. Residential rooftop solar, MSEDCL net metering, subsidy paperwork assistance and electrical engineering services.',
  /** Google Maps → Share → Embed a map → paste only the src URL */
  mapEmbedUrl: '',

  rating: '',
  reviewCount: '',
  empanelmentLabel: 'GST Verified · Residential Solar & Electrical Experts',

  showSampleLabel: false,
  projects: [
    { area: 'CIDCO', city: '', size: '3 kW', label: 'Residential Rooftop', type: 'Residential' },
    { area: 'Garkheda', city: '', size: '5 kW', label: 'On-Grid Home System', type: 'Residential' },
    { area: 'Satara Parisar', city: '', size: '4 kW', label: 'Rooftop + Net Metering', type: 'Residential' },
    { area: 'Waluj MIDC', city: '', size: '', label: 'Electrical & Industrial Solar Setup', type: 'Commercial' },
  ] as Project[],
};

export interface Project {
  area: string;
  city: string;
  size: string;
  label?: string;
  type: 'Residential' | 'Society' | 'Commercial' | 'EV Charger';
  /** Optional photo path, e.g. '/projects/baner.jpg' (put the file in /public) */
  image?: string;
}
