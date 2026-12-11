import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { PageHero } from '@/components/shared/page-hero'
import { Reveal } from '@/components/shared/reveal'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Buying, selling, renting, and property management enquiries with Jai Mata Di Real Estate Agency in Mumbai.',
  alternates: { canonical: '/services' },
}

const SERVICES = [
  {
    id: 'buying',
    title: 'Buying Properties',
    description:
      'Tell us the type of property you want, your preferred area, and your budget. We will share suitable residential and commercial options, including under-construction and ready-to-move-in homes.',
    cta: { label: 'Enquire About Buying', href: '/contact?type=buying' },
    image: { src: '/images/mumbai-residential.jpg', alt: 'Cream-stone residential building with balconies' },
  },
  {
    id: 'selling',
    title: 'Selling Properties',
    description:
      'If you are planning to sell a residential or commercial property, share the details with us. We will discuss the next steps and the terms that apply.',
    cta: { label: 'Enquire About Selling', href: '/contact?type=selling' },
    image: { src: '/images/mumbai-commercial.jpg', alt: 'Glass-fronted commercial office building' },
  },
  {
    id: 'renting',
    title: 'Rental Properties',
    description:
      'Looking for a home or office to rent in Mumbai? Browse our rental listings or send us your requirements to find options that match your needs.',
    cta: { label: 'Find Rental Properties', href: '/properties?category=rental' },
    image: { src: '/images/mumbai-rental.jpg', alt: 'Furnished living room with a view of the city' },
  },
  {
    id: 'management',
    title: 'Property Management Enquiries',
    description:
      'Share your property management requirement with us. Our team will confirm which services are available and the terms that apply to your situation.',
    cta: { label: 'Enquire About Property Management', href: '/contact?type=general' },
    image: null,
  },
]

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Services"
        title="Property Services Designed Around Your Requirements."
        description="Whether you are buying, selling, renting, or looking after a property, share your requirement and our team will guide the next step."
      />

      <div className="bg-white">
        {SERVICES.map((service, index) => (
          <section
            key={service.id}
            aria-labelledby={`${service.id}-heading`}
            className="py-16 sm:py-20"
          >
            <div
              className={cn(
                'mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8',
                service.image === null && 'lg:grid-cols-1',
              )}
            >
              {service.image && (
                <Reveal
                  className={cn(
                    'relative aspect-[4/3] overflow-hidden rounded-2xl bg-ivory lg:col-span-6',
                    index % 2 === 1 && 'lg:order-2',
                  )}
                >
                  <Image
                    src={service.image.src}
                    alt={service.image.alt}
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                </Reveal>
              )}
              <Reveal delay={120} className={cn(service.image ? 'lg:col-span-5 lg:col-start-8' : 'max-w-3xl')}>
                <h2 id={`${service.id}-heading`} className="font-serif text-4xl leading-tight sm:text-5xl">
                  {service.title}
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-charcoal/75">{service.description}</p>
                <Link
                  href={service.cta.href}
                  className={cn(siteButtonVariants({ tone: 'primary' }), 'mt-10 px-8 py-3.5')}
                >
                  {service.cta.label}
                </Link>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </>
  )
}
