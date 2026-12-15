import Image from 'next/image'
import type { CSSProperties } from 'react'
import { heroPhotos, type Photo } from '@/data/home'
import { BOOKING_ANCHOR } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'
import { heroDelay } from '@/lib/reveal'
import { ArrowRightIcon } from '@/components/ui/icons'
import EchoText, { type EchoTextProps } from '@/components/ui/EchoText'

/**
 * Cấu hình EchoText theo yêu cầu; riêng màu và font theo token của dự án
 * (tint taupe thay #7dd3fc, giữ font nét mảnh của tiêu đề thay vì 800).
 */
const ECHO = {
  echoes: 12,
  lag: 0.24,
  offset: 36,
  direction: 'right',
  fade: 0.72,
  blur: 3,
  tint: 'var(--color-taupe)',
  echoStyle: 'solid',
  echoScale: 1,
  mode: 'both',
  trail: 'pointer',
  clickBurst: true,
  cursorRadius: 320,
  duration: 900,
  ease: 'ease-out',
} satisfies Omit<EchoTextProps, 'text'>

const lead =
  'Áo cưới Jolie lo trọn chụp ảnh cưới, váy cưới, makeup cô dâu và quay phim, chăm chút từng chi tiết cho ngày vui của hai bạn tại Bảo Lộc.'

/** Lề âm để trang phải tràn tới mép phải section (bù padding + phần dư của .container-page). */
const BLEED_RIGHT = 'mr-[calc((min(100vw,96rem)_-_100vw)/2_-_clamp(1rem,4vw,3rem))]'

/**
 * Section 1 — Hero (F1), bố cục "trang tạp chí đôi" theo ảnh mẫu:
 * - Trang trái: tiêu đề in hoa nét mảnh gối lên ảnh dọc hẹp sát nếp gấp, đường kẻ, đoạn dẫn, CTA.
 * - Trang phải: lưới ảnh khít nhau, không bo góc, tràn mép phải và mép dưới. Tỉ lệ đo từ mẫu:
 *   A 41%×55% (top 22%) · B 59%×57% (tràn trên/phải) · C 63%×43% (left 10.5%, đè lên A) · D 26.5%×43%.
 * Vừa khít 1 màn hình (h-svh). Mobile giữ nguyên lưới, co lại trong phần còn lại dưới chữ.
 */
