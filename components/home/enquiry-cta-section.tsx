import Link from 'next/link'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { Reveal } from '@/components/shared/reveal'
import { CALL_HREF } from '@/lib/site'
import { cn } from '@/lib/utils'

export function EnquiryCtaSection() {
  return (
    <section aria-labelledby="enquiry-cta-heading" className="border-y border-line bg-white text-charcoal">
      <Reveal className="mx-auto max-w-4xl px-5 py-16 text-center sm:py-20 lg:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal/70">Start Your Enquiry</p>
        <h2
          id="enquiry-cta-heading"
          className="mt-6 font-serif text-4xl leading-[1.1] text-balance sm:text-6xl"
        >
          Your Next Property Could Be Just One Enquiry Away.
        </h2>
        <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-charcoal/75">
          Tell us what you&apos;re looking for, and connect with Jai Mata Di Real Estate Agency to explore suitable
          property opportunities across Mumbai.
        </p>
        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contact" className={cn(siteButtonVariants({ tone: 'primary' }), 'px-8 py-3.5')}>
            Enquire Now
          </Link>
          <a href={CALL_HREF} className={cn(siteButtonVariants({ tone: 'outline' }), 'px-8 py-3.5')}>
            Call Us
          </a>
        </div>
      </Reveal>
    </section>
  )
}
