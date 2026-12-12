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
          isLight && 'rounded-full bg-white p-0.5',
        )}
      >
        <Image
          src="/images/jmd-logo.png"
          alt={`${SITE.name} home`}
          width={396}
          height={396}
          priority
          className="size-14"
        />
      </span>
    </Link>
  )
}
