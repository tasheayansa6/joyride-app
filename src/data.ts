export type RideOption = {
  id: string
  name: string
  etaMin: number
  priceEtb: number
  seats: number
  blurb: string
  icon: 'car' | 'car-sport' | 'car-outline' | 'bus-outline'
}

export const rideOptions: RideOption[] = [
  {
    id: 'economy',
    name: 'Economy',
    etaMin: 4,
    priceEtb: 185,
    seats: 4,
    blurb: 'Affordable everyday rides',
    icon: 'car-outline',
  },
  {
    id: 'comfort',
    name: 'Comfort',
    etaMin: 6,
    priceEtb: 265,
    seats: 4,
    blurb: 'Newer cars, extra space',
    icon: 'car',
  },
  {
    id: 'premium',
    name: 'Premium',
    etaMin: 8,
    priceEtb: 420,
    seats: 4,
    blurb: 'Top vehicles for special trips',
    icon: 'car-sport',
  },
  {
    id: 'xl',
    name: 'XL',
    etaMin: 10,
    priceEtb: 380,
    seats: 6,
    blurb: 'Room for groups up to 6',
    icon: 'bus-outline',
  },
]

export const recentPlaces = [
  { id: '1', title: 'Bole Medhanialem', subtitle: 'Bole, Addis Ababa' },
  { id: '2', title: 'Meskel Square', subtitle: 'Kirkos, Addis Ababa' },
  { id: '3', title: 'Piassa', subtitle: 'Arada, Addis Ababa' },
  { id: '4', title: 'Bole Airport', subtitle: 'ADD · Terminal 2' },
] as const

export const trips = [
  {
    id: 't1',
    from: 'Kazanchis',
    to: 'Bole Airport',
    when: 'Today · 07:42',
    priceEtb: 320,
    type: 'Comfort',
    status: 'Completed',
  },
  {
    id: 't2',
    from: 'CMC',
    to: 'Mexico Square',
    when: 'Yesterday · 18:15',
    priceEtb: 210,
    type: 'Economy',
    status: 'Completed',
  },
  {
    id: 't3',
    from: 'Piassa',
    to: 'Sarbet',
    when: 'Mon · 09:05',
    priceEtb: 195,
    type: 'Economy',
    status: 'Completed',
  },
] as const

export const user = {
  name: 'Selam Bekele',
  phone: '+251 9XX XXX XXX',
  city: 'Addis Ababa',
  rating: 4.96,
  trips: 128,
  walletEtb: 1250,
} as const
