import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'

const SERVICE_CARDS = [
  {
    title: 'Buy a Property',
    description: 'Explore property options that match your requirements and budget.',
    cta: 'Enquire About Buying',
    href: '/contact?type=buying',
    image: '/images/mumbai-residential.jpg',
    alt: 'Residential building with balconies and palm trees',
  },
  {
    title: 'Sell a Property',
    description: 'Connect with prospective property customers and enquire about selling opportunities.',
    cta: 'Enquire About Selling',
    href: '/contact?type=selling',
    image: '/images/mumbai-commercial.jpg',
    alt: 'Glass-fronted commercial office building',
  },
  {
    title: 'Rent a Property',
    description: 'Discover rental property options and get in touch with the agency.',
    cta: 'Enquire About Renting',
    href: '/contact?type=renting',
    image: '/images/mumbai-rental.jpg',
    alt: 'Furnished living room with a view of the city',
  },
]

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading id="services-heading" eyebrow="Our Services" title="How Can We Help You?" />

        <ul className="mt-16 grid gap-6 md:grid-cols-3">
          {SERVICE_CARDS.map((service, index) => (
            <li key={service.title} className="h-full">
              <Reveal delay={index * 120} className="h-full">
                <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                  <div className="relative aspect-[16/11] overflow-hidden bg-ivory">
                    <Image
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-8">
                    <h3 className="font-serif text-2xl">{service.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/75">{service.description}</p>
                    <Link
                      href={service.href}
                      className="mt-8 inline-flex w-fit items-center gap-2 border-b border-charcoal pb-1 text-sm font-medium transition-colors hover:border-gold hover:text-gold"
                    >
                      {service.cta}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
