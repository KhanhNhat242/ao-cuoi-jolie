'use client'

import { useCallback, useEffect, useState, type RefObject } from 'react'

/**
 * Section "ghim theo cuộn": section cao hơn màn hình, phần ruột `sticky`; tiến độ cuộn qua section
 * chia đều thành `n` bước. Trả về bước đang chọn, bước trước đó (để nhận biết hướng/độ nhảy)
 * và `goTo(i)` cuộn trang tới giữa bước i (tôn trọng prefers-reduced-motion).
 * Dùng cho carousel dịch vụ (F4) và váy cưới (F3).
 */
export function useScrollSteps(ref: RefObject<HTMLElement | null>, n: number) {
  const [{ active, prev }, setState] = useState({ active: 0, prev: 0 })

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const range = el.offsetHeight - window.innerHeight
      const p = range > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / range)) : 0
      const idx = Math.min(n - 1, Math.floor(p * n))
      setState((s) => (s.active === idx ? s : { active: idx, prev: s.active }))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    raf = requestAnimationFrame(update)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [ref, n])

  const goTo = useCallback(
    (i: number) => {
      const el = ref.current
      if (!el) return
      const idx = Math.min(n - 1, Math.max(0, i))
      const top = window.scrollY + el.getBoundingClientRect().top
      const range = el.offsetHeight - window.innerHeight
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: top + ((idx + 0.5) / n) * range, behavior: reduced ? 'auto' : 'smooth' })
    },
    [ref, n],
  )

  return { active, prev, goTo }
}
