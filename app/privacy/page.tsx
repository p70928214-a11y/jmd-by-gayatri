import type { Metadata } from 'next'
import { PageHero } from '@/components/shared/page-hero'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Jai Mata Di Real Estate Agency handles the details you share when you enquire.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="mx-auto max-w-3xl space-y-8 px-5 pb-24 text-charcoal/80 lg:px-8">
        <div className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">What we collect</h2>
          <p className="leading-relaxed">
            When you submit an enquiry, we collect the details you choose to share: your name, phone number, and
            optionally your email address, budget, property requirement, and message. The website also records the
            page you enquired from so we can respond to the right listing.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">How we use it</h2>
          <p className="leading-relaxed">
            We use these details to respond to your enquiry about properties and our services. We do not use them for
            any other purpose described on this page.
          </p>
        </div>
        <div className="space-y-3">
          <h2 className="font-serif text-2xl text-charcoal">Contact us</h2>
          <p className="leading-relaxed">
            To ask about your details or request a change, call {SITE.phoneDisplay} or visit our office at{' '}
            {SITE.address}.
          </p>
        </div>
        <p className="rounded-lg border border-line bg-white p-4 text-sm leading-relaxed">
          This is a summary page. The complete privacy policy must be reviewed and confirmed by the agency before the
          site is launched.
        </p>
      </section>
    </>
  )
}
