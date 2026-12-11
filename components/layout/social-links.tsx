import { Mail, MessageCircle, Phone } from 'lucide-react'
import type { ReactNode } from 'react'
import { CALL_HREF, GENERAL_ENQUIRY_MESSAGE, SITE, whatsappUrl } from '@/lib/site'

const iconProps = {
  'aria-hidden': true,
  className: 'size-5',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  viewBox: '0 0 24 24',
} as const

function InstagramIcon() {
  return (
    <svg {...iconProps}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg {...iconProps}>
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  )
}

type SocialLink = { label: string; href: string; icon: ReactNode; external?: boolean }

const SOCIAL_LINKS: SocialLink[] = [
  { label: `Email ${SITE.email}`, href: `mailto:${SITE.email}`, icon: <Mail aria-hidden="true" className="size-5" /> },
  { label: `Call ${SITE.phoneDisplay}`, href: CALL_HREF, icon: <Phone aria-hidden="true" className="size-5" /> },
  {
    label: 'Chat on WhatsApp',
    href: whatsappUrl(GENERAL_ENQUIRY_MESSAGE),
    icon: <MessageCircle aria-hidden="true" className="size-5" />,
    external: true,
  },
  { label: 'Instagram', href: SITE.instagramUrl, icon: <InstagramIcon />, external: true },
  { label: 'Facebook', href: SITE.facebookUrl, icon: <FacebookIcon />, external: true },
]

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {SOCIAL_LINKS.map((link) => (
        <li key={link.label}>
          <a
            href={link.href}
            aria-label={link.label}
            title={link.label}
            {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-charcoal transition-colors hover:border-gold hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {link.icon}
          </a>
        </li>
      ))}
    </ul>
  )
}
