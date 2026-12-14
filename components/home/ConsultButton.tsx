'use client'

import type { ReactNode } from 'react'
import { PREFILL_EVENT, type PrefillDetail } from '@/lib/booking'
import { BOOKING_ANCHOR, type ServiceId } from '@/lib/site-config'

type Props = {
  service: ServiceId
  dress?: string
  className?: string
  children: ReactNode
}

/** Cuộn mượt tới form đặt lịch và chọn sẵn dịch vụ (+ mẫu váy). */
export function ConsultButton({ service, dress, className = '', children }: Props) {
  return (
    <a
      href={`#${BOOKING_ANCHOR}`}
      className={className}
      onClick={() => {
        window.dispatchEvent(new CustomEvent<PrefillDetail>(PREFILL_EVENT, { detail: { service, dress } }))
      }}
    >
      {children}
    </a>
  )
}
