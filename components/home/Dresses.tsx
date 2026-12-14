import { dresses } from '@/data/home'
import { revealDelay } from '@/lib/reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { DressCard } from './DressCard'

/** Section 5 — Danh mục váy cưới (F3). Không hiển thị giá (R2). */
export function Dresses() {
  return (
    <section id="vay-cuoi" aria-labelledby="dresses-title" className="bg-ivory py-18 md:py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading
          id="dresses-title"
          title="Váy cưới may đo và cho thuê"
          lead="May theo vóc dáng hoặc thuê váy cho ngày cưới và buổi chụp. Bấm vào mẫu bạn thích để xem chi tiết và nhận tư vấn."
        />

        {/* Lưới thẻ đều (không dùng Editorial Grid). Thẻ nghiêng 3D + lật xem chi tiết: DressCard */}
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-4 lg:gap-7">
          {dresses.map((d, i) => (
            <li key={d.id} data-reveal="up" style={revealDelay(i * 110)}>
              <DressCard dress={d} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
