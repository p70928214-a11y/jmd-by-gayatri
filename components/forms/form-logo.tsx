import Image from 'next/image'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

export function FormLogo({ className }: { className?: string }) {
  return (
    <Image
      src="/images/jmd-logo.png"
      alt={SITE.name}
      width={396}
      height={396}
      className={cn('size-20', className)}
    />
  )
}
