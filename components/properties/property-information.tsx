import { MapPin } from 'lucide-react'
import {
  formatPropertyPrice,
  getCategoryLabel,
  getStatusLabel,
  type Property,
} from '@/lib/properties'

type PropertyInformationProps = {
  property: Property
}

type DetailItem = { label: string; value: string }

export function PropertyInformation({ property }: PropertyInformationProps) {
  const details: DetailItem[] = [
    { label: 'Category', value: getCategoryLabel(property.category) },
    { label: 'Status', value: getStatusLabel(property.status) },
    ...(property.specifications?.bhk ? [{ label: 'Configuration', value: property.specifications.bhk }] : []),
    ...(property.specifications?.carpetArea
      ? [{ label: 'Carpet area', value: property.specifications.carpetArea }]
      : []),
    ...(property.specifications?.builtUpArea
      ? [{ label: 'Built-up area', value: property.specifications.builtUpArea }]
      : []),
    ...(property.specifications?.floor ? [{ label: 'Floor', value: property.specifications.floor }] : []),
    ...(property.possessionDate ? [{ label: 'Possession', value: property.possessionDate }] : []),
  ]

  return (
    <div className="space-y-10">
      <header>
        <div className="flex flex-wrap gap-2">
          <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-charcoal">
            {getCategoryLabel(property.category)}
          </span>
          <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-charcoal">
            {getStatusLabel(property.status)}
          </span>
        </div>
        <h1 className="mt-6 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl">{property.title}</h1>
        <p className="mt-4 flex items-start gap-2 text-charcoal/75">
          <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          <span>{property.location}</span>
        </p>
        <p className="mt-6 font-serif text-3xl">
          {formatPropertyPrice(property)}
          {property.price !== null && (
            <span className="ml-2 align-middle font-sans text-sm uppercase tracking-[0.2em] text-charcoal/60">
              (Tentative)
            </span>
          )}
        </p>
      </header>

      <section aria-labelledby="property-description-heading" className="space-y-4">
        <h2 id="property-description-heading" className="font-serif text-2xl">
          About this property
        </h2>
        <p className="leading-relaxed text-charcoal/80">{property.description}</p>
      </section>

      <section aria-labelledby="property-details-heading" className="space-y-4">
        <h2 id="property-details-heading" className="font-serif text-2xl">
          Property details
        </h2>
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {details.map((item) => (
            <div key={item.label} className="bg-white p-5">
              <dt className="text-xs uppercase tracking-[0.2em] text-charcoal/70">{item.label}</dt>
              <dd className="mt-2 text-base text-charcoal">{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {property.amenities && property.amenities.length > 0 && (
        <section aria-labelledby="property-amenities-heading" className="space-y-4">
          <h2 id="property-amenities-heading" className="font-serif text-2xl">
            Amenities
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {property.amenities.map((amenity) => (
              <li key={amenity} className="border-b border-line pb-3 text-charcoal/80">
                {amenity}
              </li>
            ))}
          </ul>
        </section>
      )}

      {property.highlights && property.highlights.length > 0 && (
        <section aria-labelledby="property-highlights-heading" className="space-y-4">
          <h2 id="property-highlights-heading" className="font-serif text-2xl">
            Project highlights
          </h2>
          <ul className="list-disc space-y-2 pl-5 font-semibold text-gold-strong marker:text-gold">
            {property.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </section>
      )}

      {property.connectivity && property.connectivity.length > 0 && (
        <section aria-labelledby="property-connectivity-heading" className="space-y-4">
          <h2 id="property-connectivity-heading" className="font-serif text-2xl">
            Connectivity
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2">
            {property.connectivity.map((place) => (
              <li key={place} className="border-b border-line pb-3 font-semibold text-gold-strong">
                {place}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
