export const eventConfig = {
  companyName: 'Shri Balaji Caterers and Event Management',
  companyTagline: 'Full-Service Wedding Catering, Mandap Decor & Event Management',
  city: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  area: 'Pundlik Nagar Road',
  trustLocation: 'Pundlik Nagar Road, Chhatrapati Sambhajinagar',
  serviceAreas: [
    'Pundlik Nagar',
    'Garkheda',
    'CIDCO',
    'Jalna Road',
    'Beed Bypass',
    'Sutgirni Chowk',
    'Across Chhatrapati Sambhajinagar',
  ],
  address: 'Pundlik Nagar Road, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  phone: '[Insert Phone Number]',
  whatsappNumber: '91[Insert 10-Digit Number]',
  rating: 4.7,
  reviewCount: 187,
  startingPriceNote: 'Celebrations thoughtfully planned from ₹1,50,000',
  hours: 'Mon–Sun: 10:00 AM – 8:30 PM', // Confirm before publishing.
  instagramUrl: 'https://instagram.com/',
  mapQuery: 'Pundlik Nagar Road, Chhatrapati Sambhajinagar',
  heroImage: '/gallery/hero.svg',
}

export type Category = 'Wedding & Mandap' | 'Haldi & Sangeet' | 'Reception' | 'Corporate & Gala'

/** Put real photos in public/gallery and change the paths. */
export const portfolio: { image: string; category: Category; location: string; title: string; tall?: boolean }[] = [
  { image: '/gallery/1.svg', category: 'Wedding & Mandap', location: 'Pundlik Nagar', title: 'Grand Wedding & Catering Setup', tall: true },
  { image: '/gallery/2.svg', category: 'Wedding & Mandap', location: 'Garkheda Parisar', title: 'Royal Floral Mandap' },
  { image: '/gallery/3.svg', category: 'Reception', location: 'Jalna Road', title: 'Reception Banquet & Live Counters' },
  { image: '/gallery/4.svg', category: 'Haldi & Sangeet', location: 'Beed Bypass', title: 'Haldi & Sangeet Decor', tall: true },
  { image: '/gallery/5.svg', category: 'Haldi & Sangeet', location: 'Sutgirni Chowk', title: 'Marigold Haldi Courtyard', tall: true },
  { image: '/gallery/6.svg', category: 'Wedding & Mandap', location: 'Garkheda', title: 'Pastel Garden Mandap' },
  { image: '/gallery/7.svg', category: 'Reception', location: 'Jalna Road', title: 'Candlelit Reception', tall: true },
  { image: '/gallery/8.svg', category: 'Corporate & Gala', location: 'Chhatrapati Sambhajinagar', title: 'Brand Launch Stage' },
]
