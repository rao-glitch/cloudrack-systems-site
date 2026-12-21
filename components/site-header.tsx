'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { navItems, primaryCta } from '@/lib/constants'
import { BrandLockup } from '@/components/brand'
import { CtaButton } from '@/components/cta-button'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div
        className={cn(
          'enterprise-transition mx-auto flex max-w-7xl items-center justify-between gap-2 rounded-[16px] border px-4 py-3 sm:gap-6 sm:px-6',
          scrolled
            ? 'border-[rgba(31,41,55,0.12)] bg-white/88 shadow-[0_18px_60px_rgba(6,16,29,0.08)] backdrop-blur-[18px]'
            : 'border-transparent bg-white/55 backdrop-blur-[12px]',
        )}
      >
        <BrandLockup />

        <nav
          className="hidden items-center gap-1 xl:flex"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="enterprise-transition relative rounded-md px-3 py-2 text-sm font-semibold text-foreground-soft after:absolute after:inset-x-3 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-copper after:transition-transform after:duration-200 hover:text-ink hover:after:scale-x-100"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <CtaButton href={primaryCta.href} variant="primary">
            {primaryCta.label}
          </CtaButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen(true)}
          className="enterprise-transition inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[rgba(31,41,55,0.16)] text-ink hover:bg-white xl:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-5" strokeWidth={1.6} />
        </button>
      </div>

      {open ? (
        <MobileDrawer onClose={() => setOpen(false)} />
      ) : null}
    </header>
  )
}

function MobileDrawer({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-ink/55 backdrop-blur-sm"
      />
      <div className="absolute inset-x-0 top-0 m-3 rounded-[18px] border border-[rgba(31,41,55,0.12)] bg-white p-5 shadow-enterprise">
        <div className="flex items-center justify-between">
          <BrandLockup />
          <button
            type="button"
            onClick={onClose}
            className="enterprise-transition inline-flex size-10 shrink-0 items-center justify-center rounded-[10px] border border-[rgba(31,41,55,0.16)] text-ink hover:bg-background"
            aria-label="Close menu"
          >
            <X className="size-5" strokeWidth={1.6} />
          </button>
        </div>

        <nav className="mt-6 flex flex-col" aria-label="Mobile">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="enterprise-transition border-b border-[rgba(31,41,55,0.08)] py-3.5 text-base font-semibold text-foreground-soft hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-6 flex flex-col gap-3">
          <CtaButton href={primaryCta.href} variant="primary" className="w-full">
            {primaryCta.label}
          </CtaButton>
          <CtaButton href="#contact" variant="secondary" className="w-full">
            Submit Requirements
          </CtaButton>
        </div>
      </div>
    </div>
  )
}
