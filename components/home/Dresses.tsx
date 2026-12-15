import { dresses } from '@/data/home'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { DressesCarousel } from './DressesCarousel'

/**
 * Section 5 — Danh mục váy cưới (F3). Không hiển thị giá (R2).
 * Phần tương tác (carousel ghim theo cuộn) nằm ở component lá `DressesCarousel`.
 */
export function Dresses() {
  return (
    <DressesCarousel
      dresses={dresses}
      heading={
        <SectionHeading
          id="dresses-title"
          layout="center"
          title="Váy cưới may đo và cho thuê"
          lead=""
          className="mb-5 md:mb-8 lg:mb-10 max-md:[&_h2]:text-[1.65rem] max-md:[&_p]:mt-2 max-md:[&_p]:text-[0.85rem]"
        />
      }
    />
  )
}
