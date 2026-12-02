import {
  Armchair, Baby, Bike, Briefcase, Building2, Car, Laptop,
  Monitor, Package, PawPrint, Shirt, Smartphone, Tractor, TreePalm,
  Utensils, Wand2, type LucideIcon,
} from 'lucide-react'

export type MegaLink = { label: string; target?: string }
export type MegaColumn = { heading: string; links: MegaLink[] }
export type MegaCategory = {
  key: string
  label: string
  icon: LucideIcon
  /** rendered as the highlighted "Great deals!" style entry in the strip */
  accent?: boolean
  columns: MegaColumn[]
}

/**
 * Category taxonomy — mirrors leboncoin's landing strip and footer taxonomy
 * (Immobilier / Véhicules / Matériel pro / Emploi / Mode / Maison & Jardin /
 *  Famille / Électronique / Loisirs / Autres / Bons plans) adapted to Suparmall.
 * `target` routes into the prototype workspace sections; default is 'discover'.
 */
export const CATEGORIES: MegaCategory[] = [
  {
    key: 'property',
    label: 'Property',
    icon: Building2,
    columns: [
      {
        heading: 'For sale',
        links: [
          { label: 'All property', target: 'property' },
          { label: 'Apartments', target: 'property' },
          { label: 'Houses & villas', target: 'property' },
          { label: 'Land & plots', target: 'property' },
          { label: 'Commercial property', target: 'property' },
        ],
      },
      {
        heading: 'Rentals',
        links: [
          { label: 'Apartments to rent', target: 'property' },
          { label: 'Houses to rent', target: 'property' },
          { label: 'Co-living & shared flats', target: 'property' },
          { label: 'Holiday stays', target: 'property' },
        ],
      },
      {
        heading: 'Services',
        links: [
          { label: 'Offices & retail space', target: 'property' },
          { label: 'Moving & transport', target: 'property' },
          { label: 'Property agents', target: 'property' },
        ],
      },
    ],
  },
  {
    key: 'vehicles',
    label: 'Vehicles',
    icon: Car,
    columns: [
      {
        heading: 'Cars',
        links: [
          { label: 'All cars' },
          { label: 'Toyota' },
          { label: 'Nissan' },
          { label: 'Subaru' },
          { label: 'Mercedes-Benz' },
          { label: 'BMW' },
          { label: 'See all makes' },
        ],
      },
      {
        heading: 'Two & three wheels',
        links: [
          { label: 'Motorbikes' },
          { label: 'Bajaj boxers & tuk-tuks' },
          { label: 'Bicycles & e-bikes' },
        ],
      },
      {
        heading: 'Heavy & gear',
        links: [
          { label: 'Vans & pick-ups' },
          { label: 'Trucks & trailers' },
          { label: 'Car parts & tyres' },
        ],
      },
    ],
  },
  {
    key: 'pro',
    label: 'Professional equipment',
    icon: Tractor,
    columns: [
      {
        heading: 'Farm',
        links: [
          { label: 'All pro equipment' },
          { label: 'Tractors' },
          { label: 'Farm machinery' },
          { label: 'Irrigation & greenhouses' },
        ],
      },
      {
        heading: 'Industry & construction',
        links: [
          { label: 'Construction & site works' },
          { label: 'Heavy trucks' },
          { label: 'Lifting & handling' },
        ],
      },
      {
        heading: 'Business kit',
        links: [
          { label: 'Medical equipment' },
          { label: 'Restaurant & hotel equipment' },
          { label: 'Office & retail equipment' },
        ],
      },
    ],
  },
  {
    key: 'jobs',
    label: 'Jobs',
    icon: Briefcase,
    columns: [
      {
        heading: 'Hire talent',
        links: [
          { label: 'Post a project brief', target: 'opportunities' },
          { label: 'My opportunities', target: 'opportunities' },
          { label: 'Contracts & escrow', target: 'contracts' },
        ],
      },
      {
        heading: 'Find work',
        links: [
          { label: 'Freelance gigs' },
          { label: 'Full-time job offers' },
          { label: 'My proposals', target: 'bids' },
        ],
      },
    ],
  },
  {
    key: 'fashion',
    label: 'Fashion',
    icon: Shirt,
    columns: [
      {
        heading: 'Clothing',
        links: [
          { label: 'All fashion' },
          { label: 'Women' },
          { label: 'Men' },
          { label: 'Kids & teens' },
        ],
      },
      {
        heading: 'Shoes & accessories',
        links: [
          { label: 'Shoes' },
          { label: 'Watches & jewellery' },
          { label: 'Bags & luggage' },
        ],
      },
    ],
  },
  {
    key: 'home',
    label: 'Home & Garden',
    icon: Armchair,
    columns: [
      {
        heading: 'Furnish',
        links: [
          { label: 'All home & garden' },
          { label: 'Furniture' },
          { label: 'Appliances' },
          { label: 'Cookware & tableware' },
        ],
      },
      {
        heading: 'Style & maintain',
        links: [
          { label: 'Decoration' },
          { label: 'Household linen' },
          { label: 'DIY & tools' },
          { label: 'Garden & plants' },
        ],
      },
    ],
  },
  {
    key: 'family',
    label: 'Family',
    icon: Baby,
    columns: [
      {
        heading: 'Baby',
        links: [
          { label: 'All family' },
          { label: 'Baby equipment & prams' },
          { label: 'Car seats' },
          { label: 'Baby & kids clothing' },
        ],
      },
      {
        heading: 'Grow & play',
        links: [
          { label: 'Kids furniture' },
          { label: 'Toys & games' },
          { label: 'Babysitting & childminding' },
        ],
      },
    ],
  },
  {
    key: 'electronics',
    label: 'Electronics',
    icon: Smartphone,
    columns: [
      {
        heading: 'Computing & phones',
        links: [
          { label: 'All electronics' },
          { label: 'Computers & accessories' },
          { label: 'Tablets & e-readers' },
          { label: 'Phones — Apple · Samsung · Tecno' },
        ],
      },
      {
        heading: 'AV & gaming',
        links: [
          { label: 'TV, audio & photo' },
          { label: 'Consoles & video games' },
          { label: 'Smart home & wearables' },
        ],
      },
    ],
  },
  {
    key: 'leisure',
    label: 'Hobbies',
    icon: Bike,
    columns: [
      {
        heading: 'Hobbies',
        links: [
          { label: 'All leisure' },
          { label: 'Books, music & movies' },
          { label: 'Instruments & studio gear' },
          { label: 'Antiques & collections' },
        ],
      },
      {
        heading: 'Outdoors',
        links: [
          { label: 'Sport & outdoors' },
          { label: 'Bicycles & gear' },
          { label: 'Tickets & events' },
        ],
      },
    ],
  },
  {
    key: 'animals',
    label: 'Animals',
    icon: PawPrint,
    columns: [
      {
        heading: 'Pets',
        links: [
          { label: 'All animals' },
          { label: 'Pets & livestock' },
          { label: 'Pet accessories' },
          { label: 'Vet & grooming services' },
        ],
      },
    ],
  },
  {
    key: 'other',
    label: 'Others',
    icon: Package,
    columns: [
      {
        heading: 'Everything else',
        links: [
          { label: 'Free stuff & giveaways' },
          { label: 'Lost & found' },
          { label: 'Other ads' },
        ],
      },
    ],
  },
  {
    key: 'deals',
    label: 'Great deals!',
    icon: Package,
    accent: true,
    columns: [
      {
        heading: 'Hot right now',
        links: [
          { label: 'Flash deals', target: 'market' },
          { label: 'Below KSh 500', target: 'market' },
          { label: 'Free delivery picks', target: 'market' },
        ],
      },
    ],
  },
]

