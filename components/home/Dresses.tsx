import Image from 'next/image'
import { dresses } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { revealDelay } from '@/lib/reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ConsultButton } from './ConsultButton'

/** Section 5 — Danh mục váy cưới (F3). Không hiển thị giá (R2). */
export function Dresses() {
  return (
    <section id="vay-cuoi" aria-labelledby="dresses-title" className="bg-ivory py-18 md:py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="dresses-title"
          title="Váy cưới may đo và cho thuê"
          lead="May theo vóc dáng hoặc thuê váy cho ngày cưới và buổi chụp. Bấm vào mẫu bạn thích để được tư vấn."
        />

        <ul className="grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-4 lg:gap-7">
          {dresses.map((d, i) => (
            <li key={d.id} data-reveal="up" style={revealDelay(i * 110)}>
              {/* Soft UI card: lưới đều, đổ bóng mềm (không dùng Editorial Grid) */}
              <article className="group card card-hover flex h-full flex-col p-2 md:p-2.5">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[12px] bg-beige">
                  <Image
                    src={d.photo.src}
                    alt={d.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, 48vw"
                    className="object-cover transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.04] motion-reduce:transition-none"
                    style={{ objectPosition: d.objectPosition }}
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pt-4 pb-2 md:px-3 md:pt-5 md:pb-3">
                  <p className="mb-1.5 text-[0.8rem] text-brown">{d.types.join(' · ')}</p>
                  <h3 className="font-serif text-[1.3rem] leading-tight font-medium text-ink md:text-[1.55rem]">
                    {noOrphan(d.name)}
                  </h3>
                  <p className="mt-1.5 text-[0.82rem] leading-relaxed text-muted md:text-[0.9rem]">
                    {noOrphan(d.description)}
                  </p>
                  <p className="mt-2 text-[0.8rem] text-muted">Liên hệ để nhận báo giá</p>
                  <div className="mt-auto pt-4">
                    <ConsultButton
                      service="vay-cuoi"
                      dress={d.name}
                      className="btn btn-ghost min-h-11 w-full px-3 text-[0.8rem] md:text-[0.85rem]"
                    >
                      Tư vấn váy này
                    </ConsultButton>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
