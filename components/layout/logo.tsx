import Image from 'next/image'
import Link from 'next/link'
import { SITE } from '@/lib/site'
import { cn } from '@/lib/utils'

type LogoProps = {
  tone?: 'light' | 'dark'
  className?: string
}

export function Logo({ tone = 'dark', className }: LogoProps) {
  const isLight = tone === 'light'

  return (
    <Link
      href="/"
      className={cn(
        'group inline-flex rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold',
        className,
      )}
    >
      <span
        className={cn(
          'inline-flex rounded-md transition-colors',
          isLight && 'bg-white p-1.5',
        )}
      >
        <Image
          src="/images/jmd-logo-trimmed.png"
          alt={`${SITE.name} home`}
          width={981}
          height={614}
          priority
          className="h-12 w-auto"
        />
      </span>
    </Link>
  )
}
