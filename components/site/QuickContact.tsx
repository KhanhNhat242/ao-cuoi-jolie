'use client'

import { useEffect, useState } from 'react'
import { siteConfig } from '@/lib/site-config'
import { MapPinIcon, MessengerIcon, PhoneIcon, ZaloIcon } from '@/components/ui/icons'

const items = [
  { href: siteConfig.phoneHref, label: `Gọi điện ${siteConfig.phoneDisplay}`, Icon: PhoneIcon, external: false },
  { href: siteConfig.zaloHref, label: 'Nhắn Zalo', Icon: ZaloIcon, external: true },
  { href: siteConfig.messengerHref, label: 'Nhắn Messenger', Icon: MessengerIcon, external: true },
  { href: siteConfig.mapsHref, label: 'Chỉ đường Google Maps', Icon: MapPinIcon, external: true },
]

/**
 * Cụm 4 nút liên hệ nhanh (F6) ghim góc phải dưới.
 * Tự ẩn khi vùng [data-avoid-fab] (khung form đặt lịch, chân trang…) lọt vào màn hình để không che form / nút gửi.
 */
export function QuickContact() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    // data-avoid-fab="mobile": chỉ né trên màn hình < 768px (vd. nút CTA ở hero).
    const isMobile = window.matchMedia('(max-width: 767px)').matches
    const targets = [...document.querySelectorAll('[data-avoid-fab]')].filter(
      (el) => el.getAttribute('data-avoid-fab') !== 'mobile' || isMobile,
    )
    if (!targets.length) return
    const visible = new Set<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target)
          else visible.delete(e.target)
        }
        setHidden(visible.size > 0)
      },
      { threshold: 0 },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  return (
    <nav
      aria-label="Liên hệ nhanh"
      className={`fixed right-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 transition-[opacity,transform] duration-500 md:right-5 md:bottom-6 ${
        hidden ? 'pointer-events-none translate-x-6 opacity-0' : 'opacity-100'
      }`}
      aria-hidden={hidden}
    >
      <ul className="flex flex-col gap-2 rounded-full border border-line bg-ivory/90 p-1.5 shadow-soft-lg backdrop-blur-md">
        {items.map(({ href, label, Icon, external }, i) => (
          <li key={href} className="group/fab relative">
            <a
              href={href}
              aria-label={label}
              tabIndex={hidden ? -1 : 0}
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className={`flex size-11 items-center justify-center rounded-full transition-[background-color,transform] duration-300 active:scale-90 ${
                i === 0 ? 'bg-brown-deep text-ivory hover:bg-brown-deeper' : 'text-brown-deep hover:bg-beige'
              }`}
            >
              <Icon size={i === 1 ? 24 : 19} />
            </a>
            {/* Nhãn chú thích (desktop) – hiện khi hover hoặc focus bàn phím */}
            <span
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-full mr-3 hidden -translate-y-1/2 translate-x-1 rounded-full bg-brown-deep px-3 py-1.5 text-[0.75rem] whitespace-nowrap text-ivory opacity-0 shadow-soft transition-[opacity,transform] duration-250 group-focus-within/fab:translate-x-0 group-focus-within/fab:opacity-100 group-hover/fab:translate-x-0 group-hover/fab:opacity-100 md:block"
            >
              {label}
            </span>
          </li>
        ))}
      </ul>
    </nav>
  )
}
