import Image from 'next/image'
import { heroPhotos } from '@/data/home'
import { BOOKING_ANCHOR } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'
import { heroDelay } from '@/lib/reveal'
import { ArrowRightIcon } from '@/components/ui/icons'

const lead =
  'Áo cưới Jolie lo trọn chụp ảnh cưới, váy cưới, makeup cô dâu và quay phim, chăm chút từng chi tiết cho ngày vui của hai bạn tại Bảo Lộc.'

/** Section 1 — Hero (F1): vừa khít 1 màn hình trên mọi thiết bị. */
export function Hero() {
  return (
    <section
      id="trang-chu"
      aria-labelledby="hero-title"
      className="relative isolate flex h-svh min-h-[40rem] flex-col overflow-hidden bg-ivory pt-(--header-h) lg:min-h-[42rem]"
    >
      {/* Mảng be phía sau cột ảnh (desktop) */}
      <div
        aria-hidden
        className="absolute inset-y-0 right-0 -z-10 hidden w-[34%] bg-cream lg:block"
      />

      <div className="container-page grid min-h-0 flex-1 grid-rows-[auto_minmax(0,1fr)] gap-6 pt-5 pb-5 md:gap-8 md:pt-8 lg:grid-cols-12 lg:grid-rows-1 lg:gap-10 lg:py-[clamp(1.5rem,4vh,3.5rem)]">
        {/* Cột chữ (5/12) */}
        <div className="flex flex-col justify-center lg:col-span-5">
          <h1
            id="hero-title"
            className="hero-rise font-serif text-[clamp(2.1rem,8.4vw,3rem)] leading-[1.06] font-medium text-ink lg:text-[clamp(2.75rem,min(4.4vw,8vh),5rem)]"
            style={heroDelay(200)}
          >
            Lưu giữ khoảnh khắc yêu thương{' '}
            <em className="font-normal text-brown italic">{noOrphan('trong ngày cưới của hai bạn')}</em>
          </h1>
          <p
            className="hero-rise mt-4 max-w-[34rem] text-[0.95rem] leading-relaxed text-muted md:mt-5 md:text-base lg:mt-6 lg:text-[1.05rem]"
            style={heroDelay(320)}
          >
            {noOrphan(lead)}
          </p>
          <div className="hero-rise mt-6 flex gap-2.5 sm:gap-3 lg:mt-8" style={heroDelay(440)} data-avoid-fab="mobile">
            <a href={`#${BOOKING_ANCHOR}`} className="btn btn-primary flex-1 px-3.5 text-[0.8rem] sm:flex-none sm:px-7 sm:text-sm">
              Đặt lịch tư vấn
            </a>
            <a href="#album" className="btn btn-ghost group flex-1 gap-1.5 px-3.5 text-[0.8rem] sm:flex-none sm:gap-2.5 sm:px-7 sm:text-sm">
              Khám phá album
              <ArrowRightIcon size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>

          <dl
            className="hero-rise mt-10 hidden grid-cols-2 gap-6 border-t border-line pt-6 lg:grid [@media(max-height:780px)]:hidden"
            style={heroDelay(560)}
          >
            <div>
              <dt className="text-[0.8rem] text-muted">Concept chụp</dt>
              <dd className="mt-1 font-serif text-lg text-ink">Hàn Quốc · Vintage · Hiện đại</dd>
            </div>
            <div>
              <dt className="text-[0.8rem] text-muted">Không gian chụp</dt>
              <dd className="mt-1 font-serif text-lg text-ink">Studio · Ngoại cảnh · Phim trường</dd>
            </div>
          </dl>
        </div>

        {/* Cột ảnh (7/12): ảnh vòm lớn + một ảnh phụ */}
        <div className="relative min-h-[13rem] lg:col-span-7 lg:min-h-0">
          <div className="absolute inset-y-0 right-0 w-[64%] md:w-[56%] lg:w-[min(62%,calc((100svh-var(--header-h))*0.62))]">
            <div
              className="hero-zoom relative h-full overflow-hidden rounded-t-full rounded-b-(--radius-card) bg-beige shadow-soft-lg"
              style={heroDelay(150)}
            >
              <Image
                src={heroPhotos.main.src}
                alt={heroPhotos.main.alt}
                fill
                preload
                sizes="(min-width: 1024px) 34vw, 62vw"
                className="object-cover object-[50%_30%]"
              />
            </div>

            {/* Ảnh phụ: ngoại cảnh rừng thông, gối lên mép trái ảnh vòm */}
            <figure
              className="hero-rise absolute bottom-[6%] -left-[34%] w-[52%] lg:-left-[30%] lg:w-[46%]"
            style={heroDelay(650)}
          >
            <div className="relative aspect-[3/4] overflow-hidden rounded-(--radius-card) bg-beige shadow-soft-lg ring-4 ring-ivory md:ring-[6px]">
              <Image
                src={heroPhotos.card.src}
                alt={heroPhotos.card.alt}
                fill
                sizes="(min-width: 1024px) 16vw, 40vw"
                className="object-cover object-[50%_40%]"
              />
            </div>
          </figure>
          </div>
        </div>
      </div>

    </section>
  )
}
