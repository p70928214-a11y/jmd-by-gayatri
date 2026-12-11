import { BedDouble, MapPin } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { ReelEmbed } from '@/components/shared/reel-embed'
import {
  formatPropertyPrice,
  getCategoryLabel,
  getStatusLabel,
  type Property,
} from '@/lib/properties'
import { cn } from '@/lib/utils'

type PropertyCardProps = {
  property: Property
  className?: string
}

export function PropertyCard({ property, className }: PropertyCardProps) {
  const cover = property.images[0]
  const detailHref = `/properties/${property.slug}`

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_48px_-28px_rgba(23,23,23,0.4)]',
        className,
      )}
    >
      {property.reelId ? (
        <div className="bg-ivory p-4">
          <ReelEmbed
            reelId={property.reelId}
            title={`Instagram reel: ${property.title}`}
            className="aspect-[4/5]"
          />
        </div>
      ) : (
        <Link
          href={detailHref}
          tabIndex={-1}
          aria-hidden="true"
          className="relative block aspect-[4/3] overflow-hidden bg-ivory"
        >
          {cover && (
            <Image
              src={cover.src}
              alt=""
              fill
              sizes="(min-width: 1280px) 30vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2">
            <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-medium text-charcoal">
              {getCategoryLabel(property.category)}
            </span>
          </div>
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal/70">
          {getCategoryLabel(property.category)} &middot; {getStatusLabel(property.status)}
        </p>
        <h3 className="mt-3 font-serif text-2xl leading-tight">{property.title}</h3>
        <p className="mt-3 flex items-start gap-2 text-sm text-charcoal/75">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{property.location}</span>
        </p>
        {property.specifications?.bhk && (
          <p className="mt-3 flex items-center gap-2 text-sm text-charcoal/75">
            <BedDouble aria-hidden="true" className="size-4 shrink-0" />
            <span>{property.specifications.bhk}</span>
          </p>
        )}

        <div className="mt-auto pt-6">
          <p className="font-serif text-2xl">
            {formatPropertyPrice(property)}
            {property.price !== null && (
              <span className="ml-2 align-middle font-sans text-xs uppercase tracking-[0.2em] text-charcoal/60">
                (Tentative)
              </span>
            )}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href={detailHref} className={cn(siteButtonVariants({ tone: 'outline' }), 'px-5 py-2.5 text-sm')}>
              View Details
            </Link>
            <Link
              href={`${detailHref}#enquiry`}
              className={cn(siteButtonVariants({ tone: 'primary' }), 'px-5 py-2.5 text-sm')}
            >
              Enquire Now
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
