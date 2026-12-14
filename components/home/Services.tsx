import Image from 'next/image'
import { services, type ServiceCard } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { revealDelay } from '@/lib/reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRightIcon } from '@/components/ui/icons'
import { ConsultButton } from './ConsultButton'

/**
 * Bento Box Grid — giữ đúng thứ tự phiếu (mục 3).
 * Desktop (6 cột): [01 ■■■■][02 ■■] / [03 ■■][04 ■■■■] / [05 trọn gói ■■■■■■ rộng hết hàng]
 * Tablet (2 cột): 01 02 / 03 04 / 05 rộng hết hàng. Mobile: 1 cột.
 */
const LAYOUT = ['lg:col-span-4', 'lg:col-span-2', 'lg:col-span-2', 'lg:col-span-4', 'md:col-span-2 lg:col-span-6']

/** Section 3 — 5 dịch vụ chính. Giá: "Liên hệ" (R2). */
export function Services() {
  return (
    <section id="dich-vu" aria-labelledby="services-title" className="bg-ivory py-18 md:py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="services-title"
          title="Chọn từng phần hoặc trọn gói"
          lead="Năm dịch vụ chính của Jolie, đặt riêng từng phần hoặc gộp thành một gói. Báo giá được gửi riêng khi tư vấn."
        />

        <ul className="grid gap-4 md:grid-cols-2 md:gap-5 lg:grid-cols-6 lg:gap-7">
          {services.map((s, i) => (
            <li key={s.id} className={LAYOUT[i]} data-reveal="up" style={revealDelay((i % 2) * 140)}>
              {s.featured ? <FeaturedTile service={s} /> : <ServiceTile service={s} wide={i === 0 || i === 3} />}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function ConsultCta({ service }: { service: ServiceCard }) {
  return (
    <ConsultButton
      service={service.id}
      className="group/cta inline-flex min-h-11 items-center gap-2 rounded-full bg-ivory px-5 text-[0.82rem] font-medium whitespace-nowrap text-brown-deep shadow-soft transition-[background-color,transform] duration-250 ease-(--ease-soft) hover:bg-beige active:scale-95"
    >
      Nhận tư vấn
      <ArrowRightIcon size={15} className="transition-transform duration-250 ease-(--ease-soft) group-hover/cta:translate-x-1" />
    </ConsultButton>
  )
}

const tileBase =
  'group relative isolate flex h-full flex-col justify-end overflow-hidden rounded-(--radius-card) border border-line shadow-soft transition-shadow duration-300 ease-(--ease-soft) hover:shadow-soft-lg'

/* Bento: hover scale nhẹ cho ảnh (Nature Distilled: chậm, ease-out) */
const photoZoom =
  '-z-20 object-cover transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100'

function ServiceTile({ service: s, wide }: { service: ServiceCard; wide: boolean }) {
  return (
    <article className={`${tileBase} min-h-[27rem] md:min-h-[28rem] lg:min-h-[30rem]`}>
      <Image
        src={s.photo.src}
        alt={s.photo.alt}
        fill
        sizes={wide ? '(min-width: 1024px) 60vw, (min-width: 768px) 50vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 100vw'}
        className={photoZoom}
        style={{ objectPosition: s.objectPosition }}
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/40 to-ink/0" />

      <div className="p-5 md:p-6 lg:p-7">
        <h3 className="font-serif text-[1.75rem] leading-tight font-medium text-ivory lg:text-[2rem]">{noOrphan(s.title)}</h3>
        <p className={`mt-2.5 text-[0.9rem] leading-relaxed text-ivory/85 ${wide ? 'max-w-[30rem]' : ''}`}>
          {noOrphan(s.text)}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
          <ConsultCta service={s} />
          <span className="text-[0.82rem] text-ivory/80">Liên hệ để nhận báo giá</span>
        </div>
      </div>
    </article>
  )
}

/** Ô "Dịch vụ cưới trọn gói" — USP chính: rộng hết hàng, chữ bên trái. */
function FeaturedTile({ service: s }: { service: ServiceCard }) {
  return (
    <article className={`${tileBase} min-h-[27rem] md:min-h-[24rem] md:justify-center lg:min-h-[26rem]`}>
      <Image src={s.photo.src} alt={s.photo.alt} fill sizes="100vw" className={photoZoom} style={{ objectPosition: '62% 50%' }} />
      {/* Mobile: phủ từ dưới; từ md: phủ từ trái để chữ nằm bên trái */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-ink/90 via-ink/45 to-ink/0 md:bg-linear-to-r md:from-ink/90 md:via-ink/55 md:to-ink/0"
      />


      <div className="p-5 md:max-w-[34rem] md:p-10 lg:max-w-[38rem] lg:p-12">
        <h3 className="font-serif text-[1.9rem] leading-tight font-medium text-ivory md:text-[2.3rem] lg:text-[2.6rem]">
          {noOrphan(s.title)}
        </h3>
        <p className="mt-3 text-[0.92rem] leading-relaxed text-ivory/85 md:text-[0.98rem]">{noOrphan(s.text)}</p>
        <ul className="mt-4 flex flex-wrap gap-x-2 text-beige [&>li+li]:before:mr-2 [&>li+li]:before:content-['·']">
          {['Váy cưới', 'Makeup', 'Chụp ảnh', 'Quay phim'].map((t) => (
            <li key={t} className="text-[0.85rem] text-beige">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
          <ConsultCta service={s} />
          <span className="text-[0.82rem] text-ivory/80">Liên hệ để nhận báo giá</span>
        </div>
      </div>
    </article>
  )
}
