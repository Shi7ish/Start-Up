export type VehicleCategory = 'SUVs' | 'Sedans' | 'Hatchbacks' | 'Luxury / Performance'

export interface Vehicle {
  id: string
  name: string
  trim: string
  year: number
  price: number
  fuel: string
  transmission: string
  kms: number
  owner: string
  categories: VehicleCategory[]
  image: string
  highlights: string[]
  sold?: boolean
}

// Replace the demo listings and add the real contact details here.
// Use an international phone number (e.g. +91…) and digits only for WhatsApp.
export const showroomConfig = {
  name: 'PS Motorsport',
  city: 'Chhatrapati Sambhajinagar',
  state: 'Maharashtra',
  address: 'Chhatrapati Sambhajinagar, Maharashtra, India',
  phone: '',
  whatsappNumber: '',
  instagramUrl: '',
  openingHours: 'Contact the showroom to confirm visiting hours',
  mapsEmbedUrl: '',
  demoInventory: true,
  inventory: [
    { id: 'fortuner', name: 'Toyota Fortuner Legender', trim: '2.8 4×2 AT', year: 2022, price: 37.90, fuel: 'Diesel', transmission: 'Automatic', kms: 32000, owner: '1st Owner', categories: ['SUVs'], image: '/showroom/car-0.webp', highlights: ['Seven-seat cabin', '2.8L turbo diesel', 'Reversing camera'] },
    { id: 'bmw', name: 'BMW 3 Series', trim: '330i M Sport', year: 2021, price: 34.50, fuel: 'Petrol', transmission: 'Automatic', kms: 28000, owner: '1st Owner', categories: ['Sedans', 'Luxury / Performance'], image: '/showroom/car-1.webp', highlights: ['M Sport styling', '2.0L turbo petrol', 'Digital instrument cluster'] },
    { id: 'polo', name: 'Volkswagen Polo GT', trim: 'GT TSI', year: 2020, price: 8.75, fuel: 'Petrol', transmission: 'Automatic', kms: 24000, owner: '1st Owner', categories: ['Hatchbacks'], image: '/showroom/car-2.webp', highlights: ['Turbocharged TSI engine', 'Compact hatchback', 'Alloy wheels'] },
    { id: 'thar', name: 'Mahindra Thar', trim: 'LX Hard Top 4×4', year: 2022, price: 14.25, fuel: 'Diesel', transmission: 'Manual', kms: 21000, owner: '1st Owner', categories: ['SUVs'], image: '/showroom/car-3.webp', highlights: ['Selectable four-wheel drive', 'Hard-top cabin', 'Touchscreen infotainment'] },
    { id: 'c-class', name: 'Mercedes-Benz C-Class', trim: 'C 220d Progressive', year: 2020, price: 28.90, fuel: 'Diesel', transmission: 'Automatic', kms: 42000, owner: '1st Owner', categories: ['Sedans', 'Luxury / Performance'], image: '/showroom/car-4.webp', highlights: ['Premium interior', 'Diesel automatic', 'Drive mode selector'] },
    { id: 'mini', name: 'MINI Cooper S', trim: '3-Door Hatch', year: 2021, price: 29.50, fuel: 'Petrol', transmission: 'Automatic', kms: 19000, owner: '1st Owner', categories: ['Hatchbacks', 'Luxury / Performance'], image: '/showroom/car-5.webp', highlights: ['Turbocharged petrol engine', 'Three-door body', 'MINI driving modes'], sold: true },
  ] satisfies Vehicle[],
}
