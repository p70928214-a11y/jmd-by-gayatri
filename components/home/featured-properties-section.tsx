import Link from 'next/link'
  import { BadgeCheck } from 'lucide-react'
  import { ReelGrid } from '@/components/home/reel-grid'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { SectionHeading } from '@/components/shared/section-heading'
import { instagramReels } from '@/lib/instagram-reels'
import { cn } from '@/lib/utils'

export function FeaturedPropertiesSection() {
  const featuredReels = instagramReels.slice(0, 4)

  return (
    <section aria-labelledby="featured-heading" className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
  <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
  <SectionHeading
  id="featured-heading"
  eyebrow="Project Videos"
  title="Explore Our Property Collection"
  description="Watch walkthroughs of our latest under-construction and ready-to-move-in projects across Mumbai."
  />
  <span className="inline-flex shrink-0 items-center gap-2.5 self-start rounded-full border border-gold-strong/40 bg-gold-strong/10 px-5 py-2.5 font-serif text-xl leading-none text-charcoal sm:text-2xl lg:self-end">
  <BadgeCheck aria-hidden="true" className="size-5 shrink-0 text-gold-strong sm:size-6" />
  Zero Brokerage Fees
  </span>
  </div>

        <div className="mt-16">
          <ReelGrid reels={featuredReels} />
        </div>

        <div className="mt-14 flex justify-center">
          <Link href="/properties" className={cn(siteButtonVariants({ tone: 'outline' }), 'px-8 py-3.5')}>
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  )
}
