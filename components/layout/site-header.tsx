'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Logo } from '@/components/layout/logo'
import { MobileMenu } from '@/components/layout/mobile-menu'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { isActivePath } from '@/lib/navigation'
import { NAV_LINKS } from '@/lib/site'
import { cn } from '@/lib/utils'

const SCROLL_THRESHOLD_PX = 24

export function SiteHeader() {
  const pathname = usePathname()
  const [isScrolled, setIsScrolled] = useState(false)
  const isOverHero = pathname === '/' && !isScrolled
  const tone = isOverHero ? 'light' : 'dark'

  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD_PX)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500',
        isOverHero
          ? 'bg-transparent text-white'
          : 'border-b border-line bg-white/95 text-charcoal shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/85',
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 lg:px-8">
        <Logo tone={tone} />

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = isActivePath(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'relative py-2 text-sm tracking-wide transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform hover:after:scale-x-100',
                      isActive && 'after:scale-x-100',
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/contact"
            className={cn(
              siteButtonVariants({ tone: isOverHero ? 'light' : 'primary' }),
              'px-4 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm',
              !isOverHero &&
                'border-golden bg-golden text-charcoal hover:border-golden-strong hover:bg-golden-strong hover:text-charcoal',
            )}
          >
            Enquire Now
          </Link>
          <MobileMenu tone={tone} pathname={pathname} />
        </div>
      </div>
    </header>
  )
}
