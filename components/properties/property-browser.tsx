'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { PropertyCard } from '@/components/properties/property-card'
import { Reveal } from '@/components/shared/reveal'
import {
  filterAndSortProperties,
  isPropertyArea,
  isPropertyBudget,
  isPropertyCategory,
  isPropertySort,
  PROPERTY_AREAS,
  PROPERTY_BUDGETS,
  PROPERTY_CATEGORIES,
  PROPERTY_SORT_OPTIONS,
  PROPERTIES,
  type PropertyArea,
  type PropertyBudget,
  type PropertyCategory,
  type PropertySort,
} from '@/lib/properties'
import { cn } from '@/lib/utils'

const pillClass =
  'rounded-full border border-line px-4 py-2 text-sm text-charcoal transition-colors hover:border-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold aria-pressed:border-charcoal aria-pressed:bg-charcoal aria-pressed:text-ivory'

const filterLabelClass = 'text-xs font-medium uppercase tracking-[0.25em] text-charcoal/70'

const selectClass =
  'h-11 rounded-md border border-line bg-white px-4 text-sm text-charcoal focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40'

export function PropertyBrowser() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const categoryParam = searchParams.get('category')
  const areaParam = searchParams.get('area')
  const budgetParam = searchParams.get('budget')
  const sortParam = searchParams.get('sort')

  const category: PropertyCategory | null = isPropertyCategory(categoryParam) ? categoryParam : null
  const area: PropertyArea | null = isPropertyArea(areaParam) ? areaParam : null
  const budget: PropertyBudget | null = isPropertyBudget(budgetParam) ? budgetParam : null
  const sort: PropertySort = isPropertySort(sortParam) ? sortParam : 'recent'

  const properties = filterAndSortProperties({ category, area, budget, sort })
  const hasActiveFilters = category !== null || area !== null || budget !== null

  function updateQuery(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString())
    for (const [key, value] of Object.entries(updates)) {
      if (value === null) params.delete(key)
      else params.set(key, value)
    }
    const query = params.toString()
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false })
  }

  function resetFilters() {
    router.replace(pathname, { scroll: false })
  }

  const categoryLabel = PROPERTY_CATEGORIES.find((option) => option.value === category)?.label

  return (
    <div className="space-y-10">
      <div className="space-y-6 border-b border-line pb-8">
        <div role="group" aria-labelledby="category-filter-label" className="space-y-3">
          <p id="category-filter-label" className={filterLabelClass}>
            Property type
          </p>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={category === null}
              onClick={() => updateQuery({ category: null })}
              className={pillClass}
            >
              All Properties
            </button>
            {PROPERTY_CATEGORIES.map((option) => (
              <button
                key={option.value}
                type="button"
                aria-pressed={category === option.value}
                onClick={() => updateQuery({ category: option.value })}
                className={pillClass}
              >
                {option.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end gap-4">
          <div className="flex flex-col gap-2">
            <label htmlFor="property-area" className={filterLabelClass}>
              Location
            </label>
            <select
              id="property-area"
              value={area ?? ''}
              onChange={(event) => updateQuery({ area: event.target.value || null })}
              className={selectClass}
            >
              <option value="">All Locations</option>
              {PROPERTY_AREAS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="property-budget" className={filterLabelClass}>
              Budget
            </label>
            <select
              id="property-budget"
              value={budget ?? ''}
              onChange={(event) => updateQuery({ budget: event.target.value || null })}
              className={selectClass}
            >
              <option value="">Any Budget</option>
              {PROPERTY_BUDGETS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="property-sort" className={filterLabelClass}>
              Sort by
            </label>
            <select
              id="property-sort"
              value={sort}
              onChange={(event) =>
                updateQuery({ sort: event.target.value === 'recent' ? null : event.target.value })
              }
              className={selectClass}
            >
              {PROPERTY_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="h-11 rounded-full px-4 text-sm font-medium text-charcoal underline underline-offset-4 transition-colors hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <p aria-live="polite" className="text-sm text-charcoal/70">
        Showing {properties.length} of {PROPERTIES.length} listings
        {categoryLabel ? ` in ${categoryLabel}` : ''}
        {area ? ` in ${area}` : ''}
      </p>

      {properties.length > 0 ? (
        <ul className={cn('grid gap-6 sm:grid-cols-2 xl:grid-cols-3')}>
          {properties.map((property, index) => (
            <li key={property.id} className="h-full">
              <Reveal delay={Math.min(index, 5) * 80} className="h-full">
                <PropertyCard property={property} />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center sm:p-16">
          <h2 className="font-serif text-3xl">No listings match these filters</h2>
          <p className="mx-auto mt-4 max-w-md text-charcoal/75">
            Try another property type, location or budget, or clear the filters to browse every listing.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-8 rounded-full bg-charcoal px-6 py-3 text-sm font-medium text-ivory transition-colors hover:bg-charcoal/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  )
}
