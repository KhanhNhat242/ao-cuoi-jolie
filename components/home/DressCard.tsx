'use client'

import { useEffect, useRef, useState } from 'react'
import type { Dress } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import TiltedCard, { TiltedCardLayer } from '@/components/ui/TiltedCard'
import { ArrowLeftIcon } from '@/components/ui/icons'
import { ConsultButton } from './ConsultButton'

/**
 * Thẻ váy cưới (F3): nghiêng 3D theo con trỏ (TiltedCard), mặt trước hiện tên váy,
 * bấm vào thẻ thì lật sang mặt sau với thông tin chi tiết + "Tư vấn váy này". Không hiện giá (R2).
 */
export function DressCard({ dress }: { dress: Dress }) {
  const [flipped, setFlipped] = useState(false)
  const frontRef = useRef<HTMLButtonElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const mounted = useRef(false)

  // Chuyển focus sang mặt đang hiện để người dùng bàn phím không bị "lạc" vào mặt bị ẩn (inert).
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true
      return
    }
    ;(flipped ? backRef : frontRef).current?.focus({ preventScroll: true })
  }, [flipped])

  const detailsId = `dress-${dress.id}-details`

  return (
    <TiltedCard
      imageSrc={dress.photo.src}
      altText={dress.photo.alt}
      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 48vw, 92vw"
      objectPosition={dress.objectPosition}
      className="aspect-[3/4] w-full"
      rotateAmplitude={12}
      scaleOnHover={1.05}
      glare={0.5}
      shadow={0.35}
      flipped={flipped}
      onFlip={setFlipped}
      backContent={
        <div
          id={detailsId}
          className="flex h-full flex-col overflow-y-auto border border-line bg-cream p-4 md:p-5"
          style={{ borderRadius: 'inherit' }}
        >
          <div className="flex items-start justify-between gap-2">
            <p className="pt-1 text-[0.78rem] text-brown">{dress.types.join(' · ')}</p>
            <button
              ref={backRef}
              type="button"
              onClick={() => setFlipped(false)}
              aria-label={`Lật lại ảnh ${dress.name}`}
              className="-mt-2 -mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-brown-deep transition-colors duration-200 hover:bg-beige"
            >
              <ArrowLeftIcon size={18} />
            </button>
          </div>
          <h3 className="font-serif text-[1.3rem] leading-tight font-medium text-ink md:text-[1.4rem]">
            {noOrphan(dress.name)}
          </h3>
          <p className="mt-2 text-[0.82rem] leading-relaxed text-muted md:text-[0.88rem]">
            {noOrphan(dress.description)}
          </p>
          <p className="mt-2 text-[0.8rem] text-muted">Liên hệ để nhận báo giá</p>
          <div className="mt-auto pt-3">
            <ConsultButton
              service="vay-cuoi"
              dress={dress.name}
              className="btn btn-primary min-h-11 w-full px-3 text-[0.8rem] whitespace-nowrap md:text-[0.85rem]"
            >
              Tư vấn váy này
            </ConsultButton>
          </div>
        </div>
      }
    >
      <TiltedCardLayer depth={30}>
        <button
          ref={frontRef}
          type="button"
          onClick={() => setFlipped(true)}
          aria-expanded={flipped}
          aria-controls={detailsId}
          className="absolute inset-0 flex cursor-pointer flex-col justify-end bg-linear-to-t from-ink/75 via-ink/15 to-transparent p-4 text-left text-ivory md:p-5"
          style={{ borderRadius: 'inherit' }}
        >
          <span className="text-[0.78rem] text-ivory/85">{dress.types.join(' · ')}</span>
          <span className="mt-1 font-serif text-[1.35rem] leading-tight font-medium md:text-[1.5rem]">
            {noOrphan(dress.name)}
          </span>
          <span className="mt-2 text-[0.78rem] whitespace-nowrap text-ivory/85">Bấm để xem chi tiết</span>
        </button>
      </TiltedCardLayer>
    </TiltedCard>
  )
}
