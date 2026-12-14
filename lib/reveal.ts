import type { CSSProperties } from 'react'

/** Độ trễ cho hiệu ứng data-reveal (xem globals.css). */
export const revealDelay = (ms: number) => ({ '--reveal-delay': `${ms}ms` }) as CSSProperties

/** Độ trễ cho hiệu ứng hero (.hero-rise / .hero-zoom). */
export const heroDelay = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties
