import Image from 'next/image'
import { about, albumItems } from '@/data/home'
import { BOOKING_ANCHOR } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'
import { ArrowRightIcon } from '@/components/ui/icons'

/** Hai ảnh cùng một cô dâu: ảnh lớn phía sau, ảnh nhỏ đè lệch phía trước (giữ màu gốc, nổi bồng bềnh). */
const backPhoto = albumItems.find((a) => a.id === 'hq-08')!
// Ảnh gốc thấy trọn khuôn mặt cô dâu (vay-cuoi.jpg bị cắt mặt ngay từ ảnh gốc nên không dùng ở đây).
const frontPhoto = {
  src: '/images/dresses/vay-kn011.jpg',
  alt: 'Cô dâu nâng khăn voan trong mẫu váy cúp ngực ren, chân váy lụa xếp ly',
}

/**
 * Section 2 — Giới thiệu & USP, bố cục tạp chí: cụm 2 ảnh xếp lớp bên trái,
 * cột chữ bên phải giữa hai đường kẻ mảnh. Không số liệu, không đánh giá giả (R2).
 */
export function About() {
  return (
    <section id="gioi-thieu" aria-labelledby="about-title" className="overflow-hidden bg-cream py-16 md:py-20 lg:py-28">
      <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-14 xl:gap-20">
        {/* Cụm ảnh */}
        <div className="relative aspect-[10/9] lg:col-span-6 lg:aspect-[11/10]" data-reveal="up">
          <figure className="float-water absolute inset-y-0 left-0 w-[60%] overflow-hidden rounded-(--radius-card) bg-beige">
            <Image
              src={backPhoto.src}
              alt={backPhoto.alt}
              fill
              sizes="(min-width: 1024px) 28vw, 60vw"
              className="reveal-zoom object-cover object-[50%_30%]"
            />
          </figure>
          <figure className="float-water float-water-alt absolute top-[16%] bottom-[8%] left-[42%] w-[50%] overflow-hidden rounded-(--radius-card) bg-beige shadow-soft-lg ring-4 ring-cream md:ring-[6px]">
            <Image
              src={frontPhoto.src}
              alt={frontPhoto.alt}
              fill
              sizes="(min-width: 1024px) 24vw, 50vw"
              className="reveal-zoom object-cover object-[50%_12%]"
            />
          </figure>
        </div>

        {/* Cột chữ giữa hai đường kẻ */}
        {/* Cột chữ ngắn (~2/3 chiều cao cụm ảnh) theo bản thiết kế: tiêu đề, kẻ mảnh, một đoạn, link */}
        <div className="border-y border-line py-8 md:py-10 lg:col-span-6 lg:py-10" data-reveal="up">
          <h2
            id="about-title"
            className="font-serif text-[clamp(1.9rem,7.6vw,2.6rem)] leading-[1.15] font-light tracking-[0.01em] text-ink uppercase md:text-[2.6rem] lg:text-[clamp(2.2rem,2.8vw,3rem)]"
          >
            <span className="block">Chăm chút trọn vẹn</span>
            <span className="block">{noOrphan('ngày vui của hai bạn')}</span>
          </h2>
          <span aria-hidden className="mt-6 block h-px w-full bg-line md:mt-7" />
          <p className="mt-6 max-w-[34rem] text-[0.95rem] leading-[1.75] text-muted md:mt-7">{noOrphan(about.intro)}</p>

          <a
            href={`#${BOOKING_ANCHOR}`}
            className="group mt-7 inline-flex min-h-11 items-center gap-2 border-b border-ink/40 text-[0.9rem] text-ink transition-colors duration-300 hover:border-brown hover:text-brown"
          >
            Đặt lịch tư vấn với Jolie
            <ArrowRightIcon size={15} className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  )
}
