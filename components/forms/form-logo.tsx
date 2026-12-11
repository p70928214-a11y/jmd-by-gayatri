import Image from 'next/image'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

export function FormLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/jmd-logo-trimmed.png"
      alt={SITE.name}
      width={981}
      height={614}
      className={cn('h-14 w-auto', className)}
    />
  )
}
