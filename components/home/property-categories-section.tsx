import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'

const CATEGORY_CARDS = [
  {
    title: 'Residential Properties',
    description: 'Homes across Mumbai, from under-construction towers to ready-to-move-in apartments.',
    href: '/properties?category=residential',
    image: '/images/mumbai-residential.jpg',
    alt: 'Cream-stone residential building with glass balconies and palm trees',
  },
  {
    title: 'Commercial Properties',
    description: 'Office and commercial spaces for businesses across the city.',
    href: '/properties?category=commercial',
    image: '/images/mumbai-commercial.jpg',
    alt: 'Glass-fronted commercial office building with a landscaped entrance',
  },
  {
    title: 'Rental Properties',
    description: 'Rental homes for individuals and families searching for a place to live.',
    href: '/properties?category=rental',
    image: '/images/mumbai-rental.jpg',
    alt: 'Furnished living room with a view of the city',
  },
  {
    title: 'Luxury Properties',
    description: 'Premium residences for buyers seeking refined finishes and well-chosen locations.',
    href: '/properties?category=luxury',
    image: '/images/mumbai-hero.jpg',
    alt: 'High-rise residential tower with balconies and palm trees',
  },
  {
    title: 'Plots & Land',
    description: 'Plots and land opportunities for buyers and property investors.',
    href: '/properties?category=plots-land',
    image: '/images/mumbai-land.jpg',
    alt: 'Open grassy plot enclosed by a stone boundary wall',
  },
]

export function PropertyCategoriesSection() {
  return (
    <section aria-labelledby="categories-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          singleLine
          id="categories-heading"
          eyebrow="Property Categories"
          title="Find the Right Property for Your Needs."
        />

        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {CATEGORY_CARDS.map((card, index) => (
            <li key={card.href} className="h-full">
              <Reveal delay={index * 90} className="h-full">
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(23,23,23,0.4)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden bg-ivory">
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      sizes="(min-width: 1024px) 19vw, (min-width: 640px) 45vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl leading-tight">{card.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-charcoal/75">{card.description}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
                      Explore
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
