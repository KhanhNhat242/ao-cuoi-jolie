/** Micro-interaction bằng Web Animations API – luôn tôn trọng prefers-reduced-motion. */

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Rung nhẹ 1 lần – báo ô nhập liệu bị lỗi. */
export function shake(el: Element | null) {
  if (!el || reduced()) return
  el.animate(
    [
      { transform: 'translateX(0)' },
      { transform: 'translateX(-4px)' },
      { transform: 'translateX(4px)' },
      { transform: 'translateX(-3px)' },
      { transform: 'translateX(0)' },
    ],
    { duration: 300, easing: 'ease-in-out' },
  )
}

/** Vòng sáng beige lan ra – báo ô vừa được "chọn sẵn" (chờ cuộn tới form xong). */
export function glow(el: Element | null, delay = 450) {
  if (!el || reduced()) return
  el.animate(
    [
      { boxShadow: '0 0 0 0 var(--color-beige)' },
      { boxShadow: '0 0 0 7px var(--color-beige)', offset: 0.3 },
      { boxShadow: '0 0 0 0 transparent' },
    ],
    { duration: 1400, delay, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  )
}
