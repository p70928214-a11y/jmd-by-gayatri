import type { Metadata } from 'next'
import { ContactDetails } from '@/components/contact/contact-details'
import { ContactMap } from '@/components/contact/contact-map'
import { EnquiryForm } from '@/components/forms/enquiry-form'
import { PageHero } from '@/components/shared/page-hero'
import { parseEnquiryType } from '@/lib/enquiry'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact Jai Mata Di Real Estate Agency by phone, WhatsApp, or enquiry form to discuss properties across Mumbai.',
  alternates: { canonical: '/contact' },
}

type ContactPageProps = {
  searchParams: Promise<{ type?: string }>
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { type } = await searchParams

  return (
    <>
      <PageHero
        singleLine
        eyebrow="Contact Us"
        title="Let's Find the Right Property for You."
        description="Share your requirement or ask a question about our services. Our team will get back to you."
      />

      <section aria-labelledby="contact-form-heading" className="bg-white pb-16 sm:pb-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="space-y-10 lg:col-span-5">
            <div>
              <h2 id="contact-details-heading" className="font-serif text-3xl">
                Reach Us Directly
              </h2>
              <div className="mt-8">
                <ContactDetails />
              </div>
            </div>
            <ContactMap />
          </div>

          <div className="rounded-2xl border border-line p-6 sm:p-10 lg:col-span-7">
            <h2 id="contact-form-heading" className="font-serif text-3xl">
              Send an Enquiry
            </h2>
            <p className="mt-3 text-charcoal/75">
              Fields marked as optional can be left blank. We will use your details only to respond to your enquiry.
            </p>
            <div className="mt-10">
              <EnquiryForm sourcePage="/contact" defaultEnquiryType={parseEnquiryType(type)} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
