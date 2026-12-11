import { ChevronDown } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { cn } from '@/lib/utils'

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-charcoal text-ivory"
    >
      <Image
        src="/images/mumbai-hero.jpg"
        alt="High-rise residential tower with balconies and palm trees, with the Mumbai skyline in the distance"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-charcoal/50" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-charcoal/85 to-transparent" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-40 pb-24 lg:px-8 lg:pb-28">
        <p className="animate-fade-up font-serif text-base italic tracking-wide text-beige sm:text-lg">
          Under-Construction &amp; Ready-To-Move-In Homes | Mumbai
        </p>
        <h1
          id="hero-heading"
          className="animate-fade-up mt-6 max-w-4xl font-serif text-5xl leading-[1.02] text-balance [animation-delay:150ms] sm:text-6xl lg:text-7xl"
        >
<span className="block">Your Next Address</span>
            <span className="block text-beige">Starts Here.</span>
        </h1>
        <p className="animate-fade-up mt-8 max-w-xl text-base leading-relaxed text-ivory/85 [animation-delay:300ms] sm:text-lg">
Discover exceptional homes and investment opportunities across Mumbai. Explore properties that match your
            lifestyle, aspirations, and future plans.
        </p>
        <div className="animate-fade-up mt-10 flex flex-col gap-3 [animation-delay:450ms] sm:flex-row">
          <Link href="/properties" className={cn(siteButtonVariants({ tone: 'light' }), 'px-8 py-3.5')}>
            Explore Properties
          </Link>
          <Link href="/contact" className={cn(siteButtonVariants({ tone: 'outline-light' }), 'px-8 py-3.5')}>
            Get in Touch
          </Link>
        </div>
      </div>

      <a
        href="#about-preview"
        aria-label="Scroll to the next section"
        className="absolute right-5 bottom-8 z-10 hidden rounded-full p-2 text-ivory/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:right-8 sm:block"
      >
        <ChevronDown aria-hidden="true" className="size-6 animate-scroll-cue" />
      </a>
    </section>
  )
}
