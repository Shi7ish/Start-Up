/**
 * REBRAND HERE. Everything business-specific lives in this file.
 *
 * Confirm contact details and business claims before publishing. The phone
 * numbers below are placeholders; replace them with the installer’s details.
 * Leave a text value as '' to hide that item.
 */
export const companyConfig = {
  companyName: 'Sungrid Solar Power Energy',
  focus: 'PM Surya Ghar Rooftop Solar & Net Metering',
  city: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  serviceAreas: [
    'Waluj MIDC',
    'Bajaj Nagar',
    'CIDCO Waluj Mahanagar',
    'Wadgaon Kolhati',
    'Pandharpur',
    'All of Chhatrapati Sambhajinagar',
  ],
  discomName: 'MSEDCL',

  phoneDisplay: '[Insert Phone Number]',
  phoneDial: '[Insert Phone Number]',
  /** Country code + number, digits only (replace the provided placeholder). */
  whatsappNumber: '91[Insert 10-Digit Number]',
  email: '',

  address: 'Plot No. 54, Near Mini Dargha, Shriram Nagar, Waluj MIDC, Chhatrapati Sambhajinagar – 431136, Maharashtra',
  openingHours: 'Mon–Sat: 9:30 AM – 7:30 PM',
  pageTitle: 'Sungrid Solar Power Energy | PM Surya Ghar Rooftop Solar, Waluj MIDC, Chhatrapati Sambhajinagar',
  metaDescription: 'Sungrid Solar Power Energy | PM Surya Ghar Rooftop Solar, Waluj MIDC, Chhatrapati Sambhajinagar. Rooftop solar, MSEDCL net metering and subsidy support across Chhatrapati Sambhajinagar, Maharashtra.',
  /** Google Maps → Share → Embed a map → paste only the src URL */
  mapEmbedUrl: '',

  rating: '',
  reviewCount: '',
  empanelmentLabel: 'PM Surya Ghar Registered Vendor · 400+ Homes Powered in CSN',
  homesPowered: '400+',
  panelWarrantyYears: 25,

  showSampleLabel: false,
  projects: [
    { area: 'Waluj MIDC', city: '', size: '5 kW', label: 'Residential Rooftop', type: 'Residential' },
    { area: 'Bajaj Nagar', city: '', size: '3 kW', label: 'On-Grid Home System', type: 'Residential' },
    { area: 'CIDCO Waluj Mahanagar', city: '', size: '4 kW', label: 'Rooftop + Net Metering', type: 'Residential' },
    { area: 'Wadgaon Kolhati', city: '', size: '10 kW', label: 'Commercial Setup', type: 'Commercial' },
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
