import Image from 'next/image'
import { about, albumItems } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { SectionHeading } from '@/components/ui/SectionHeading'

const photo = albumItems.find((a) => a.id === 'hq-08')!

/** Section 2 — Giới thiệu & USP. Không số liệu, không đánh giá giả (R2). */
export function About() {
  return (
    <section id="gioi-thieu" aria-labelledby="about-title" className="bg-cream py-16 md:py-20 lg:py-28">
      <div className="container-page grid gap-10 md:grid-cols-12 lg:gap-16 xl:gap-24">
        <figure className="hidden md:col-span-5 md:block" data-reveal="up">
          <div className="relative aspect-[4/5] overflow-hidden rounded-(--radius-card) bg-beige">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(min-width: 768px) 40vw, 100vw"
              className="reveal-zoom object-cover object-[50%_30%]"
            />
          </div>
        </figure>

        <div className="md:col-span-7 md:self-center">
          <SectionHeading id="about-title" layout="left" title="Chăm chút trọn vẹn ngày vui của hai bạn" className="mb-0" />
          <p className="mt-5 max-w-[38rem] text-[1rem] leading-[1.8] text-muted md:mt-6 md:text-[1.05rem]" data-reveal="up">
            {noOrphan(about.intro)}
          </p>

          {/* USP: danh sách định nghĩa có kẻ mảnh, không thẻ icon */}
          <dl className="mt-10 border-t border-line md:mt-12" data-reveal="up">
            {about.usps.map((usp) => (
              <div
                key={usp.title}
                className="grid gap-1.5 border-b border-line py-5 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8 md:py-6"
              >
                <dt className="font-serif text-[1.3rem] leading-snug font-medium text-ink">{noOrphan(usp.title)}</dt>
                <dd className="text-[0.92rem] leading-relaxed text-muted sm:pt-1">{noOrphan(usp.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
