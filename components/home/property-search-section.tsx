import { Search } from 'lucide-react'
import { siteButtonVariants } from '@/components/shared/button-styles'
import {
  PROPERTY_AREAS,
  PROPERTY_BUDGETS,
  PROPERTY_CATEGORIES,
  PROPERTY_SORT_OPTIONS,
} from '@/lib/properties'
import { cn } from '@/lib/utils'

const labelClass = 'text-xs font-medium uppercase tracking-[0.25em] text-charcoal/70'

const selectClass =
  'h-11 w-full rounded-md border border-line bg-white px-4 text-sm text-charcoal focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40'

export function PropertySearchSection() {
  return (
    <section aria-labelledby="property-search-heading" className="border-b border-line bg-ivory">
      <div className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <h2 id="property-search-heading" className="font-serif text-2xl text-charcoal sm:text-3xl">
          Find Your Property
        </h2>
        <form action="/properties" method="get" className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:items-end">
          <div className="flex flex-col gap-2">
            <label htmlFor="home-category" className={labelClass}>
              Property type
            </label>
            <select id="home-category" name="category" defaultValue="" className={selectClass}>
              <option value="">All Properties</option>
              {PROPERTY_CATEGORIES.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="home-area" className={labelClass}>
              Location
            </label>
            <select id="home-area" name="area" defaultValue="" className={selectClass}>
              <option value="">All Locations</option>
              {PROPERTY_AREAS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="home-budget" className={labelClass}>
              Budget
            </label>
            <select id="home-budget" name="budget" defaultValue="" className={selectClass}>
              <option value="">Any Budget</option>
              {PROPERTY_BUDGETS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="home-sort" className={labelClass}>
              Sort by
            </label>
            <select id="home-sort" name="sort" defaultValue="recent" className={selectClass}>
              {PROPERTY_SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className={cn(siteButtonVariants({ tone: 'primary' }), 'h-11 w-full gap-2 py-0')}
          >
            <Search aria-hidden="true" className="size-4" />
            Search Properties
          </button>
        </form>
      </div>
    </section>
  )
}
