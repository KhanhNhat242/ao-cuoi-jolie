'use client'

import Image from 'next/image'
import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import type { ServiceCard } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { useScrollSteps } from '@/lib/use-scroll-steps'
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/ui/icons'

/** Quãng cuộn cho mỗi bước chuyển thẻ. */
const STEP = '55svh'

/**
 * Khoảng cách vòng tròn từ thẻ i tới thẻ đang chọn, trong [-⌊n/2⌋, ⌊n/2⌋].
 * Nhờ vậy thẻ nào đang chọn cũng có đủ 2 thẻ mỗi bên (5 dịch vụ → -2…2).
 */
function circular(i: number, active: number, n: number) {
  const half = Math.floor(n / 2)
  return ((((i - active + half) % n) + n) % n) - half
}

/**
 * Vị trí thẻ theo khoảng cách tới thẻ đang chọn: 0 giữa, ±1 sát bên, ±2 ngoài cùng.
 * Độ dời ngang đọc từ biến CSS `--s1` / `--s2` (khai báo theo breakpoint trên khung carousel)
 * để màn rộng trải thẻ ra hết bề ngang thay vì dồn ở giữa.
 */
function placement(d: number, wrapped: boolean) {
  const abs = Math.abs(d)
  const sign = Math.sign(d)
  const x = abs === 0 ? '0%' : abs <= 2 ? `calc(${sign} * var(--s${abs}))` : `calc(${sign} * var(--s2) * 1.3)`
  const scale = abs === 0 ? 1 : abs === 1 ? 0.84 : 0.7
  return {
    transform: `translateX(${x}) scale(${scale})`,
    zIndex: 10 - abs,
    opacity: abs > 2 ? 0 : 1,
    filter: abs === 0 ? 'none' : 'saturate(0.8) brightness(0.96)',
    // Thẻ vòng từ mép này sang mép kia: đổi chỗ tức thì, không trượt cắt ngang thẻ giữa.
    transition: wrapped ? 'none' : undefined,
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
  // `prev` giữ thẻ đang chọn trước đó để nhận ra thẻ nào vừa vòng từ mép này sang mép kia.
  const { active, prev, goTo } = useScrollSteps(sectionRef, n)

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
            className="grid place-items-center [--s1:62%] [--s2:108%] lg:[--s1:80%] lg:[--s2:148%] min-[1600px]:[--s1:90%] min-[1600px]:[--s2:165%]"
          >
            {services.map((s, i) => {
              const d = circular(i, active, n)
              const abs = Math.abs(d)
              const wrapped = Math.abs(d - circular(i, prev, n)) > 2
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`${s.title}${d === 0 ? ' (đang xem)' : ''}`}
                  aria-current={d === 0 ? 'true' : undefined}
                  tabIndex={abs <= 2 ? 0 : -1}
                  className="col-start-1 row-start-1 w-[min(56vw,26svh)] rounded-[20px] border border-line bg-ivory p-2 text-center shadow-soft-lg transition-[transform,opacity,filter] duration-700 ease-(--ease-soft) will-change-transform motion-reduce:transition-none md:w-[min(32vw,30svh)] md:p-2.5 lg:w-[min(26vw,44svh)]"
                  style={placement(d, wrapped)}
                >
                  {/* Desktop: khung ảnh ngang 4:3 để thẻ rộng ra mà không cao thêm */}
                  <span className="relative block aspect-square overflow-hidden rounded-[14px] bg-beige lg:aspect-[4/3]">
                    <Image
                      src={s.photo.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 26vw, (min-width: 768px) 32vw, 56vw"
                      className="object-cover"
                      style={{ objectPosition: s.objectPosition }}
                    />
                  </span>

                </button>
              )
            })}
          </div>

          {/* Nội dung dịch vụ đang chọn */}
          {/* data-avoid-fab="mobile": nút liên hệ nổi tự ẩn để không che nội dung */}
          <div aria-live="polite" data-avoid-fab="mobile" className="mx-auto mt-3 max-w-[38rem] text-center md:mt-8">
            <div key={current.id} className="panel-in">
              <h3 className="font-serif text-[1.55rem] leading-tight font-medium text-ink md:text-[2rem]">
                {noOrphan(current.title)}
              </h3>
              <p className="mt-1.5 text-[0.86rem] leading-relaxed text-muted md:mt-3 md:text-[0.98rem]">
                {noOrphan(current.text)}
              </p>
            </div>
          </div>

          {/* Điều hướng: mũi tên + chấm tiến độ (dưới phần nội dung) */}
          <div className="mt-2 flex items-center justify-center gap-1 md:mt-5">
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
        </div>
      </div>
    </section>
  )
}
