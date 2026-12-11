import Link from 'next/link'
import { ContactDetails } from '@/components/contact/contact-details'
import { ContactMap } from '@/components/contact/contact-map'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

export function ContactPreviewSection() {
  return (
    <section aria-labelledby="contact-preview-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="space-y-10 lg:col-span-5">
          <SectionHeading
            id="contact-preview-heading"
            eyebrow="Visit or Call"
            title="We Are Here to Help You Find the Right Property."
          />
          <ContactDetails />
          <Link href="/contact" className={cn(siteButtonVariants({ tone: 'outline' }), 'px-8 py-3.5')}>
            Contact Us
          </Link>
        </Reveal>

        <Reveal delay={150} className="lg:col-span-7">
          <ContactMap className="h-full" />
        </Reveal>
      </div>
    </section>
  )
}
