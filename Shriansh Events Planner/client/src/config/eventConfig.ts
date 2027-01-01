export const eventConfig = {
  companyName: 'Shriansh Events Planner',
  companyTagline: 'Bespoke Wedding Planning, Floral Decor & Event Production',
  city: 'Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  area: 'Sindhi Colony, Balaji Nagar',
  trustLocation: 'Sindhi Colony, Balaji Nagar',
  serviceAreas: [
    'Balaji Nagar',
    'Sindhi Colony',
    'Garkheda',
    'Jalna Road',
    'Beed Bypass',
    'CIDCO',
    'Across Chhatrapati Sambhajinagar',
  ],
  address: 'Sindhi Colony, Balaji Nagar, Chhatrapati Sambhajinagar (Aurangabad), Maharashtra',
  phone: '[Insert Phone Number]',
  whatsappNumber: '91[Insert 10-Digit Number]',
  rating: 4.9,
  reviewCount: 116,
  startingPriceNote: 'Celebrations thoughtfully planned from ₹1,50,000',
  hours: 'Mon–Sun: 10:00 AM – 8:30 PM', // Confirm before publishing.
  instagramUrl: 'https://instagram.com/',
  mapQuery: 'Sindhi Colony, Balaji Nagar, Chhatrapati Sambhajinagar',
  heroImage: '/gallery/hero.svg',
}

export type Category = 'Wedding & Mandap' | 'Haldi & Sangeet' | 'Reception' | 'Corporate & Gala'

/** Put real photos in public/gallery and change the paths. */
export const portfolio: { image: string; category: Category; location: string; title: string; tall?: boolean }[] = [
  { image: '/gallery/1.svg', category: 'Wedding & Mandap', location: 'Balaji Nagar', title: 'Royal Floral Mandap', tall: true },
  { image: '/gallery/2.svg', category: 'Reception', location: 'Jalna Road', title: 'Grand Reception Stage Decor' },
  { image: '/gallery/3.svg', category: 'Haldi & Sangeet', location: 'Beed Bypass', title: 'Sangeet & Cocktail Night' },
  { image: '/gallery/4.svg', category: 'Haldi & Sangeet', location: 'CIDCO', title: 'Haldi & Mehendi Theme Setup', tall: true },
  { image: '/gallery/5.svg', category: 'Haldi & Sangeet', location: 'Sutgirni Chowk', title: 'Marigold Haldi Courtyard', tall: true },
  { image: '/gallery/6.svg', category: 'Wedding & Mandap', location: 'Garkheda', title: 'Pastel Garden Mandap' },
  { image: '/gallery/7.svg', category: 'Reception', location: 'Jalna Road', title: 'Candlelit Reception', tall: true },
  { image: '/gallery/8.svg', category: 'Corporate & Gala', location: 'Chhatrapati Sambhajinagar', title: 'Brand Launch Stage' },
]
