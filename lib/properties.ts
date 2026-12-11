export type PropertyCategory = 'residential' | 'commercial' | 'rental' | 'luxury' | 'plots-land'
export type PropertyStatus = 'under-construction' | 'ready-to-move'
export type PropertySort = 'recent' | 'price-asc' | 'price-desc'
export type PropertyArea = string
export type PropertyBudget = 'under-80-lakh' | '80-lakh-to-1-crore' | '1-crore-and-above'

export type PropertyImage = {
  src: string
  alt: string
}

export type PropertySpecifications = {
  bhk?: string
  carpetArea?: string
  builtUpArea?: string
  floor?: string
}

export type Property = {
  id: string
  slug: string
  title: string
  location: string
  /** Price in INR. Null means the price is available on request. */
  price: number | null
  /** Appended to the formatted price, for example "/ month" for rentals. */
  priceSuffix?: string
  category: PropertyCategory
  status: PropertyStatus
  description: string
  images: PropertyImage[]
  specifications?: PropertySpecifications
  amenities?: string[]
  possessionDate?: string
  featured: boolean
  /** Overrides the agency number for enquiries about this listing. */
  enquiryContact?: string
  addedOn: string
  /** Instagram reel ID. When set, the listing shows the reel instead of photos. */
  reelId?: string
  highlights?: string[]
  connectivity?: string[]
}

export const PROPERTY_CATEGORIES: readonly { value: PropertyCategory; label: string }[] = [
  { value: 'residential', label: 'Residential' },
  { value: 'commercial', label: 'Commercial' },
  { value: 'rental', label: 'Rental' },
  { value: 'luxury', label: 'Luxury' },
  { value: 'plots-land', label: 'Plots & Land' },
]

export const PROPERTY_AREAS: readonly { value: PropertyArea; label: string }[] = [
  { value: 'Andheri West', label: 'Andheri West' },
  { value: 'Goregaon East', label: 'Goregaon East' },
  { value: 'Goregaon West', label: 'Goregaon West' },
  { value: 'Jogeshwari', label: 'Jogeshwari' },
  { value: 'Kandivali West', label: 'Kandivali West' },
  { value: 'Kanjurmarg', label: 'Kanjurmarg' },
  { value: 'Malad East', label: 'Malad East' },
  { value: 'Malad West', label: 'Malad West' },
  { value: 'Vikhroli East', label: 'Vikhroli East' },
]

export type PropertyBudgetRange = { value: PropertyBudget; label: string; min?: number; max?: number }

export const PROPERTY_BUDGETS: readonly PropertyBudgetRange[] = [
  { value: 'under-80-lakh', label: 'Under ₹80 Lakh', max: 8_000_000 },
  { value: '80-lakh-to-1-crore', label: '₹80 Lakh to ₹1 Crore', min: 8_000_000, max: 10_000_000 },
  { value: '1-crore-and-above', label: '₹1 Crore and above', min: 10_000_000 },
]

export const PROPERTY_STATUSES: readonly { value: PropertyStatus; label: string }[] = [
  { value: 'under-construction', label: 'Under Construction' },
  { value: 'ready-to-move', label: 'Ready To Move' },
]

