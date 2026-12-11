import Image from 'next/image'
import { Reveal } from '@/components/shared/reveal'
import { SectionHeading } from '@/components/shared/section-heading'
import { SELLING_POINTS, SELLING_POINTS_NOTE } from '@/lib/selling-points'

export function SellingPointsSection() {
  return (
    <section aria-labelledby="selling-points-heading" className="bg-white py-16 text-charcoal sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          id="selling-points-heading"
          eyebrow="Why Buy With Us"
          title="Our Unique Selling Points"
          align="center"
        />

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SELLING_POINTS.map((point, index) => (
            <li key={point.title}>
              <Reveal delay={(index % 3) * 100}>
                <article className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-charcoal">
                  <Image
                    src={point.image}
                    alt={point.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent transition-opacity duration-500 group-hover:opacity-80"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex min-h-16 items-center gap-3 bg-charcoal/90 px-5 py-4 backdrop-blur-sm">
                    <span aria-hidden="true" className="h-6 w-0.5 shrink-0 bg-gold transition-all duration-500 group-hover:h-8" />
                    <h3 className="text-base font-medium leading-snug text-ivory text-pretty sm:text-lg">
                      {point.title}
                    </h3>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-center text-sm leading-relaxed text-soft-grey">{SELLING_POINTS_NOTE}</p>
      </div>
    </section>
  )
}
