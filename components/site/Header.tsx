'use client'

import { useEffect, useState } from 'react'
import { BOOKING_ANCHOR, NAV_ITEMS, siteConfig } from '@/lib/site-config'
import { Logo } from './Logo'
import { CloseIcon, MenuIcon, PhoneIcon } from '@/components/ui/icons'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-500 ${
        scrolled || open
          ? 'border-b border-line bg-ivory/90 shadow-soft backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-(--header-h) items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 text-[0.92rem] text-ink after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-brown after:transition-transform after:duration-300 hover:text-brown hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.phoneHref}
            className="hidden items-center gap-2 px-3 text-sm font-medium text-brown-deep xl:inline-flex"
          >
            <PhoneIcon size={16} />
            {siteConfig.phoneDisplay}
          </a>
          <a href={`#${BOOKING_ANCHOR}`} className="btn btn-primary hidden min-h-11 px-5 sm:inline-flex">
            Đặt lịch tư vấn
          </a>
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-line text-brown-deep lg:hidden"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="mobile-menu"
        className={`overflow-hidden transition-[max-height,opacity] duration-500 lg:hidden ${
          open ? 'max-h-[80svh] opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav aria-label="Điều hướng di động" className="container-page pt-2 pb-8">
          <ul className="divide-y divide-line border-y border-line">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-13 items-center justify-between font-serif text-2xl text-ink"
                >
                  {item.label}
                  <span className="text-brown" aria-hidden>
                    ›
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <a href={`#${BOOKING_ANCHOR}`} onClick={() => setOpen(false)} className="btn btn-primary mt-6 w-full">
            Đặt lịch tư vấn
          </a>
          <a href={siteConfig.phoneHref} className="btn btn-ghost mt-3 w-full">
            <PhoneIcon size={16} /> Gọi {siteConfig.phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  )
}
