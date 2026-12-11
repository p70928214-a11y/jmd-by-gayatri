import { CALL_HREF, GENERAL_ENQUIRY_MESSAGE, SITE, whatsappUrl } from '@/lib/site'

const floatingLinkClass =
  'inline-flex size-14 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold'

export function WhatsAppButton() {
  return (
    <div className="fixed right-4 bottom-4 z-40 flex items-center gap-3 sm:right-6 sm:bottom-6">
      <a
        href={CALL_HREF}
        aria-label={`Call Jai Mata Di Real Estate Agency at ${SITE.phoneDisplay}`}
        className={floatingLinkClass}
      >
        <img
          src="/images/phone-contact.png"
          alt=""
          aria-hidden="true"
          className="size-14 rounded-full bg-card object-contain p-2 drop-shadow-md"
        />
      </a>
      <a
        href={whatsappUrl(GENERAL_ENQUIRY_MESSAGE)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Jai Mata Di Real Estate Agency on WhatsApp"
        className={floatingLinkClass}
      >
        <img
          src="/images/whatsapp-contact.png"
          alt=""
          aria-hidden="true"
          className="size-14 object-contain drop-shadow-md"
        />
      </a>
    </div>
  )
}
