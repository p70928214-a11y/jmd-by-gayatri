import { cn } from '@/lib/utils'

type ReelEmbedProps = {
  reelId: string
  title: string
  className?: string
}

export function ReelEmbed({ reelId, title, className }: ReelEmbedProps) {
  return (
    <iframe
      src={`https://www.instagram.com/reel/${reelId}/embed/`}
      title={title}
      loading="lazy"
      scrolling="no"
      allow="encrypted-media; picture-in-picture"
      className={cn('w-full overflow-hidden rounded-2xl border border-line bg-white', className)}
    />
  )
}
