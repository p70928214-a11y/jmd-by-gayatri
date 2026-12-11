import type { Metadata } from 'next'
import { Suspense } from 'react'
import { PropertyBrowser } from '@/components/properties/property-browser'
import { PropertyBrowserSkeleton } from '@/components/properties/property-browser-skeleton'
import { PageHero } from '@/components/shared/page-hero'

export const metadata: Metadata = {
  title: 'Properties in Mumbai',
  description:
    'Browse residential, commercial, rental, luxury, and plot listings across Mumbai, including under-construction and ready-to-move-in options.',
  alternates: { canonical: '/properties' },
}

export default function PropertiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Property Collection"
        title="Explore Properties Across Mumbai"
        description="Browse property opportunities by type and status, then enquire about the listings that suit your requirements."
      />
      <section aria-label="Property listings" className="mx-auto max-w-7xl px-5 pb-24 lg:px-8">
        <Suspense fallback={<PropertyBrowserSkeleton />}>
          <PropertyBrowser />
        </Suspense>
      </section>
    </>
  )
}
