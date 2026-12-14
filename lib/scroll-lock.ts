/**
 * Khoá cuộn trang khi mở modal (lightbox album, bộ sưu tập ảnh…).
 * `overflow: hidden` thôi không đủ trên iOS Safari, nên cố định body tại vị trí đang cuộn,
 * bù độ rộng thanh cuộn để trang không bị giật ngang, và trả lại đúng vị trí khi mở khoá.
 * Có đếm số lần khoá để nhiều modal lồng nhau không mở khoá sớm.
 */
let locks = 0
let saved: { scrollY: number; html: string; body: string } | null = null

export function lockScroll(): () => void {
  if (typeof window === 'undefined') return () => {}
  if (locks++ === 0) {
    const html = document.documentElement
    const body = document.body
    const scrollY = window.scrollY
    const scrollbar = window.innerWidth - html.clientWidth
    saved = { scrollY, html: html.style.cssText, body: body.style.cssText }

    html.style.overflow = 'hidden'
    // Tắt smooth scroll để lúc trả vị trí không bị trượt.
    html.style.scrollBehavior = 'auto'
    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`
  }

  let released = false
  return () => {
    if (released) return
    released = true
    if (--locks > 0 || !saved) return
    const { scrollY, html, body } = saved
    saved = null
    document.body.style.cssText = body
    window.scrollTo(0, scrollY)
    document.documentElement.style.cssText = html
  }
}