export type RecentSearch = { title: string; meta: string }

export const RECENT_SEARCHES: RecentSearch[] = [
  { title: 'Cars for sale', meta: 'All of Kenya' },
  { title: '2-bed apartments to rent', meta: 'House · New · Nairobi' },
]

/**
 * Trending inspiration tiles — the leboncoin "Trending right now" row.
 * `pick`/`nth` resolve a cover photo from the live catalog feed at runtime:
 * `pick` is a category substring, `nth` selects which matching row to use.
 */
export type TrendingTile = {
  label: string
  pick: string
  nth: number
  fallbackIcon: LucideIcon
}

export const TRENDING: TrendingTile[] = [
  { label: 'Change the scenery', pick: 'Decor & bedding', nth: 0, fallbackIcon: Wand2 },
  { label: 'Equip yourself', pick: 'Appliances', nth: 0, fallbackIcon: Utensils },
  { label: 'Take on new challenges', pick: 'Computers', nth: 0, fallbackIcon: Laptop },
  { label: 'Find your new haven', pick: 'Furniture', nth: 0, fallbackIcon: Armchair },
  { label: 'Refurbished computers', pick: 'Computers', nth: 1, fallbackIcon: Monitor },
]

export type CuratedStay = {
  id: string
  title: string
  location: string
  pricePerNight: number
  rating: number
  photo: string
}

