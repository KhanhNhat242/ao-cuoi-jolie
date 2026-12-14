'use client'

import Image from 'next/image'
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { ServiceCard } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/ui/icons'
import { ConsultButton } from './ConsultButton'

/** Quãng cuộn cho mỗi bước chuyển thẻ. */
const STEP = '55svh'

/** Vị trí thẻ theo khoảng cách tới thẻ đang chọn: 0 giữa, ±1 sát bên, ±2 ngoài cùng. */
function placement(d: number) {
  const abs = Math.abs(d)
  const sign = Math.sign(d)
  const x = abs === 0 ? 0 : abs === 1 ? 62 : abs === 2 ? 108 : 140
  const scale = abs === 0 ? 1 : abs === 1 ? 0.84 : 0.7
  return {
    transform: `translateX(${sign * x}%) scale(${scale})`,
    zIndex: 10 - abs,
    opacity: abs > 2 ? 0 : 1,
    filter: abs === 0 ? 'none' : 'saturate(0.8) brightness(0.96)',
  }
}

/**
 * Section 3 — 5 dịch vụ (F4): carousel ghim theo cuộn.
 * Section cao hơn màn hình; phần ruột `sticky` đứng yên trong lúc cuộn, tiến độ cuộn chọn thẻ giữa.
 * Bấm thẻ / chấm / mũi tên (hoặc phím ←/→) sẽ cuộn tới đúng bước tương ứng.
 */
export function ServicesCarousel({ services, heading }: { services: ServiceCard[]; heading: ReactNode }) {
  const n = services.length
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = sectionRef.current
      if (!el) return
      const range = el.offsetHeight - window.innerHeight
      const p = range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0
      const idx = Math.min(n - 1, Math.floor(p * n))
      setActive((prev) => (prev === idx ? prev : idx))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [n])

  const goTo = useCallback(
    (i: number) => {
      const el = sectionRef.current
      if (!el) return
      const idx = Math.min(n - 1, Math.max(0, i))
      const top = window.scrollY + el.getBoundingClientRect().top
      const range = el.offsetHeight - window.innerHeight
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: top + ((idx + 0.5) / n) * range, behavior: reduced ? 'auto' : 'smooth' })
    },
    [n],
  )

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(active + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(active - 1)
    }
  }

  const current = services[active]

  return (
    <section
      ref={sectionRef}
      id="dich-vu"
      aria-labelledby="services-title"
      className="relative overflow-x-clip bg-ivory"
      style={{ height: `calc(100svh + ${n - 1} * ${STEP})` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-(--header-h)">
        <div className="container-page py-2 md:py-8">
          {heading}

          {/* Carousel */}
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Năm dịch vụ của Jolie"
            onKeyDown={onKeyDown}
            className="grid place-items-center"
          >
            {services.map((s, i) => {
              const d = i - active
              const abs = Math.abs(d)
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${s.title}${d === 0 ? ' (đang xem)' : ''}`}
                  aria-current={d === 0 ? 'true' : undefined}
                  tabIndex={abs <= 2 ? 0 : -1}
                  className="col-start-1 row-start-1 w-[min(56vw,26svh)] rounded-[20px] border border-line bg-ivory p-2 text-center shadow-soft-lg transition-[transform,opacity,filter] duration-700 ease-(--ease-soft) will-change-transform motion-reduce:transition-none md:w-[min(32vw,30svh)] md:p-2.5 lg:w-[min(20vw,31svh)]"
                  style={placement(d)}
                >
                  <span className="relative block aspect-square overflow-hidden rounded-[14px] bg-beige">
                    <Image
                      src={s.photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 32vw, 56vw"
                      className="object-cover"
                      style={{ objectPosition: s.objectPosition }}
                    />
                  </span>
                  <span className="block px-1 pt-2.5 pb-1 md:pt-3.5 md:pb-2">
                    <span className="line-clamp-2 font-serif text-[1rem] leading-tight font-medium text-balance text-ink md:block md:truncate md:text-[1.3rem]">
                      {s.title}
                    </span>
                    <span className="mt-1 hidden truncate text-[0.8rem] text-muted md:block">{s.tagline}</span>
                  </span>
                </button>
              )
            })}
          </div>

          {/* Điều hướng: mũi tên + chấm tiến độ */}
          <div className="mt-2 flex items-center justify-center gap-1 md:mt-6">
            <button
              type="button"
              onClick={() => goTo(active - 1)}
              disabled={active === 0}
              aria-label="Dịch vụ trước"
              className="flex size-11 items-center justify-center rounded-full text-brown-deep transition-[background-color,opacity] duration-200 hover:bg-cream disabled:opacity-30"
            >
              <ArrowLeftIcon size={18} />
            </button>
            {services.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Chuyển tới ${s.title}`}
                aria-current={i === active ? 'true' : undefined}
                className="group flex h-11 w-7 items-center justify-center"
              >
                <span
                  className={`block h-1 rounded-full transition-[width,background-color] duration-500 ease-(--ease-soft) ${
                    i === active ? 'w-6 bg-brown-deep' : 'w-1.5 bg-taupe group-hover:bg-brown'
                  }`}
                />
              </button>
            ))}
            <button
              type="button"
              onClick={() => goTo(active + 1)}
              disabled={active === n - 1}
              aria-label="Dịch vụ tiếp theo"
              className="flex size-11 items-center justify-center rounded-full text-brown-deep transition-[background-color,opacity] duration-200 hover:bg-cream disabled:opacity-30"
            >
              <ArrowRightIcon size={18} />
            </button>
          </div>

          {/* Nội dung dịch vụ đang chọn */}
          {/* data-avoid-fab="mobile": nút liên hệ nổi tự ẩn để không che nội dung + nút "Nhận tư vấn" */}
          <div aria-live="polite" data-avoid-fab="mobile" className="mx-auto mt-2 max-w-[38rem] text-center md:mt-5">
            <div key={current.id} className="panel-in">
              <h3 className="font-serif text-[1.55rem] leading-tight font-medium text-ink md:text-[2rem]">
                {noOrphan(current.title)}
              </h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted md:mt-3 md:text-[0.98rem]">
                {noOrphan(current.text)}
              </p>
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 md:mt-5">
                <ConsultButton service={current.id} className="btn btn-primary min-h-11 px-6">
                  Nhận tư vấn
                </ConsultButton>
                <span className="text-[0.85rem] text-muted">Liên hệ để nhận báo giá</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
