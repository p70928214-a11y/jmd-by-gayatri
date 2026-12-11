import { siteButtonVariants } from '@/components/shared/button-styles'
import { MAP_DIRECTIONS_URL, MAP_EMBED_URL, SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

type ContactMapProps = {
  className?: string
}

export function ContactMap({ className }: ContactMapProps) {
  return (
    <figure className={cn('overflow-hidden rounded-2xl border border-line bg-white', className)}>
      <iframe
        title={`Map showing ${SITE.name} at The Hub Mall, Service Road, Goregaon East, Mumbai`}
        src={MAP_EMBED_URL}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block aspect-[4/3] w-full border-0 sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-96"
      />
      <figcaption className="flex flex-col gap-4 border-t border-line p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm leading-relaxed text-charcoal/75">
          <span className="font-medium text-charcoal">{SITE.name}</span>
          <span className="block">{SITE.address}</span>
        </p>
        <a
          href={MAP_DIRECTIONS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(siteButtonVariants({ tone: 'outline' }), 'shrink-0 px-5 py-2.5 text-sm')}
        >
          Get Directions
        </a>
      </figcaption>
    </figure>
  )
}