export function Hero() {
  return (
    <section
      id="trang-chu"
      aria-labelledby="hero-title"
      // Desktop lớn: không kéo cao theo màn hình mãi, chặn ở 52rem (rem tự phóng theo các mốc ≥1800/2200/2800px).
      className="relative isolate flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ivory pt-(--header-h) lg:h-[min(100svh,52rem)] lg:min-h-[44rem]"
    >
      <div className="container-page grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-6 pt-5 md:gap-8 md:pt-8 lg:grid-cols-2 lg:grid-rows-1 lg:gap-x-3 lg:pt-0">
        {/* ---------------- Trang trái ---------------- */}
        <div className="@container relative flex flex-col lg:justify-center lg:py-[clamp(1.25rem,4vh,3rem)]">
          <span
            aria-hidden
            className="hero-rise absolute top-[11%] right-0 hidden h-px w-[20%] bg-ink/30 lg:block"
            style={heroDelay(500)}
          />

          {/* Ảnh dọc hẹp sát nếp gấp, thẳng hàng với ảnh A của trang phải */}
          <div
            className="hero-zoom absolute top-[22%] right-0 bottom-[23%] hidden w-[22.7%] overflow-hidden bg-beige lg:block"
            style={heroDelay(150)}
          >
            <Image
              src={heroPhotos.feature.src}
              alt={heroPhotos.feature.alt}
              fill
              sizes="13vw"
              className="object-cover object-[56%_22%]"
            />
          </div>

          <div className="relative z-10">
            <h1
              id="hero-title"
              className="hero-rise font-serif text-[clamp(2.6rem,12.5vw,4.25rem)] leading-[1.12] font-light tracking-[0.01em] text-ink uppercase md:text-[5rem] lg:text-[min(13.5cqw,11.5vh,6rem)]"
              style={heroDelay(200)}
            >
              {/* Hiệu ứng EchoText (React Bits): bản sao mờ trôi theo con trỏ; cỡ/độ đậm chữ lấy từ h1. */}
              <span className="block">
                <EchoText text="Lưu giữ" {...ECHO} />
              </span>
              <span className="block">
                <EchoText text="yêu thương" {...ECHO} />
              </span>
            </h1>
            <span
              aria-hidden
              className="hero-rise mt-4 block h-px w-20 bg-ink md:mt-5 lg:mt-7 lg:w-[40%]"
              style={heroDelay(320)}
            />
            <p
              className="hero-rise mt-4 max-w-[30rem] text-[0.95rem] leading-relaxed text-muted md:mt-5 md:text-base lg:mt-6 lg:max-w-[62%] lg:text-[1.02rem]"
              style={heroDelay(380)}
            >
              {noOrphan(lead)}
            </p>
            <div className="hero-rise mt-6 flex gap-2.5 sm:gap-3 lg:mt-8" style={heroDelay(460)} data-avoid-fab="mobile">
              <a
                href={`#${BOOKING_ANCHOR}`}
                className="btn btn-primary flex-1 px-3.5 text-[0.8rem] sm:flex-none sm:px-7 sm:text-sm lg:px-4 xl:px-7"
              >
                Đặt lịch tư vấn
              </a>
              <a
                href="#album"
                className="btn btn-ghost group flex-1 gap-1.5 px-3.5 text-[0.8rem] sm:flex-none sm:gap-2.5 sm:px-7 sm:text-sm lg:gap-1.5 lg:px-4 xl:gap-2.5 xl:px-7"
              >
                Khám phá album
                <ArrowRightIcon size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>

          {/* Nhãn chân trang: không gian chụp (thông tin thật, mục 3) */}
          <ul
            aria-label="Không gian chụp"
            className="hero-rise absolute inset-x-0 bottom-[clamp(1.25rem,4vh,3rem)] hidden justify-between pr-[30%] text-[0.82rem] text-muted lg:flex [@media(max-height:760px)]:hidden"
            style={heroDelay(600)}
          >
            <li>Studio</li>
            <li>Ngoại cảnh</li>
            <li>Phim trường</li>
          </ul>
        </div>

        {/* ---------------- Trang phải: lưới ảnh khít, tràn mép phải + dưới ---------------- */}
        <div className={`relative min-h-[14rem] ${BLEED_RIGHT}`}>
          <div className="hero-rise absolute top-[9%] left-0 hidden items-center gap-3 xl:flex" style={heroDelay(560)}>
            <span aria-hidden className="h-px w-10 bg-ink/30" />
            <p className="text-[0.85rem] whitespace-nowrap text-ink">Hàn Quốc · Vintage · Hiện đại</p>
          </div>

          {/* A – cô dâu bán thân, sát nếp gấp */}
          <Tile
            photo={heroPhotos.a}
            sizes="(min-width: 1024px) 30vw, 56vw"
            className="top-[22%] bottom-[23%] left-0 w-[41%]"
            imgClassName="scale-[1.3] object-[50%_25%]"
            origin="50% 32%"
            delay={300}
          />
          {/* B – cận mặt cặp đôi, tràn mép trên + phải */}
          <Tile
            photo={heroPhotos.b}
            preload
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="top-0 right-0 h-[57%] w-[59%]"
            imgClassName="scale-[1.75] object-[50%_15%]"
            origin="60% 17%"
            delay={150}
            zoom
          />
          {/* C – ảnh ngang, đè lên phần dưới của A */}
          <Tile
            photo={heroPhotos.c}
            sizes="(min-width: 1024px) 34vw, 64vw"
            className="top-[57%] bottom-0 left-[10.5%] z-10 w-[63%]"
            imgClassName="object-[48%_50%]"
            delay={420}
          />
          {/* D – chú rể cầm hoa, góc phải dưới */}
          <Tile
            photo={heroPhotos.d}
            sizes="(min-width: 1024px) 15vw, 27vw"
            className="top-[57%] right-0 bottom-0 w-[26.5%]"
            imgClassName="object-[52%_14%]"
            delay={540}
          />
        </div>
      </div>
    </section>
  )
}

function Tile({
  photo,
  sizes,
  className,
  imgClassName,
  origin,
  delay,
  preload = false,
  zoom = false,
}: {
  photo: Photo
  sizes: string
  className: string
  imgClassName: string
  /** transform-origin khi phóng ảnh để cắt cận chủ thể. */
  origin?: string
  delay: number
  preload?: boolean
  zoom?: boolean
}) {
  return (
    <div
      className={`${zoom ? 'hero-zoom' : 'hero-rise'} absolute overflow-hidden bg-beige ${className}`}
      style={heroDelay(delay)}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        preload={preload}
        sizes={sizes}
        className={`object-cover ${imgClassName}`}
        style={origin ? ({ transformOrigin: origin } as CSSProperties) : undefined}
      />
    </div>
  )
}
