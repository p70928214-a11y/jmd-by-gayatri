'use client'

import { ArrowRight, MapPin, RotateCcw, Search } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { siteButtonVariants } from '@/components/shared/button-styles'
import {
  PROPERTIES,
  PROPERTY_AREAS,
  PROPERTY_CATEGORIES,
  formatPropertyPrice,
  getCategoryLabel,
  getStatusLabel,
} from '@/lib/properties'
import { cn } from '@/lib/utils'

const SEARCH_STATUSES = [
  { value: 'under-construction', label: 'Under Construction' },
  { value: 'ready-to-move', label: 'Ready To Move' },
  { value: 'resale', label: 'Resale' },
  { value: 'new-projects', label: 'New Projects' },
] as const

const AVAILABLE_AREAS = PROPERTY_AREAS.filter((area) =>
  PROPERTIES.some((property) => property.location.includes(area.value)),
)

const labelClass = 'text-xs font-medium uppercase tracking-[0.25em] text-charcoal/70'

const selectClass =
  'h-12 w-full rounded-md border border-line bg-white px-4 text-sm text-charcoal focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40'

const PREVIEW_LIMIT = 6

export function PropertySearchSection() {
  const [status, setStatus] = useState('')
  const [area, setArea] = useState('')
  const [category, setCategory] = useState('')

  const hasFilters = Boolean(status || area || category)
  const matches = PROPERTIES.filter(
    (property) =>
      (!status || property.status === status) &&
      (!area || property.location.includes(area)) &&
      (!category || property.category === category),
  )

  const exploreParams = new URLSearchParams()
  if (category) exploreParams.set('category', category)
  if (area) exploreParams.set('area', area)
  const exploreHref = exploreParams.size ? `/properties?${exploreParams}` : '/properties'

  function reset() {
    setStatus('')
    setArea('')
    setCategory('')
  }

  return (
    <section aria-labelledby="property-search-heading" className="border-b border-line bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8">
        <div className="rounded-2xl border border-beige bg-ivory p-6 shadow-[0_24px_48px_-36px_rgba(23,23,23,0.35)] sm:p-8">
          <h2 id="property-search-heading" className="font-serif text-2xl text-charcoal sm:text-3xl">
            Find Your Property
          </h2>
          <form
            role="search"
            onSubmit={(event) => event.preventDefault()}
            className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-[1fr_1fr_1fr_auto_auto] lg:items-end"
          >
            <FilterSelect id="search-status" label="Status" value={status} onChange={setStatus} placeholder="All Statuses" options={SEARCH_STATUSES} />
            <FilterSelect id="search-area" label="Location" value={area} onChange={setArea} placeholder="All Locations" options={AVAILABLE_AREAS} />
            <FilterSelect id="search-category" label="Property Type" value={category} onChange={setCategory} placeholder="All Types" options={PROPERTY_CATEGORIES} />
            <button
              type="button"
              onClick={reset}
              disabled={!hasFilters}
              className={cn(siteButtonVariants({ tone: 'outline' }), 'h-12 py-0')}
            >
              <RotateCcw aria-hidden="true" />
              Clear
            </button>
            <Link href={exploreHref} className={cn(siteButtonVariants({ tone: 'primary' }), 'h-12 py-0 sm:col-span-2 lg:col-span-1')}>
              <Search aria-hidden="true" />
              Explore Properties
            </Link>
          </form>
        </div>

        {hasFilters && (
          <div aria-live="polite" className="mt-8">
            <p className="text-sm text-charcoal/75">
              {matches.length === 0
                ? 'No properties match these filters right now.'
                : `${matches.length} matching ${matches.length === 1 ? 'property' : 'properties'}`}
            </p>
            {matches.length === 0 ? (
              <p className="mt-2 text-sm text-soft-grey">
                Try a different combination, or{' '}
                <Link href="/contact" className="font-medium text-charcoal underline underline-offset-4">
                  contact us
                </Link>{' '}
                to share your requirement.
              </p>
            ) : (
              <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matches.slice(0, PREVIEW_LIMIT).map((property) => (
                  <li key={property.id}>
                    <Link
                      href={`/properties/${property.slug}`}
                      className="group flex h-full flex-col gap-3 rounded-xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      <div className="flex flex-wrap gap-2 text-xs font-medium">
                        <span className="rounded-full bg-ivory px-3 py-1 text-charcoal">{getCategoryLabel(property.category)}</span>
                        <span className="rounded-full bg-charcoal px-3 py-1 text-ivory">{getStatusLabel(property.status)}</span>
                      </div>
                      <h3 className="font-serif text-lg leading-snug text-charcoal text-pretty">{property.title}</h3>
                      <p className="flex items-center gap-1.5 text-sm text-soft-grey">
                        <MapPin aria-hidden="true" className="size-4 shrink-0" />
                        {property.location}
                      </p>
                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 text-sm">
                        <span className="font-medium text-charcoal">{formatPropertyPrice(property)}</span>
                        <ArrowRight aria-hidden="true" className="size-4 text-gold transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            {matches.length > PREVIEW_LIMIT && (
              <Link href={exploreHref} className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-charcoal underline underline-offset-4">
                View all {matches.length} properties
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

type FilterSelectProps = {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  placeholder: string
  options: readonly { value: string; label: string }[]
}

function FilterSelect({ id, label, value, onChange, placeholder, options }: FilterSelectProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={selectClass}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}
