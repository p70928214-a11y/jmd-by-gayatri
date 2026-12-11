export function PropertyBrowserSkeleton() {
  return (
    <div aria-busy="true" className="space-y-10">
      <span className="sr-only">Loading properties</span>
      <div className="flex flex-wrap gap-2 border-b border-line pb-8">
        {Array.from({ length: 6 }, (_, index) => (
          <div key={index} className="h-10 w-28 animate-pulse rounded-full bg-ivory" />
        ))}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 3 }, (_, index) => (
          <div key={index} className="overflow-hidden rounded-2xl border border-line bg-white">
            <div className="aspect-[4/3] animate-pulse bg-ivory" />
            <div className="space-y-4 p-6">
              <div className="h-4 w-1/3 animate-pulse rounded bg-ivory" />
              <div className="h-7 w-2/3 animate-pulse rounded bg-ivory" />
              <div className="h-4 w-1/2 animate-pulse rounded bg-ivory" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
