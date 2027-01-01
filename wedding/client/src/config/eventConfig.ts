export const eventConfig = {
  companyName: 'Blue Flare Events',
  companyTagline: 'Luxury Wedding Planner, Event Decorator & Production',
  city: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  area: 'Vishalnagar, Garkheda Parisar',
  serviceAreas: [
    'Garkheda',
    'Jalna Road',
    'Beed Bypass',
    'CIDCO',
    'Sutgirni Chowk',
    'Destination weddings across Maharashtra',
  ],
  address: 'Vishalnagar, Garkheda Parisar, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  phone: '[Insert Phone Number]',
  whatsappNumber: '91[Insert 10-Digit Number]',
  rating: 4.8,
  reviewCount: 625,
  startingPriceNote: 'Celebrations thoughtfully planned from ₹1,50,000',
  hours: 'Mon–Sun: 10:00 AM – 8:30 PM', // Confirm before publishing.
  instagramUrl: 'https://instagram.com/',
  mapQuery: 'Vishalnagar, Garkheda Parisar, Chhatrapati Sambhajinagar',
  heroImage: '/gallery/hero.svg',
}

export type Category = 'Wedding & Mandap' | 'Haldi & Sangeet' | 'Reception' | 'Corporate & Gala'

/** Put real photos in public/gallery and change the paths. */
export const portfolio: { image: string; category: Category; location: string; title: string; tall?: boolean }[] = [
  { image: '/gallery/1.svg', category: 'Wedding & Mandap', location: 'Garkheda Parisar', title: 'Royal Floral Mandap', tall: true },
  { image: '/gallery/2.svg', category: 'Reception', location: 'Jalna Road', title: 'Grand Reception Stage Decor' },
  { image: '/gallery/3.svg', category: 'Haldi & Sangeet', location: 'Beed Bypass', title: 'Sangeet & Cocktail Night' },
  { image: '/gallery/4.svg', category: 'Haldi & Sangeet', location: 'CIDCO', title: 'Haldi Carnival Theme Setup', tall: true },
  { image: '/gallery/5.svg', category: 'Haldi & Sangeet', location: 'Sutgirni Chowk', title: 'Marigold Haldi Courtyard', tall: true },
  { image: '/gallery/6.svg', category: 'Wedding & Mandap', location: 'Garkheda', title: 'Pastel Garden Mandap' },
  { image: '/gallery/7.svg', category: 'Reception', location: 'Jalna Road', title: 'Candlelit Reception', tall: true },
  { image: '/gallery/8.svg', category: 'Corporate & Gala', location: 'Chhatrapati Sambhajinagar', title: 'Brand Launch Stage' },
]
