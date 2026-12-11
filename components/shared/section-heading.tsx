import { cn } from '@/lib/utils'

type SectionHeadingProps = {
  eyebrow?: string
  title: string
  id?: string
  description?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  singleLine?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  id,
  description,
  align = 'left',
  tone = 'light',
  singleLine = false,
}: SectionHeadingProps) {
  const isDark = tone === 'dark'

  return (
    <div
      className={cn(
        singleLine ? 'max-w-none' : 'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            'text-xs font-medium uppercase tracking-[0.3em]',
            isDark ? 'text-beige' : 'text-charcoal/70',
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        id={id}
        className={cn(
          'mt-4 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl',
          singleLine && 'md:whitespace-nowrap md:text-4xl lg:text-5xl',
          isDark ? 'text-ivory' : 'text-charcoal',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-6 text-base leading-relaxed sm:text-lg',
            isDark ? 'text-ivory/75' : 'text-charcoal/75',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
