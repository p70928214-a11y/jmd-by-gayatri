import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { CALL_HREF, GENERAL_ENQUIRY_MESSAGE, SITE, whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

type ContactDetailsProps = {
  className?: string
}

export function ContactDetails({ className }: ContactDetailsProps) {
  return (
    <div className={cn('space-y-8', className)}>
      <ul className="space-y-7">
        <li className="flex gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ivory">
            <Phone aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-charcoal/70">Phone</p>
            <a href={CALL_HREF} className="mt-1 block font-serif text-2xl transition-colors hover:text-gold">
              {SITE.phoneDisplay}
            </a>
          </div>
        </li>
        <li className="flex gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-ivory">
            <MapPin aria-hidden="true" className="size-5" />
          </span>
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-charcoal/70">Address</p>
            <address className="mt-1 text-lg leading-relaxed not-italic">{SITE.address}</address>
          </div>
        </li>
      </ul>

      <div className="grid gap-3 sm:grid-cols-2">
        <a
          href={CALL_HREF}
          className={cn(
            siteButtonVariants({ tone: 'primary' }),
            'w-full border-navy bg-navy text-ivory hover:border-navy-strong hover:bg-navy-strong hover:text-ivory',
          )}
        >
          <Phone aria-hidden="true" />
          Call Now
        </a>
        <a
          href={whatsappUrl(GENERAL_ENQUIRY_MESSAGE)}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            siteButtonVariants({ tone: 'primary' }),
            'w-full border-whatsapp bg-whatsapp text-ivory hover:border-whatsapp-strong hover:bg-whatsapp-strong hover:text-ivory',
          )}
        >
          <MessageCircle aria-hidden="true" />
          WhatsApp Us
        </a>
      </div>
    </div>
  )
}
