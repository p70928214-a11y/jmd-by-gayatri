import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/shared/reveal'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { cn } from '@/lib/utils'

export function AboutPreviewSection() {
  return (
    <section id="about-preview" aria-labelledby="about-preview-heading" className="scroll-mt-16 bg-white pt-12 pb-16 sm:pt-16 sm:pb-20">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ivory lg:col-span-6">
          <Image
            src="/images/mumbai-rental.jpg"
            alt="Bright, furnished living room with a large window overlooking the city"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6 lg:pl-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal/70">About Jai Mata Di</p>
          <h2
            id="about-preview-heading"
            className="mt-4 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl"
          >
            A Legacy of Trust. A Future of Possibilities.
          </h2>
          <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-charcoal/75">
            26 Years of Experience | Second-Generation Real Estate Business
          </p>
          <p className="mt-3 text-base leading-relaxed text-charcoal/75 sm:text-lg">
            Built on 26 years of experience and carried forward by the second generation, Jai Mata Di Real Estate
            Agency brings together traditional values, market understanding and a modern approach to real estate.
          </p>
          <p className="mt-3 text-base leading-relaxed text-charcoal/75 sm:text-lg">
            With a focus on under-construction and ready-to-move-in properties across Mumbai, we help customers explore
            residential and commercial opportunities with transparency and confidence.
          </p>
          <p className="mt-3 text-base leading-relaxed text-charcoal/75 sm:text-lg">
            Our approach is simple: understand your requirements, guide you through your property journey and make
            discovering the right property a smoother experience.
          </p>
          <p className="mt-4 font-serif text-xl leading-snug text-charcoal">
            Your property journey, backed by experience and built on trust.
          </p>
          <Link href="/about" className={cn(siteButtonVariants({ tone: 'outline' }), 'mt-6 px-8 py-3.5')}>
            Know More About Us
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