/** Holiday-stay cards in the leboncoin "Seasonal rentals" format. */
export const STAYS: CuratedStay[] = [
  {
    id: 'stay-naivasha-cottage',
    title: 'Cottage minutes from Lake Naivasha, ideal for families',
    location: 'Naivasha, Nakuru',
    pricePerNight: 7500,
    rating: 4.9,
    photo: 'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'stay-naromoru-cabin',
    title: 'Mount Kenya view cabin with fireplace',
    location: 'Naro Moru, Nyeri',
    pricePerNight: 5700,
    rating: 4.8,
    photo: 'https://images.pexels.com/photos/2581922/pexels-photo-2581922.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'stay-kilimani-studio',
    title: 'Studio with garden and pool, Kilimani',
    location: 'Kilimani, Nairobi',
    pricePerNight: 6200,
    rating: 4.9,
    photo: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'stay-watamu-villa',
    title: 'Beachfront pool villa, Watamu',
    location: 'Watamu, Kilifi',
    pricePerNight: 9800,
    rating: 4.9,
    photo: 'https://images.pexels.com/photos/1268871/pexels-photo-1268871.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'stay-karen-home',
    title: 'Family garden home with staffing, Karen',
    location: 'Karen, Nairobi',
    pricePerNight: 15000,
    rating: 4.7,
    photo: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'stay-runda-villa',
    title: 'Modern villa with heated pool, Runda',
    location: 'Runda, Nairobi',
    pricePerNight: 18500,
    rating: 4.8,
    photo: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
]

export type CuratedCar = {
  id: string
  title: string
  price: number
  seller: string
  location: string
  pro: boolean
  photo: string
}

/** Motors cards in the leboncoin "Cars" format — Pro sellers get the badge. */
export const CARS: CuratedCar[] = [
  {
    id: 'car-hilux-2019',
    title: 'Toyota Hilux Double Cab 2019 · 68k km',
    price: 3450000,
    seller: 'Dennis K.',
    location: 'Industrial Area, Nairobi',
    pro: false,
    photo: 'https://images.pexels.com/photos/1149137/pexels-photo-1149137.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'car-evoque-2016',
    title: 'Range Rover Evoque 2016 · full service history',
    price: 4200000,
    seller: 'Kilimanjaro Motors',
    location: 'Mombasa Road, Nairobi',
    pro: true,
    photo: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'car-bmw-430i',
    title: 'BMW 430i Coupé 2017 · M-Sport package',
    price: 2980000,
    seller: 'Westlands Auto',
    location: 'Westlands, Nairobi',
    pro: true,
    photo: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'car-audi-a5',
    title: 'Audi A5 Sportback 2018 · 45 TFSI quattro',
    price: 2750000,
    seller: 'Rift Valley Dealers',
    location: 'Nakuru CBD',
    pro: true,
    photo: 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'car-amg-gt',
    title: 'Mercedes-AMG GT 2018 · 585 hp, immaculate',
    price: 6900000,
    seller: 'Lavington Prestige',
    location: 'Lavington, Nairobi',
    pro: true,
    photo: 'https://images.pexels.com/photos/112460/pexels-photo-112460.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    id: 'car-rs6-avant',
    title: 'Audi RS6 Avant 2020 · import, mileage 21k km',
    price: 7400000,
    seller: 'Kilimanjaro Motors',
    location: 'Nyali, Mombasa',
    pro: true,
    photo: 'https://images.pexels.com/photos/1035108/pexels-photo-1035108.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
]

export type Listing = {
  title: string
  price: string
  location: string
  category: string
  icon: LucideIcon
  tone: 'leaf' | 'stone' | 'sand'
  badge?: string
  age: string
}

/** Fallback feed used only when the catalog API returns nothing for a section. */
export const FALLBACK_LISTINGS: Record<string, Listing[]> = {
  tv: [
    { title: 'Samsung 49" Curved TV · wall mount included', price: 'KSh 26,500', location: 'Nairobi CBD', category: 'Electronics', icon: Monitor, tone: 'leaf', badge: 'Escrow eligible', age: 'today' },
    { title: 'Vitron 43" smart TV · Netflix & YouTube', price: 'KSh 18,900', location: 'Kisumu', category: 'Electronics', icon: Monitor, tone: 'stone', age: 'today' },
  ],
  fashion: [
    { title: 'Kitenge midi dress · tailor-made', price: 'KSh 2,400', location: 'Nakuru', category: 'Fashion', icon: Shirt, tone: 'sand', age: 'today' },
  ],
  home: [
    { title: '3-seater vintage leather sofa', price: 'KSh 15,000', location: 'Nyali, Mombasa', category: 'Home & Kitchen', icon: Armchair, tone: 'stone', age: 'today' },
  ],
  beauty: [
    { title: 'Shea butter skincare set · 4 pieces', price: 'KSh 1,850', location: 'Nairobi CBD', category: 'Beauty', icon: TreePalm, tone: 'leaf', age: 'today' },
  ],
}

export const COUNTIES: Array<{ group: string; items: string[] }> = [
  { group: 'Nairobi metro', items: ['Westlands', 'CBD', 'Kilimani', 'Karen', 'Embakasi'] },
  { group: 'Coast', items: ['Mombasa', 'Kilifi', 'Kwale', 'Lamu', 'Malindi'] },
  { group: 'Rift Valley', items: ['Nakuru', 'Eldoret', 'Naivasha', 'Kericho', 'Narok'] },
  { group: 'Central', items: ['Nyeri', 'Thika', 'Murang\u2019a', 'Nyandarua'] },
  { group: 'Nyanza & West', items: ['Kisumu', 'Kakamega', 'Kisii', 'Bungoma', 'Homa Bay'] },
  { group: 'Eastern & North-East', items: ['Machakos', 'Meru', 'Embu', 'Garissa', 'Isiolo'] },
]

export const BRAND_FAMILY = ['SupaHomes', 'SupaNewHomes', 'AgriSupa', 'SupaMachinery', 'SupaTrucks']
