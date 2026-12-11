import type { Metadata } from 'next'
import Link from 'next/link'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Page not found',
}

export default function NotFound() {
  return (
    <section className="flex min-h-[70svh] flex-col items-center justify-center bg-white px-5 py-32 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal/70">Error 404</p>
      <h1 className="mt-5 font-serif text-5xl text-balance sm:text-6xl">This page could not be found.</h1>
      <p className="mt-6 max-w-md text-lg leading-relaxed text-charcoal/75">
        The page may have moved. Browse our properties or return to the homepage.
      </p>
      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/" className={cn(siteButtonVariants({ tone: 'primary' }), 'px-8 py-3.5')}>
          Back to Home
        </Link>
        <Link href="/properties" className={cn(siteButtonVariants({ tone: 'outline' }), 'px-8 py-3.5')}>
          Browse Properties
        </Link>
      </div>
    </section>
  )
}
