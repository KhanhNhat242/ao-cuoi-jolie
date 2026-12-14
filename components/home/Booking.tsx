import Image from 'next/image'
import { bookingPhoto } from '@/data/home'
import { BOOKING_ANCHOR, siteConfig } from '@/lib/site-config'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { PhoneIcon, ZaloIcon } from '@/components/ui/icons'
import { BookingForm } from './BookingForm'

/** Section 6 — Form đặt lịch tư vấn (F5). */
export function Booking() {
  return (
    <section id={BOOKING_ANCHOR} aria-labelledby="booking-title" className="relative overflow-hidden bg-cream py-18 md:py-20 lg:py-28">
      <div className="container-page grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
        {/* Cột trái: tiêu đề + ảnh */}
        <div className="lg:col-span-5">
          <SectionHeading
            id="booking-title"
            layout="left"
            title="Hẹn Jolie một buổi tư vấn riêng"
            lead="Để lại thông tin, Jolie sẽ gọi lại tư vấn concept, váy cưới và lịch chụp phù hợp với ngày vui của hai bạn."
            className="mb-0"
          />

          {/* Kênh nhanh, ngay dưới đoạn dẫn – thay cho thẻ nổi "Hoặc gọi ngay" */}
          <div className="mt-7 flex flex-wrap gap-3" data-reveal="up">
            <a href={siteConfig.phoneHref} className="btn btn-ghost flex-1 px-4 sm:flex-none">
              <PhoneIcon size={16} /> Gọi {siteConfig.phoneDisplay}
            </a>
            <a href={siteConfig.zaloHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1 px-4 sm:flex-none">
              <ZaloIcon size={20} /> Nhắn Zalo
            </a>
          </div>

          <div className="relative mt-10 hidden aspect-[5/4] overflow-hidden rounded-(--radius-card) bg-beige lg:block" data-reveal="up">
            <Image
              src={bookingPhoto.src}
              alt={bookingPhoto.alt}
              fill
              sizes="36vw"
              className="reveal-zoom object-cover object-[50%_30%]"
            />
          </div>
        </div>

        {/* Cột phải: form */}
        <div className="lg:col-span-7" data-reveal="up">
          <div data-avoid-fab className="rounded-[20px] border border-line bg-ivory p-5 shadow-soft-lg sm:p-8 lg:p-10 xl:p-12">
            <div className="mb-6 border-b border-line pb-5 md:mb-8">
              <div>
                <p className="font-serif text-[1.65rem] leading-tight text-ink md:text-3xl">Phiếu đăng ký tư vấn</p>
                <p className="mt-1 text-[0.85rem] text-muted">Chỉ 4 thông tin, mất chưa tới một&nbsp;phút.</p>
              </div>
            </div>
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  )
}
