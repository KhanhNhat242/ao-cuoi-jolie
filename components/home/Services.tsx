import { services } from '@/data/home'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServicesCarousel } from './ServicesCarousel'

/**
 * Section 3 — 5 dịch vụ chính (F4), đúng thứ tự mục 3. Giá: "Liên hệ để nhận báo giá" (R2).
 * Phần tương tác (carousel ghim theo cuộn) nằm ở component lá `ServicesCarousel`.
 */
export function Services() {
  return (
    <ServicesCarousel
      services={services}
      heading={
        <SectionHeading
          id="services-title"
          layout="left"
          title="Chọn từng phần hoặc trọn gói"
          className="mx-auto mb-3 max-w-[38rem] text-center max-md:[&_h2]:text-[1.65rem] md:mb-7 lg:mb-9"
        />
      }
    />
  )
}
