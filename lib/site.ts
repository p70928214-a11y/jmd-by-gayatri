export const SITE = {
  name: 'Jai Mata Di Real Estate Agency',
  description:
    'Explore residential and commercial property opportunities across Mumbai, including under-construction and ready-to-move-in homes.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000',
  locale: 'en_IN',
  phoneDisplay: '+91 7021163038',
  phoneNumber: '+917021163038',
  whatsappNumber: '917021163038',
  email: 'jmd.realestateagency@gmail.com',
  instagramUrl: 'https://www.instagram.com/jaimatadi_realestateagency/',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61569211104187',
  address:
    'The Hub Mall, Service Rd, Aarey Milk Colony, Goregaon East, Mumbai, Maharashtra 400063, India',
  postalCode: '400063',
} as const

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/contact', label: 'Contact Us' },
] as const

export const FOOTER_LINKS = [...NAV_LINKS, { href: '/privacy', label: 'Privacy Policy' }] as const

export const CALL_HREF = `tel:${SITE.phoneNumber}`

export const MAP_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`

export const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(SITE.address)}`

export function whatsappUrl(message?: string, number: string = SITE.whatsappNumber): string {
  const base = `https://wa.me/${number}`
  return message ? `${base}?text=${encodeURIComponent(message)}` : base
}

export function propertyEnquiryMessage(propertyName: string): string {
  return `Hello, I am interested in ${propertyName}. Please share more details.`
}

export const GENERAL_ENQUIRY_MESSAGE =
  'Hello, I would like to know more about properties available through Jai Mata Di Real Estate Agency.'
