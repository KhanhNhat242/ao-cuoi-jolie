import type { ReactNode } from 'react'
import { noOrphan } from '@/lib/typography'

type Props = {
  /** id của thẻ tiêu đề – dùng cho aria-labelledby của section. */
  id?: string
  title: string
  lead?: string
  /**
   * - `split`: tiêu đề trái, đoạn dẫn phải (desktop) – kiểu dàn trang tạp chí.
   * - `left`: tiêu đề và đoạn dẫn xếp chồng, căn trái.
   * - `center`: căn giữa chiều ngang (album — tiêu đề đứng trên thanh lọc căn giữa).
   */
  layout?: 'split' | 'left' | 'center'
  children?: ReactNode
  className?: string
}

/**
 * Tiêu đề section. Không dùng eyebrow lặp lại tiêu đề, không công thức "nửa sau in nghiêng"
 * (chỉ hero dùng chữ nghiêng nhấn). Khoảng cách tới nội dung do `className` quyết định.
 */
export function SectionHeading({
  id,
  title,
  lead,
  layout = 'split',
  children,
  className = 'mb-8 md:mb-10 lg:mb-14',
}: Props) {
  const split = layout === 'split'
  const wrap =
    layout === 'split'
      ? 'lg:grid lg:grid-cols-12 lg:items-end lg:gap-10'
      : layout === 'center'
        ? 'mx-auto max-w-[44rem] text-center [&>p]:mx-auto'
        : 'max-w-[38rem]'
  return (
    <div
      className={`${wrap} ${className}`}
      data-reveal="up"
    >
      <h2
        id={id}
        className={`font-serif text-[2.1rem] leading-[1.1] font-medium text-ink md:text-[2.6rem] lg:text-[3.1rem] ${
          split ? 'max-w-[34rem] lg:col-span-7' : ''
        }`}
      >
        {noOrphan(title)}
      </h2>
      {lead ? (
        <p
          className={`mt-4 max-w-[34rem] text-[0.95rem] leading-relaxed text-muted md:text-base ${
            split ? 'lg:col-span-5 lg:mt-0 lg:justify-self-end lg:pb-1.5' : ''
          }`}
        >
          {noOrphan(lead)}
        </p>
      ) : null}
      {children}
    </div>
  )
}
