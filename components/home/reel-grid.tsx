import type { InstagramReel } from '@/lib/instagram-reels'

type ReelGridProps = {
  reels: InstagramReel[]
}

export function ReelGrid({ reels }: ReelGridProps) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {reels.map((reel) => (
        <li key={reel.id}>
          <iframe
            src={`https://www.instagram.com/reel/${reel.id}/embed/`}
            title={`Instagram reel: ${reel.area}`}
            loading="lazy"
            scrolling="no"
            allow="encrypted-media; picture-in-picture"
            className="aspect-[9/16] w-full overflow-hidden rounded-2xl border border-line bg-white"
          />
          <p className="mt-3 text-sm text-charcoal/75">{reel.area}</p>
        </li>
      ))}
    </ul>
  )
}
