'use client'

import Image from 'next/image'
import { useEffect, useRef, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import './tilted-card.css'

/*
  TiltedCard — chuyển từ React Bits "TiltedCard-JS-CSS" (https://reactbits.dev/components/tilted-card)
  sang TypeScript, không thêm thư viện. Thay đổi so với bản gốc để hợp dự án:
  - Ảnh dùng next/image (R4), mặt trước/sau nhận nội dung tuỳ ý.
  - Lật được điều khiển từ ngoài (`flipped` / `onFlip`); bấm vào nút/link bên trong không lật thẻ.
  - Bỏ tooltip theo chuột, intro, gyroscope (tránh hỏi quyền cảm biến trên iOS) — nhóm hiệu ứng vào
    hệ data-reveal có sẵn.
  - prefers-reduced-motion: không nghiêng, lật tức thì.
*/

const DRAG_THRESHOLD = 6
const INTERACTIVE = 'a, button, input, select, textarea, label, [role="button"]'

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

type SpringState = Record<'rx' | 'vrx' | 'ry' | 'vry' | 'lift' | 'vlift' | 'flip' | 'vflip' | 'press' | 'vpress', number>
type SpringKey = 'rx' | 'ry' | 'lift' | 'flip' | 'press'

/** Lò xo tắt dần (giữ nguyên công thức bản gốc). Trả về true nếu còn chuyển động. */
const step = (s: SpringState, key: SpringKey, target: number, omega: number, zeta: number, dt: number) => {
  const vk = `v${key}` as keyof SpringState
  const steps = Math.max(1, Math.ceil(dt / (1 / 240)))
  const h = dt / steps
  for (let i = 0; i < steps; i++) {
    s[vk] += (omega * omega * (target - s[key]) - 2 * zeta * omega * s[vk]) * h
    s[key] += s[vk] * h
  }
  const settled = Math.abs(target - s[key]) < 0.001 && Math.abs(s[vk]) < 0.01
  if (settled) {
    s[key] = target
    s[vk] = 0
  }
  return !settled
}

type CSSVars = CSSProperties & Record<`--${string}`, string | number>

export function TiltedCardLayer({
  depth = 20,
  className = '',
  children,
}: {
  depth?: number
  className?: string
  children: ReactNode
}) {
  return (
    <div className={`tilted-card__layer ${className}`.trim()} style={{ '--tc-depth': depth } as CSSVars}>
      {children}
    </div>
  )
}

type Props = {
  imageSrc: string
  altText: string
  /** `sizes` cho next/image. */
  sizes: string
  objectPosition?: string
  /** Các lớp nổi ở mặt trước (TiltedCardLayer). */
  children?: ReactNode
  backContent?: ReactNode
  flipped?: boolean
  /** Gọi khi người dùng bấm vào vùng trống của thẻ (không phải nút/link). */
  onFlip?: (next: boolean) => void
  rotateAmplitude?: number
  scaleOnHover?: number
  /** Bo góc, đơn vị rem hoặc px (chuỗi CSS). */
  radius?: string
  perspective?: number
  smoothness?: number
  glare?: number
  shadow?: number
  parallax?: number
  className?: string
}

export default function TiltedCard({
  imageSrc,
  altText,
  sizes,
  objectPosition,
  children,
  backContent,
  flipped = false,
  onFlip,
  rotateAmplitude = 12,
  scaleOnHover = 1.05,
  radius = '0.875rem',
  perspective = 800,
  smoothness = 0.6,
  glare = 0.5,
  shadow = 0.5,
  parallax = 1,
  className = '',
}: Props) {
  const figureRef = useRef<HTMLElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)
  const shadowRef = useRef<HTMLDivElement>(null)
  const wakeRef = useRef<(() => void) | null>(null)
  const draggedRef = useRef(false)

  const settings = {
    amplitude: clamp(rotateAmplitude, 0, 60),
    scale: Math.max(0.5, scaleOnHover),
    smoothness: clamp(smoothness, 0, 1),
    glare: clamp(glare, 0, 1),
    shadow: clamp(shadow, 0, 1),
    parallax: Math.max(0, parallax),
    flipped: Boolean(backContent) && flipped,
  }
  const settingsRef = useRef(settings)
  useEffect(() => {
    settingsRef.current = settings
    wakeRef.current?.()
  })

  useEffect(() => {
    const figure = figureRef.current
    const body = bodyRef.current
    if (!figure || !body) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const state: SpringState = { rx: 0, vrx: 0, ry: 0, vry: 0, lift: 0, vlift: 0, flip: 0, vflip: 0, press: 0, vpress: 0 }
    const pointer = { nx: 0, ny: 0, inside: false, mouse: false }
    const press = { active: false, x: 0, y: 0 }
    let focused = false
    let raf = 0
    let last = 0
    let visible = true

    const frame = (now: number) => {
      raf = 0
      const s = settingsRef.current
      const dt = clamp((now - last) / 1000 || 0, 0, 0.05)
      last = Math.max(last, now)
      let busy = false

      const amplitude = reduced ? 0 : s.amplitude
      const hovering = pointer.inside && pointer.mouse
      const touching = press.active && !pointer.mouse
      const following = hovering || touching
      const inputX = following ? pointer.nx : 0
      const inputY = following ? pointer.ny : 0

      const omega = 20 * Math.pow(0.2, s.smoothness)
      const zeta = 1 - 0.3 * s.smoothness
      const lifted = (hovering || touching || focused) && !reduced ? 1 : 0

      busy = step(state, 'rx', -inputY * amplitude, omega, zeta, dt) || busy
      busy = step(state, 'ry', inputX * amplitude, omega, zeta, dt) || busy
      busy = step(state, 'lift', lifted, omega, Math.max(zeta, 0.85), dt) || busy
      if (reduced) {
        state.flip = s.flipped ? 180 : 0
        state.vflip = 0
      } else {
        busy = step(state, 'flip', s.flipped ? 180 : 0, 9.5, 0.72, dt) || busy
      }
      busy = step(state, 'press', press.active && !draggedRef.current && !reduced ? 1 : 0, 26, 0.8, dt) || busy

      const active = lifted > 0 || state.lift > 0.01
      if (active !== figure.hasAttribute('data-active')) figure.toggleAttribute('data-active', active)
      const scale = 1 + (s.scale - 1) * state.lift - 0.02 * state.press
      const { rx, ry } = state
      const radX = (rx * Math.PI) / 180
      const radY = (ry * Math.PI) / 180
      body.style.transform = `rotateX(${rx.toFixed(3)}deg) rotateY(${(ry + state.flip).toFixed(3)}deg) scale(${scale.toFixed(4)})`
      body.style.setProperty('--tc-px', (Math.sin(radY) * s.parallax).toFixed(4))
      body.style.setProperty('--tc-py', (-Math.sin(radX) * s.parallax).toFixed(4))
      const reach = Math.max(amplitude, 1)
      body.style.setProperty('--tc-gx', `${(50 + (ry / reach) * 46).toFixed(2)}%`)
      body.style.setProperty('--tc-gy', `${(50 - (rx / reach) * 46).toFixed(2)}%`)
      const energy = Math.min(1, Math.hypot(rx, ry) / reach)
      body.style.setProperty('--tc-glare', (s.glare * Math.max(state.lift, energy)).toFixed(3))

      const shade = shadowRef.current
      if (shade) {
        const offsetX = -Math.sin(radY) * 22
        const offsetY = 12 + 16 * state.lift + Math.sin(radX) * 18
        const turn = Math.abs(Math.cos((state.flip * Math.PI) / 180))
        const spread = scale * (0.86 + 0.04 * state.lift)
        shade.style.transform = `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0) scale(${(spread * (0.2 + 0.8 * turn)).toFixed(4)}, ${spread.toFixed(4)})`
        shade.style.opacity = (s.shadow * (0.6 + 0.4 * state.lift)).toFixed(3)
      }

      if (busy && visible) raf = requestAnimationFrame(frame)
    }

    const wake = () => {
      if (raf || !visible) return
      last = performance.now()
      raf = requestAnimationFrame(frame)
    }
    wakeRef.current = wake

    const track = (e: PointerEvent) => {
      const r = figure.getBoundingClientRect()
      const w = Math.max(1, r.width)
      const h = Math.max(1, r.height)
      pointer.nx = clamp((e.clientX - r.left - w / 2) / (w / 2), -1, 1)
      pointer.ny = clamp((e.clientY - r.top - h / 2) / (h / 2), -1, 1)
    }
    const isMouse = (e: PointerEvent) => e.pointerType === 'mouse' || e.pointerType === 'pen'

    const onEnter = (e: PointerEvent) => {
      pointer.inside = true
      pointer.mouse = isMouse(e)
      track(e)
      wake()
    }
    const onMove = (e: PointerEvent) => {
      pointer.mouse = isMouse(e)
      if (!pointer.inside && pointer.mouse) pointer.inside = true
      track(e)
      if (press.active && Math.hypot(e.clientX - press.x, e.clientY - press.y) > DRAG_THRESHOLD) draggedRef.current = true
      wake()
    }
    const onLeave = () => {
      pointer.inside = false
      wake()
    }
    const onDown = (e: PointerEvent) => {
      press.active = true
      press.x = e.clientX
      press.y = e.clientY
      draggedRef.current = false
      pointer.mouse = isMouse(e)
      if (!pointer.mouse) {
        pointer.inside = true
        track(e)
      }
      wake()
    }
    const onUp = (e: PointerEvent) => {
      if (!press.active) return
      press.active = false
      if (!isMouse(e)) pointer.inside = false
      wake()
    }
    const onCancel = () => {
      press.active = false
      draggedRef.current = true
      pointer.inside = false
      wake()
    }
    const onFocusIn = (e: FocusEvent) => {
      focused = e.target instanceof Element && e.target.matches(':focus-visible')
      wake()
    }
    const onFocusOut = () => {
      focused = false
      wake()
    }

    figure.addEventListener('pointerenter', onEnter)
    figure.addEventListener('pointermove', onMove)
    figure.addEventListener('pointerleave', onLeave)
    figure.addEventListener('pointerdown', onDown)
    figure.addEventListener('focusin', onFocusIn)
    figure.addEventListener('focusout', onFocusOut)
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onCancel, { passive: true })

    const observer = new IntersectionObserver((entries) => {
      visible = entries.some((en) => en.isIntersecting)
      wake()
    })
    observer.observe(figure)
    wake()

    return () => {
      cancelAnimationFrame(raf)
      wakeRef.current = null
      observer.disconnect()
      figure.removeEventListener('pointerenter', onEnter)
      figure.removeEventListener('pointermove', onMove)
      figure.removeEventListener('pointerleave', onLeave)
      figure.removeEventListener('pointerdown', onDown)
      figure.removeEventListener('focusin', onFocusIn)
      figure.removeEventListener('focusout', onFocusOut)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onCancel)
    }
  }, [])

  const isFlipped = settings.flipped

  /** Bấm vào vùng trống của thẻ thì lật; bấm nút/link bên trong thì để nút tự xử lý. */
  const onClick = (e: MouseEvent<HTMLElement>) => {
    if (!backContent || !onFlip || draggedRef.current) return
    const target = e.target as Element
    if (target.closest(INTERACTIVE)) return
    onFlip(!isFlipped)
  }

  const bleed = Math.ceil(Math.sin((settings.amplitude * Math.PI) / 180) * 24 * settings.parallax) + 1

  return (
    <figure
      ref={figureRef}
      className={`tilted-card ${className}`.trim()}
      style={{ perspective: `${perspective}px` }}
      data-flipped={isFlipped ? '' : undefined}
      onClick={onClick}
    >
      <div ref={shadowRef} className="tilted-card__shadow" aria-hidden="true" style={{ '--tc-radius': radius } as CSSVars} />
      <div ref={bodyRef} className="tilted-card__body" style={{ '--tc-radius': radius } as CSSVars}>
        <div className="tilted-card__face tilted-card__front" aria-hidden={isFlipped} inert={isFlipped}>
          <div
            className="tilted-card__img"
            style={{ '--tc-depth': -24, inset: `-${bleed}px` } as CSSVars}
          >
            <Image
              src={imageSrc}
              alt={altText}
              fill
              sizes={sizes}
              draggable={false}
              className="object-cover"
              style={{ objectPosition }}
            />
          </div>
          {children}
          <span className="tilted-card__glare" aria-hidden="true" />
          <span className="tilted-card__edge" aria-hidden="true" />
        </div>
        {backContent && (
          <div className="tilted-card__face tilted-card__back" aria-hidden={!isFlipped} inert={!isFlipped}>
            {backContent}
            <span className="tilted-card__glare" aria-hidden="true" />
            <span className="tilted-card__edge" aria-hidden="true" />
          </div>
        )}
      </div>
    </figure>
  )
}
