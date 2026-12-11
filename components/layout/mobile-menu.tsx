'use client'

import { ArrowRight, Menu, Phone, X } from 'lucide-react'
import Link from 'next/link'
import { useEffect, useId, useState } from 'react'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { isActivePath } from '@/lib/navigation'
import { CALL_HREF, GENERAL_ENQUIRY_MESSAGE, NAV_LINKS, SITE, whatsappUrl } from '@/lib/site'
import { cn } from '@/lib/utils'

type MobileMenuProps = {
  tone: 'light' | 'dark'
  pathname: string
}

export function MobileMenu({ tone, pathname }: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false)
  const panelId = useId()

  useEffect(() => {
    if (!isOpen) return

    const previousOverflow = document.body.style.overflow
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((open) => !open)}
        className={cn(
          'inline-flex size-11 items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold',
          tone === 'light' ? 'text-white hover:bg-white/10' : 'text-charcoal hover:bg-ivory',
        )}
      >
        {isOpen ? <X aria-hidden="true" className="size-6" /> : <Menu aria-hidden="true" className="size-6" />}
      </button>

      {isOpen && (
        <div
          id={panelId}
          className="animate-popup-in fixed inset-0 z-50 flex flex-col bg-white text-charcoal"
        >
          <div className="flex h-20 items-center justify-between px-5">
            <p className="font-serif text-2xl">Menu</p>
            <button
              type="button"
              onClick={closeMenu}
              aria-label="Close menu"
              className="inline-flex size-11 items-center justify-center rounded-full hover:bg-ivory focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              <X aria-hidden="true" className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5">
            <ul className="divide-y divide-line border-t border-line">
              {NAV_LINKS.map((link) => {
                const isActive = isActivePath(pathname, link.href)
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeMenu}
                      aria-current={isActive ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between py-5 font-serif text-2xl transition-colors hover:text-gold',
                        isActive && 'text-gold',
                      )}
                    >
                      {link.label}
                      <ArrowRight aria-hidden="true" className="size-5" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="space-y-3 border-t border-line p-5 pb-8">
            <Link
              href="/contact"
              onClick={closeMenu}
              className={cn(siteButtonVariants({ tone: 'primary' }), 'w-full')}
            >
              Enquire Now
            </Link>
            <div className="grid grid-cols-2 gap-3">
              <a href={CALL_HREF} className={cn(siteButtonVariants({ tone: 'outline' }), 'px-4')}>
                <Phone aria-hidden="true" />
                Call Now
              </a>
              <a
                href={whatsappUrl(GENERAL_ENQUIRY_MESSAGE)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp ${SITE.name}`}
                className={cn(siteButtonVariants({ tone: 'outline' }), 'px-4')}
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
