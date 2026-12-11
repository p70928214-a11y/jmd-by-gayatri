import { cva } from 'class-variance-authority'

export const siteButtonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold active:translate-y-0 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0',
  {
    variants: {
      tone: {
        primary: 'bg-charcoal text-ivory hover:bg-charcoal/90',
        outline: 'border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory',
        light: 'bg-white text-charcoal hover:bg-ivory',
        'outline-light': 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-charcoal',
      },
    },
    defaultVariants: {
      tone: 'primary',
    },
  },
)

export const siteInputClass =
  'h-12 w-full rounded-md border border-line bg-white px-4 text-base text-charcoal placeholder:text-soft-grey focus-visible:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40 aria-invalid:border-destructive'