export const PROPERTY_SORT_OPTIONS: readonly { value: PropertySort; label: string }[] = [
  { value: 'recent', label: 'Recently Added' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

/*
 * Central property data source. Edit this array to add, change, or remove listings.
 * Entries with reelId come from the agency's Instagram project videos.
 */
export const PROPERTIES: readonly Property[] = [
  {
    id: 'JMD-R001',
    slug: 'jogeshwari-east-1-2-bhk-tower',
    title: 'Jogeshwari East 1 & 2 BHK Apartments',
    location: 'Jogeshwari East, Mumbai',
    price: 9500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'Newly launching 1 and 2 BHK apartments in a G+23 storey tower on an approx. 2-acre land parcel. Homes have open East and West views, Vastu-compliant layouts, and Jodi and duplex options. 1 BHK from Rs 95 Lacs and 2 BHK from Rs 1.40 Cr onwards.',
    images: [],
    specifications: { bhk: '1 & 2 BHK, Jodi and duplex available' },
    highlights: [
      'Approx. 2-acre land parcel',
      'G+23 storey tower',
      'Open view of East and West apartments',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Gymnasium',
      "Senior citizens' area",
      'Multipurpose court',
      '25+ more luxurious amenities',
    ],
    connectivity: [
      'Western Express Highway - 2 min',
      'Jogeshwari Vikhroli Link Road - 2 min',
      'Jogeshwari Metro Station - 4 min',
      'Mogra Metro Station - 5 min',
      'Pink Line Metro Station - 7 min',
      'Jogeshwari railway station - 10 min',
      'International Airport - 10 min',
      'Andheri railway station - 15 min',
    ],
    reelId: 'DghBTp5MABy',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R002',
    slug: 'kannamwar-nagar-vikhroli-east',
    title: 'Kannamwar Nagar Integrated Township',
    location: 'Kannamwar Nagar, Vikhroli East, Mumbai',
    price: 7900000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'An integrated township on approx. 1 acre beside mangroves and the creek, with a G+30 storey tower and open views from every window. 1 BHK from Rs 79 Lacs and 2 BHK from Rs 1.40 Cr onwards. Jodi options are also available.',
    images: [],
    specifications: { bhk: '1 & 2 BHK, Jodi options available' },
    highlights: [
      'Approx. 1 acre land parcel',
      'Integrated township project',
      'G+30 storey tower with 4-level podium car park',
      'Creek and mangrove views',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Swimming pool',
      'Kids play area',
      'Temples',
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '25+ luxurious amenities',
    ],
    connectivity: [
      'Eastern Express Highway - 2 min',
      'East-West Bridge - 3 min',
      'Vikhroli railway station - 5 min',
      'LBS Road - 5 min',
      'JVLR Metro Station - 5 min',
      'LBS Metro Station - 6 min',
      'Powai - 10 min',
      'BKC and Thane - 15 min',
      'International Airport - 15 min',
    ],
    reelId: 'DfPviH9tdDw',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R003',
    slug: 'goregaon-east-1-3-bhk-tower',
    title: 'Goregaon East 1, 2 & 3 BHK Tower',
    location: 'Goregaon East, Mumbai',
    price: 10500000,
    priceSuffix: '+ govt taxes',
    category: 'residential',
    status: 'under-construction',
    description:
      'A G+39 storey tower on approx. 1 acre in Goregaon East with open views of the East and West. 1 BHK (460 sq ft) from Rs 1.05 Cr, 2 BHK (626-704 sq ft) from Rs 1.48 Cr and 3 BHK (1100 sq ft) from Rs 2.50 Cr, all plus govt taxes. Flexible 25:25:25:25 and 10 x 10 CLP payment plans. Jodi options are available.',
    images: [],
    specifications: { bhk: '1 BHK (460 sq ft), 2 BHK (626-704 sq ft), 3 BHK (1100 sq ft)' },
    highlights: [
      'Approx. 1 acre land parcel',
      'G+39 storey tower',
      'Open view of East and West apartments',
      'Vastu-compliant apartments',
      'Flexible payment plans: 25:25:25:25 and 10 x 10 CLP',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '35+ luxurious amenities',
    ],
    connectivity: [
      'Western Express Highway - 2 min',
      'Nirlon Knowledge Park - 2 min',
      'Hub Mall - 2 min',
      'Nesco BEC - 5 min',
      'Ram Mandir railway station - 5 min',
      'Goregaon railway station - 5 min',
      'Goregaon East Metro Station - 5 min',
    ],
    reelId: 'DfIPR_IN4B5',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R004',
    slug: 'goregaon-east-iconic-address',
    title: 'Iconic New Address in Goregaon East',
    location: 'Goregaon East, Mumbai',
    price: 10500000,
    priceSuffix: '+ govt taxes',
    category: 'residential',
    status: 'under-construction',
    description:
      'A premium new address in Goregaon East with a G+39 storey tower and open views of the East and West. 1 BHK from Rs 1.05 Cr and 2 BHK from Rs 1.50 Cr, plus govt taxes. Jodi options and flexible payment plans are available.',
    images: [],
    specifications: { bhk: '1 & 2 BHK, Jodi options available' },
    highlights: [
      'Approx. 1 acre land parcel',
      'G+39 storey tower',
      'Open view of East and West apartments',
      'Vastu-compliant apartments',
      'Flexible payment plans',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '35+ luxurious amenities',
    ],
    connectivity: [
      'Western Express Highway - 2 min',
      'Nirlon Knowledge Park - 2 min',
      'Hub Mall - 2 min',
      'Nesco BEC - 5 min',
      'Ram Mandir railway station - 5 min',
      'Goregaon railway station - 5 min',
      'Goregaon East Metro Station - 5 min',
    ],
    reelId: 'DeteQgItiV5',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R005',
    slug: 'malad-west-balcony-homes',
    title: 'Malad West Balcony Homes',
    location: 'Malad West, Mumbai',
    price: 7500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'An integrated township on approx. 2 acres in Malad West with a G+22 storey tower, surrounded by a spiritual location with 3-4 temples. 1 BHK (balcony) from Rs 75 Lacs and 2 BHK (balcony) from Rs 1.10 Cr onwards. 1+1 Jodi is also available, with flexible payment plans.',
    images: [],
    specifications: { bhk: '1 & 2 BHK (balcony), 1+1 Jodi available' },
    highlights: [
      'Approx. 2-acre land parcel',
      'Integrated township project',
      'G+22 storey tower',
      'Surrounded by a spiritual location with 3-4 temples',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Shiv Temple',
      'Jain Temple nearby',
      'Ganesh Temple',
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '30+ luxurious amenities',
    ],
    connectivity: [
      'Bhoomi Park Road - 0 min',
      'Billabong School - 0 min',
      'Link Road - 5 min',
      'Meeth Chowky Metro Station - 5 min',
      'Kandivali railway station - 10 min',
      'Malad railway station - 10 min',
      'Western Express Highway - 15 min',
      'International Airport - 25 min',
    ],
    reelId: 'Dejj34fty1Y',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R006',
    slug: 'andheri-west-rera-affordable',
    title: 'Andheri West Affordable Project (RERA)',
    location: 'Andheri West, Mumbai',
    price: 9900000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'Andheri West’s affordable project, now RERA registered. A low-density G+20 storey tower with modern amenities, open views from all windows and Vastu-compliant apartments. Starting from Rs 99 Lacs, with 1+1 BHK Jodi options and flexible payment plans.',
    images: [],
    specifications: { bhk: '1 BHK, 1+1 BHK Jodi available' },
    highlights: [
      'Low-density project',
      'G+20 storey tower with modern amenities',
      'Open view from all windows',
      'Vastu-compliant apartments',
      'RERA registered',
    ],
    connectivity: [
      'DN Nagar Metro Station - 3 min',
      'Link Road - 3 min',
      'Upcoming Coastal Road - 5 min',
      'Andheri railway station - 10 min',
      'Western Express Highway - 15 min',
      'International Airport - 20 min',
    ],
    reelId: 'DdwuDvfNKp-',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R007',
    slug: 'malad-west-price-launch',
    title: 'Malad West Launch at Competitive Price',
    location: 'Malad West, Mumbai',
    price: 7500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'Malad West project launched at a competitive price: 1 BHK (balcony) from Rs 75 Lacs onwards, with 1+1 Jodi options and flexible payment plans. A G+22 storey tower on approx. 2 acres with 30+ luxurious amenities.',
    images: [],
    specifications: { bhk: '1 BHK (balcony), 1+1 Jodi available' },
    highlights: [
      'Approx. 2-acre land parcel',
      'Integrated township project',
      'G+22 storey tower',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Shiv Temple',
      'Jain Temple nearby',
      'Ganesh Temple',
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '30+ luxurious amenities',
    ],
    connectivity: [
      'Bhoomi Park Road - 0 min',
      'Billabong School - 0 min',
      'Link Road - 5 min',
      'Meeth Chowky Metro Station - 5 min',
      'Kandivali railway station - 10 min',
      'Malad railway station - 10 min',
      'Western Express Highway - 15 min',
      'International Airport - 25 min',
    ],
    reelId: 'Ddwr6DCt0K1',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R008',
    slug: 'malcolm-baug-andheri-west',
    title: 'Malcolm Baug Open-View Project',
    location: 'Malcolm Baug, Andheri West, Mumbai',
    price: 10500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'An open-view project on approx. 1.5 acres in Andheri West with a G+19 storey tower. 1 BHK from Rs 1.05 Cr and 2 BHK from Rs 1.60 Cr onwards. All Jodi options are available, with flexible payment plans.',
    images: [],
    specifications: { bhk: '1 & 2 BHK, Jodi options available' },
    highlights: [
      'Approx. 1.5-acre land parcel',
      'G+19 storey tower',
      'Open view from all windows',
      'Vastu-compliant apartments',
      'Flexible payment plans',
    ],
    connectivity: [
      'Lokhandwala Circle - 7 min',
      'Azad Nagar Metro Station - 4 min',
      'Link Road - 5 min',
      'Upcoming Coastal Road - 8 min',
      'SV Road - 3 min',
      'Andheri railway station - 10 min',
      'Western Express Highway - 15 min',
      'International Airport - 20 min',
    ],
    reelId: 'DdwnmEDN436',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R009',
    slug: 'malad-west-township-launch',
    title: 'Malad West Township Launch',
    location: 'Malad West, Mumbai',
    price: 7500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'A township launching in Malad West with an attractive price: 1 BHK (balcony) from Rs 75 Lacs and 2 BHK (balcony) from Rs 1.10 Cr onwards. All Jodi options are available, with flexible payment plans. A G+22 storey tower on approx. 2 acres.',
    images: [],
    specifications: { bhk: '1 & 2 BHK (balcony), Jodi options available' },
    highlights: [
      'Approx. 2-acre land parcel',
      'Integrated township project',
      'G+22 storey tower',
      'Surrounded by a spiritual location with 3-4 temples',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Shiv Temple',
      'Jain Temple nearby',
      'Ganesh Temple',
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '30+ luxurious amenities',
    ],
    connectivity: [
      'Bhoomi Park Road - 0 min',
      'Billabong School - 0 min',
      'Link Road - 5 min',
      'Meeth Chowky Metro Station - 5 min',
      'Kandivali railway station - 10 min',
      'Malad railway station - 10 min',
      'Western Express Highway - 15 min',
      'International Airport - 25 min',
    ],
    reelId: 'Ddbn2k_vJs8',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R010',
    slug: 'jogeshwari-andheri-east-luxury-homes',
    title: 'Jogeshwari & Andheri East Luxury Homes',
    location: 'Between Jogeshwari and Andheri East, Mumbai',
    price: 10500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'Nearing possession: approx. 2.08 acres of land with a G+21 storey tower and 40+ luxurious amenities, open views of the East and West, and a Vastu-compliant layout. 1 BHK from Rs 1.05 Cr and 2 BHK from Rs 1.40 Cr onwards, with balcony, Jodi and duplex options.',
    images: [],
    specifications: { bhk: '1 & 2 BHK, balconies, Jodi and duplex available' },
    highlights: [
      'Approx. 2.08-acre land parcel',
      'G+21 storey tower',
      'Open view of East and West apartments',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Swimming pool',
      'Kids play area',
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '40+ luxurious amenities',
    ],
    connectivity: [
      'Western Express Highway',
      'Jogeshwari Metro Station - 3 min',
      'Mogra Metro Station - 3 min',
      'Pink Line Metro Station - 3 min',
      'Jogeshwari Vikhroli Link Road - 3 min',
      'Jogeshwari railway station - 7 min',
      'Andheri railway station - 10 min',
      'International Airport - 15 min',
    ],
    reelId: 'DdZb3k5tYrf',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R011',
    slug: 'malad-east-kurar-township',
    title: 'Malad East Township Near Kurar Metro',
    location: 'Malad East, near Kurar Metro Station, Mumbai',
    price: 6400000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'An integrated township on 9 acres in Malad East, launching near Kurar Metro Station. A G+42 storey tower with 50+ luxurious amenities and an Olympic-size swimming pool. 1 BHK from Rs 64 Lacs, 2 BHK from Rs 92 Lacs and 3 BHK from Rs 1.45 Cr onwards, with Jodi options available.',
    images: [],
    specifications: { bhk: '1, 2 & 3 BHK, Jodi options available' },
    highlights: [
      '9-acre land parcel',
      'Integrated township project',
      'G+42 storey tower',
      'Surrounded by a spiritual location with 3-4 temples',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Olympic-size swimming pool',
      'Kids play area',
      'Shiv Temple',
      'Jain Temple with derasar',
      'Ganesh Temple',
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '50+ luxurious amenities',
    ],
    connectivity: [
      'Kurar Metro Station - 2 min',
      'Western Express Highway - 2 min',
      'Kurar Jain Mandir nearby',
    ],
    reelId: 'Dc1b9rmNMP1',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R012',
    slug: 'andheri-west-affordable-1-5-acre',
    title: 'Andheri West Affordable Launch',
    location: 'Andheri West, Mumbai',
    price: 10500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'Newly launching in Andheri West: approx. 1.5 acres of land and a G+19 storey tower with modern amenities. Open views from all windows and Vastu-compliant apartments. 1 BHK from Rs 1.05 Cr and 2 BHK from Rs 1.60 Cr onwards, with Jodi options available.',
    images: [],
    specifications: { bhk: '1 & 2 BHK, Jodi options available' },
    highlights: [
      'Approx. 1.5-acre land parcel',
      'G+19 storey tower with modern amenities',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    connectivity: [
      'Lokhandwala Circle - 7 min',
      'Azad Nagar Metro Station - 4 min',
      'Link Road - 5 min',
      'Upcoming Coastal Road - 8 min',
      'SV Road - 3 min',
      'Andheri railway station - 10 min',
      'Western Express Highway - 15 min',
      'International Airport - 20 min',
    ],
    reelId: 'DcjbHWJtx53',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R013',
    slug: 'kandivali-west-charkop-affordable',
    title: 'Kandivali West Charkop Affordable Project',
    location: 'Charkop, Kandivali West, Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description:
      'The most affordable project in Charkop, Kandivali West, with a reputed developer. Contact us for configurations, pricing and a site visit.',
    images: [],
    reelId: 'DcX8d2VNhJO',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R014',
    slug: 'andheri-west-presenting',
    title: 'Presenting Andheri West',
    location: 'Andheri West, Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description: 'A new project presentation in Andheri West. Contact us for configurations, pricing and a site visit.',
    images: [],
    reelId: 'DcRVUaXtIrf',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R015',
    slug: 'malad-east-affordable-township',
    title: 'Malad East Affordable Township',
    location: 'Malad East, Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description:
      'The most affordable township project in Malad East, around 15 minutes from the International Airport. Contact us for configurations, pricing and a site visit.',
    images: [],
    connectivity: ['International Airport - 15 min'],
    reelId: 'DcDcHMsNLcB',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R016',
    slug: 'mumbai-project-showcase-1',
    title: 'Featured Project Walkthrough',
    location: 'Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description: 'Watch the project walkthrough and contact us for location, configurations, pricing and a site visit.',
    images: [],
    reelId: 'Db6JaJVtoH_',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R017',
    slug: 'mumbai-project-showcase-2',
    title: 'Project Showcase',
    location: 'Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description: 'Watch the project walkthrough and contact us for location, configurations, pricing and a site visit.',
    images: [],
    reelId: 'Db3cbZJt7vp',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R018',
    slug: 'malad-west-nearing-possession-low-density',
    title: 'Malad West Low-Density, Nearing Possession',
    location: 'Malad West, Mumbai',
    price: 12000000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'A nearing-possession, low-density project in Malad West on a freehold land parcel with G+22 storey towers. 1 BHK from Rs 1.20 Cr and 2 BHK from Rs 1.89 Cr onwards. All Jodi options are available, with flexible payment plans.',
    images: [],
    specifications: { bhk: '1 & 2 BHK, Jodi options available' },
    highlights: [
      'Freehold land parcel',
      'Low-density project',
      'G+22 storey towers',
      'Open view from all windows',
      'Vastu-compliant apartments',
      'Flexible payment plans',
    ],
    amenities: [
      "Kids' play area",
      'Gymnasium',
      'Senior citizens area',
      'Double-height lobby',
      '15+ luxurious amenities',
    ],
    connectivity: [
      'Orlem Circle - 0 min',
      "St Joseph's School nearby",
      'Meeth Chowky Metro Station - 2 min',
      'Link Road - 2 min',
      'Western Express Highway - 10 min',
      'Malad railway station - 10 min',
      'International Airport - 25 min',
    ],
    enquiryContact: '7021163038',
    reelId: 'DbyG0AmtwgF',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R019',
    slug: 'andheri-west-rare-opportunity',
    title: 'Rare Opportunity in Andheri West',
    location: 'Andheri West, Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description: 'A rare opportunity in Andheri West. Contact us for configurations, pricing and a site visit.',
    images: [],
    reelId: 'DbfQkTztThc',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R020',
    slug: 'malad-east-pathanwadi-luxury',
    title: 'Pathanwadi Luxury Lifestyle Project',
    location: 'Pathanwadi, Malad East, Mumbai',
    price: 10500000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      "Pathanwadi's most in-demand project in Malad East: an elegant tower on approx. 1 acre with 25+ luxurious amenities, surrounded by high-street retail, hospitals and schools. 1 BHK from Rs 1.05 Cr and 2 BHK from Rs 1.32 Cr onwards. Jodi and duplex options are available.",
    images: [],
    specifications: { bhk: '1 & 2 BHK, Jodi and duplex available' },
    highlights: [
      'Approx. 1 acre land parcel',
      'Elegant tower with modern living spaces',
      'Surrounded by high-street retail, hospitals and schools',
      'Open East and West views',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '25+ luxurious amenities',
    ],
    connectivity: [
      'GMLR - 1 min',
      'Oberoi Mall - 5 min',
      'Western Express Highway - 5 min',
      'Dindoshi Metro Station - 5 min',
      'Malad railway station - 10 min',
      'Goregaon railway station - 15 min',
    ],
    reelId: 'DbQ-am9NQa9',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R021',
    slug: 'kandivali-west-mg-road',
    title: 'Kandivali West MG Road Project',
    location: 'MG Road, Kandivali West, Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description: 'A project on MG Road, Kandivali West. Contact us for configurations, pricing and a site visit.',
    images: [],
    reelId: 'DbGc21SOvbz',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R022',
    slug: 'mumbai-project-showcase-3',
    title: 'New Project Highlight',
    location: 'Mumbai',
    price: null,
    category: 'residential',
    status: 'under-construction',
    description: 'Watch the project walkthrough and contact us for location, configurations, pricing and a site visit.',
    images: [],
    reelId: 'Da3EzjWNPn8',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R023',
    slug: 'andheri-west-luxury-high-rise',
    title: 'Andheri West Luxury High-Rise',
    location: 'Andheri West, Mumbai',
    price: 57500000,
    priceSuffix: 'onwards',
    category: 'luxury',
    status: 'under-construction',
    description:
      'A new address in the heart of Andheri West: a low-density G+37 storey high-rise on approx. 1 acre with 45+ luxurious amenities, including an infinity pool and private theatre. 3.5 BHK from Rs 5.75 Cr and 4 BHK from Rs 6.27 Cr onwards. Jodi options are available.',
    images: [],
    specifications: { bhk: '3.5 & 4 BHK, Jodi options available' },
    highlights: [
      'Approx. 1 acre land parcel',
      'Low-density project',
      'G+37 storey high-rise tower',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Infinity swimming pool',
      'Fully equipped gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      'Private theatre',
      '45+ luxurious amenities',
    ],
    connectivity: [
      'Link Road - 0 min',
      'Lokhandwala Circle - 2 min',
      'DN Nagar Metro Station - 5 min',
      'Upcoming Coastal Road - 5 min',
      'SV Road - 7 min',
      'Andheri railway station - 10 min',
      'Western Express Highway - 15 min',
      'International Airport - 20 min',
    ],
    reelId: 'DayI3TFNauP',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R024',
    slug: 'kanjurmarg-lbs-road-township',
    title: 'LBS Road Kanjurmarg Township',
    location: 'LBS Road, Kanjurmarg, Mumbai',
    price: 18400000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      'One of the biggest township projects, right on LBS Road in Kanjurmarg: 25 acres of freehold land and a G+52 storey tower with 50+ luxurious amenities. 2 BHK from Rs 1.84 Cr and 3 BHK from Rs 2.78 Cr onwards, with a flexible 25:25:25:25 payment plan. Jodi and duplex options are available.',
    images: [],
    specifications: { bhk: '2 & 3 BHK, Jodi and duplex available' },
    highlights: [
      '25-acre freehold land parcel',
      'Integrated township project',
      'G+52 storey tower',
      '7-level podium car park',
      'Landscaped garden and city views',
      'Vastu-compliant apartments',
      'Flexible 25:25:25:25 payment plan',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '50+ luxurious amenities',
    ],
    connectivity: [
      'LBS Road - 0 min',
      'East-West Bridge - 0 min',
      'LBS Metro Station - 1 min',
      'Eastern Express Highway - 5 min',
      'Bhandup / Kanjur railway station - 5 min',
      'JVLR Metro Station - 5 min',
      'Powai - 10 min',
      'Thane - 10 min',
      'International Airport - 20 min',
    ],
    reelId: 'DavAVMONCx_',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R025',
    slug: 'goregaon-west-jawahar-nagar-tallest',
    title: 'Jawahar Nagar Tallest Tower, Goregaon West',
    location: 'Jawahar Nagar, Goregaon West, Mumbai',
    price: 19000000,
    priceSuffix: '+ govt taxes',
    category: 'residential',
    status: 'under-construction',
    description:
      "Goregaon West's most in-demand project: the tallest tower in Jawahar Nagar, a G+39 storey tower on approx. 3.5 acres with 40+ luxurious amenities. 2 BHK from Rs 1.90 Cr and 2+2 BHK Jodi from Rs 3.80 Cr, plus govt taxes. Flexible 30:30:40 bullet and 10 x 10 CLP payment plans.",
    images: [],
    specifications: { bhk: '2 BHK, 2+2 BHK Jodi available' },
    highlights: [
      'Approx. 3.5-acre land parcel',
      'G+39 storey tower',
      'Open East and West views',
      'Vastu-compliant apartments',
      'Flexible payment plans: 30:30:40 bullet and 10 x 10 CLP',
    ],
    amenities: [
      'Swimming pool',
      "Kids' play area",
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '35+ luxurious amenities',
    ],
    connectivity: [
      'SV Road - 2 min walk',
      'Link Road - 5 min',
      'Western Express Highway - 5 min',
      'Goregaon East Metro Station - 5 min',
      'Goregaon West railway station - 7 min walk',
    ],
    reelId: 'DZ5U01jNwKo',
    featured: false,
    addedOn: '2026-12-07',
  },
  {
    id: 'JMD-R026',
    slug: 'malad-east-9-acre-township',
    title: 'Malad East 9-Acre Affordable Township',
    location: 'Malad East, near Kurar Metro Station, Mumbai',
    price: 6300000,
    priceSuffix: 'onwards',
    category: 'residential',
    status: 'under-construction',
    description:
      "Malad East's most affordable township: 9 acres with a G+42 storey tower, 50+ luxurious amenities and an Olympic-size swimming pool. 1 BHK from Rs 63 Lacs, 2 BHK from Rs 89 Lacs and 3 BHK from Rs 1.41 Cr onwards. Jodi options and flexible payment plans are available.",
    images: [],
    specifications: { bhk: '1, 2 & 3 BHK, Jodi options available' },
    highlights: [
      '9-acre land parcel',
      'Integrated township project',
      'G+42 storey tower',
      'Surrounded by a spiritual location with 3-4 temples',
      'Open view from all windows',
      'Vastu-compliant apartments',
    ],
    amenities: [
      'Olympic-size swimming pool',
      "Kids' play area",
      'Shiv Temple',
      'Jain Temple with derasar',
      'Ganesh Temple',
      'Gymnasium',
      'Senior citizens area',
      'Multipurpose court',
      '50+ luxurious amenities',
    ],
    connectivity: [
      'Kurar Jain Mandir - 0 min',
      'Kurar Metro Station - 2 min',
      'Western Express Highway - 2 min',
      'Malad railway station - 10 min',
      'International Airport - 15 min',
    ],
    reelId: 'DZCaK_IthLp',
    featured: false,
    addedOn: '2026-12-07',
  },
]

const priceOrder = (property: Property) => property.price ?? Number.MAX_SAFE_INTEGER

function comparePropertiesBy(sort: PropertySort): (a: Property, b: Property) => number {
  switch (sort) {
    case 'price-asc':
      return (a, b) => priceOrder(a) - priceOrder(b)
    case 'price-desc':
      return (a, b) => priceOrder(b) - priceOrder(a)
    case 'recent':
      return (a, b) => b.addedOn.localeCompare(a.addedOn)
  }
}

export type PropertyFilters = {
  category: PropertyCategory | null
  area: PropertyArea | null
  budget: PropertyBudget | null
  sort: PropertySort
}

function isWithinBudget(price: number | null, budget: PropertyBudget): boolean {
  const range = PROPERTY_BUDGETS.find((option) => option.value === budget)
  if (!range) return true
  return price !== null && price >= (range.min ?? 0) && price < (range.max ?? Number.POSITIVE_INFINITY)
}

export function filterAndSortProperties({ category, area, budget, sort }: PropertyFilters): Property[] {
  return PROPERTIES.filter(
    (property) =>
      (category === null || property.category === category) &&
      (area === null || property.location.includes(area)) &&
      (budget === null || isWithinBudget(property.price, budget)),
  ).sort(comparePropertiesBy(sort))
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return PROPERTIES.find((property) => property.slug === slug)
}

export function getFeaturedProperties(): Property[] {
  return PROPERTIES.filter((property) => property.featured)
}

export function getSimilarProperties(property: Property, limit = 3): Property[] {
  const otherProperties = PROPERTIES.filter((candidate) => candidate.slug !== property.slug)
  const sameCategory = otherProperties.filter((candidate) => candidate.category === property.category)
  const others = otherProperties.filter((candidate) => candidate.category !== property.category)
  return [...sameCategory, ...others].slice(0, limit)
}

export function formatPropertyPrice(property: Property): string {
  if (property.price === null) return 'Price on request'
  if (property.priceSuffix) {
    return `₹${property.price.toLocaleString('en-IN')} ${property.priceSuffix}`
  }
  if (property.price >= 10_000_000) return `₹${(property.price / 10_000_000).toFixed(2)} Cr`
  return `₹${(property.price / 100_000).toFixed(2)} Lakh`
}

export function getCategoryLabel(value: PropertyCategory): string {
  return PROPERTY_CATEGORIES.find((category) => category.value === value)?.label ?? value
}

export function getStatusLabel(value: PropertyStatus): string {
  return PROPERTY_STATUSES.find((status) => status.value === value)?.label ?? value
}

export function isPropertyCategory(value: string | null): value is PropertyCategory {
  return PROPERTY_CATEGORIES.some((category) => category.value === value)
}

export function isPropertyArea(value: string | null): value is PropertyArea {
  return PROPERTY_AREAS.some((area) => area.value === value)
}

export function isPropertyBudget(value: string | null): value is PropertyBudget {
  return PROPERTY_BUDGETS.some((budget) => budget.value === value)
}

export function isPropertySort(value: string | null): value is PropertySort {
  return PROPERTY_SORT_OPTIONS.some((option) => option.value === value)
}
