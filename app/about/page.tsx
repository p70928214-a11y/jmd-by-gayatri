import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { PageHero } from '@/components/shared/page-hero'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Learn about Jai Mata Di Real Estate Agency and our approach to residential and commercial property opportunities across Mumbai.',
  alternates: { canonical: '/about' },
}

const FOCUS_AREAS = [
  {
    title: 'Under-construction and ready-to-move-in homes',
    description:
      'We help you compare homes at different stages, from ongoing development to properties ready for possession.',
  },
  {
    title: 'Residential and commercial opportunities',
    description:
      'Whether you need a home, an office, or a space for your business, we help you explore suitable options across Mumbai.',
  },
  {
    title: 'Transparent terms',
    description:
      'Our zero-brokerage offering applies subject to applicable terms, and we explain those terms clearly before you decide.',
  },
  {
    title: 'Personal attention',
    description:
      'Every enquiry is handled by our team, so you can share your requirements and get a considered response.',
  },
]

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Jai Mata Di"
        title="Helping You Discover Property Opportunities Across Mumbai."
        description="We connect buyers, sellers, and renters with residential and commercial property opportunities in one of India's most dynamic cities."
        image={{
          src: '/images/mumbai-commercial.jpg',
          alt: 'Glass-fronted commercial building with a landscaped entrance and palm trees',
        }}
      />

      <section aria-labelledby="who-we-are-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <Reveal className="lg:col-span-5">
            <SectionHeading id="who-we-are-heading" eyebrow="Who We Are" title="A Trusted Point of Contact for Property." />
          </Reveal>
          <Reveal delay={120} className="space-y-6 text-lg leading-relaxed text-charcoal/80 lg:col-span-6 lg:col-start-7">
            <p>
              With 26 years of experience, Jai Mata Di Real Estate Agency is a second-generation business helping
              customers explore property with a clear, well-organised approach. We present opportunities across
              residential and commercial categories and help you understand which options fit your goals.
            </p>
            <p>
              Our office is based in Goregaon East, Mumbai, and our team is available by phone and WhatsApp to answer
              your questions.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="focus-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <SectionHeading
            id="focus-heading"
            eyebrow="What We Focus On"
            title="The Principles Behind Every Enquiry."
          />
          <ol className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2">
            {FOCUS_AREAS.map((area, index) => (
              <li key={area.title} className="border-t border-charcoal/15 pt-8">
                <Reveal delay={index * 100}>
                  <p className="font-serif text-lg text-charcoal/70">{String(index + 1).padStart(2, '0')}</p>
                  <h3 className="mt-3 font-serif text-2xl leading-tight">{area.title}</h3>
                  <p className="mt-4 leading-relaxed text-charcoal/75">{area.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="gallery-heading" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <h2 id="gallery-heading" className="sr-only">
            Property photography
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory">
              <Image
                src="/images/mumbai-residential.jpg"
                alt="Cream-stone residential building with glass balconies and palm trees"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
            <Reveal delay={120} className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory">
              <Image
                src="/images/mumbai-rental.jpg"
                alt="Bright, furnished living room with a large window overlooking the city"
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </Reveal>
          </div>
          <div className="mt-16 flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl font-serif text-2xl leading-snug">
              Ready to explore a property or talk through your requirements?
            </p>
            <Link href="/contact" className={cn(siteButtonVariants({ tone: 'primary' }), 'px-8 py-3.5')}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
