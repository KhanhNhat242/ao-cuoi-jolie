'use client'

import Image from 'next/image'
import { useRef, type KeyboardEvent, type ReactNode } from 'react'
import type { Dress } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { useScrollSteps } from '@/lib/use-scroll-steps'
import { ConsultButton } from './ConsultButton'

/** Quãng cuộn cho mỗi bước chuyển mẫu váy. */
const STEP = '55svh'

/**
 * Section 5 — Danh mục váy cưới (F3): carousel ghim theo cuộn.
 * Các mẫu xếp thành một hàng; mẫu đang chọn rộng và cao hơn, hiện tên + mô tả + "Tư vấn váy này"
 * đè lên ảnh. Mẫu khác chỉ hiện ảnh, bấm vào thì cuộn tới bước của mẫu đó. Không hiện giá (R2).
 */
export function DressesCarousel({ dresses, heading }: { dresses: Dress[]; heading: ReactNode }) {
  const n = dresses.length
  const sectionRef = useRef<HTMLElement>(null)
  const { active, goTo } = useScrollSteps(sectionRef, n)

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(active + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(active - 1)
    }
  }

  return (
    <section
      ref={sectionRef}
      id="vay-cuoi"
      aria-labelledby="dresses-title"
      className="relative bg-ivory"
      style={{ height: `calc(100svh + ${n - 1} * ${STEP})` }}
    >
      <div className="sticky top-0 flex h-svh flex-col justify-center pt-(--header-h)">
        <div className="container-page py-4 md:py-8">
          {heading}

          <ul
            role="group"
            aria-roledescription="carousel"
            aria-label="Các mẫu váy cưới"
            onKeyDown={onKeyDown}
            data-avoid-fab="mobile"
            // Theo ảnh mẫu: các thẻ liền nhau; thẻ đang chọn vuông (rộng = cao hàng), thẻ khác cao ~62%
            // chia đều phần còn lại. --row-h giới hạn theo vw để thẻ phụ không bị ép quá hẹp.
            className="flex h-(--row-h) items-center [--row-h:48svh] md:[--row-h:min(56svh,36vw)]"
          >
            {dresses.map((d, i) => {
              const on = i === active
              return (
                <li
                  key={d.id}
                  aria-current={on ? 'true' : undefined}
                  className={`relative min-w-0 overflow-hidden bg-beige transition-[flex-grow,flex-basis,height,box-shadow] duration-700 ease-(--ease-soft) motion-reduce:transition-none ${
                    on
                      ? 'z-10 h-full grow-[6] basis-0 rounded-2xl shadow-soft-lg md:grow-0 md:basis-(--row-h)'
                      : 'h-[62%] grow basis-0 first:rounded-l-2xl last:rounded-r-2xl'
                  }`}
                >
                  <Image
                    src={d.photo.src}
                    alt={d.photo.alt}
                    fill
                    sizes="(min-width: 768px) 36vw, 70vw"
                    className={`object-cover transition-[filter] duration-700 ease-(--ease-soft) ${
                      on ? '' : 'saturate-[0.8]'
                    }`}
                    style={{ objectPosition: d.objectPosition }}
                  />

                  {on ? (
                    // Chữ hiện sau khi thẻ giãn xong một nửa để không bị dàn lại dòng khi đang co giãn.
                    <div
                      key={d.id}
                      className="panel-in absolute inset-0 flex flex-col justify-end bg-linear-to-t from-ink/80 via-ink/25 to-transparent p-4 text-ivory md:p-6 lg:p-8"
                      style={{ animationDelay: '0.25s' }}
                    >
                      <p className="text-[0.78rem] text-ivory/85">{d.types.join(' · ')}</p>
                      <h3 className="mt-1 font-serif text-[1.3rem] leading-tight font-medium md:text-[1.8rem] lg:text-[2.2rem]">
                        {noOrphan(d.name)}
                      </h3>
                      <p className="mt-1.5 max-w-[28rem] text-[0.8rem] leading-relaxed text-ivory/85 md:mt-2 md:text-[0.92rem]">
                        {noOrphan(d.description)}
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 md:mt-5">
                        <ConsultButton
                          service="vay-cuoi"
                          dress={d.name}
                          className="btn min-h-11 bg-ivory px-4 text-[0.8rem] whitespace-nowrap text-ink hover:bg-cream md:px-6 md:text-[0.88rem]"
                        >
                          Tư vấn váy này
                        </ConsultButton>
                        <span className="text-[0.78rem] whitespace-nowrap text-ivory/80">Liên hệ để nhận báo giá</span>
                      </div>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-label={`Xem ${d.name}`}
                      className="absolute inset-0 cursor-pointer"
                    />
                  )}
                </li>
              )
            })}
          </ul>

          {/* Tiến độ: thanh + số thứ tự mẫu (căn giữa) */}
          <div className="mt-3 flex items-center justify-center gap-3 md:mt-6 md:gap-5">
            <div className="h-px w-24 bg-line md:w-48" aria-hidden="true">
              <div
                className="h-full origin-left bg-brown-deep transition-transform duration-700 ease-(--ease-soft) motion-reduce:transition-none"
                style={{ transform: `scaleX(${(active + 1) / n})` }}
              />
            </div>
            <div className="flex items-baseline">
              {dresses.map((d, i) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Chuyển tới ${d.name}`}
                  aria-current={i === active ? 'true' : undefined}
                  className={`flex h-11 min-w-9 items-center justify-center font-serif leading-none transition-[color,font-size] duration-300 ease-(--ease-soft) ${
                    i === active ? 'text-[1.9rem] text-ink' : 'text-[1rem] text-muted hover:text-brown'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
