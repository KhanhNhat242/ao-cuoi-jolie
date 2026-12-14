'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { CONCEPTS, LOCATIONS, type AlbumItem, type Concept, type Location } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, ExpandIcon } from '@/components/ui/icons'

const ALL = 'Tất cả'
/** 7 ảnh + 1 ô tiêu đề = đúng 2 module → lưới kín, không lỗ. */
const INITIAL_COUNT = 7

type Props = { items: AlbumItem[] }

/* ------------------------------------------------------------------ */
/* Editorial Grid / Magazine — xếp ô theo module để lưới luôn kín      */
/* ------------------------------------------------------------------ */

type Tile = { kind: 'title' } | { kind: 'photo'; item: AlbumItem }
type Placed = { tile: Tile; col: number; row: number; w: number; h: number }
type Slot = { col: number; row: number; w: number; h: number; size: 'big' | 'small' | 'wide' }

/** 4 cột (≥768px): module 2 hàng, luân phiên trái/phải cho cảm giác bất đối xứng. */
const MODULES_4: Slot[][] = [
  [
    { col: 1, row: 0, w: 2, h: 2, size: 'big' },
    { col: 3, row: 0, w: 1, h: 1, size: 'small' },
    { col: 4, row: 0, w: 1, h: 1, size: 'small' },
    { col: 3, row: 1, w: 2, h: 1, size: 'wide' },
  ],
  [
    { col: 1, row: 0, w: 1, h: 1, size: 'small' },
    { col: 2, row: 0, w: 1, h: 1, size: 'small' },
    { col: 3, row: 0, w: 2, h: 2, size: 'big' },
    { col: 1, row: 1, w: 2, h: 1, size: 'wide' },
  ],
]

/** 2 cột (mobile): module 4 hàng. */
const MODULES_2: Slot[][] = [
  [
    { col: 1, row: 0, w: 2, h: 2, size: 'big' },
    { col: 1, row: 2, w: 1, h: 1, size: 'small' },
    { col: 2, row: 2, w: 1, h: 1, size: 'small' },
    { col: 1, row: 3, w: 2, h: 1, size: 'wide' },
  ],
]

function layoutTiles(photos: AlbumItem[], cols: 2 | 4): Placed[] {
  const queue = [...photos]
  // Ô ngang ưu tiên ảnh ngang, ô khác ưu tiên ảnh dọc (nhìn trước 4 ảnh).
  const takePhoto = (preferLandscape: boolean): Tile | null => {
    if (!queue.length) return null
    const j = queue.slice(0, 4).findIndex((p) => p.width > p.height === preferLandscape)
    return { kind: 'photo', item: queue.splice(j >= 0 ? j : 0, 1)[0] }
  }

  const modules = cols === 4 ? MODULES_4 : MODULES_2
  const rowsPerModule = cols === 4 ? 2 : 4
  const placed: Placed[] = []
  let titleUsed = false
  let row = 1
  let m = 0

  // Mỗi module cần 4 ô; module đầu đặt ô tiêu đề serif vào ô nhỏ đầu tiên.
  while (queue.length + (titleUsed ? 0 : 1) >= 4) {
    for (const slot of modules[m % modules.length]) {
      let tile: Tile | null
      if (!titleUsed && slot.size === 'small') {
        tile = { kind: 'title' }
        titleUsed = true
      } else {
        tile = takePhoto(slot.size === 'wide')
      }
      if (tile) placed.push({ tile, col: slot.col, row: row + slot.row, w: slot.w, h: slot.h })
    }
    row += rowsPerModule
    m++
  }

  // Phần dư (< 4 ô): chia đều để kín bề ngang.
  const rest: Tile[] = []
  if (!titleUsed) rest.push({ kind: 'title' })
  while (queue.length) rest.push(takePhoto(false)!)
  const spans: Record<number, number[]> =
    cols === 4 ? { 1: [4], 2: [2, 2], 3: [2, 1, 1] } : { 1: [2], 2: [1, 1], 3: [1, 1, 2] }
  let col = 1
  ;(spans[rest.length] ?? []).forEach((w, i) => {
    if (col > cols) {
      col = 1
      row++
    }
    placed.push({ tile: rest[i], col, row, w, h: 1 })
    col += w
  })

  return placed
}

/* Số cột theo breakpoint – khớp md (768) của Tailwind. */
const MQ = '(min-width: 768px)'
function subscribeColumns(cb: () => void) {
  const mq = window.matchMedia(MQ)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const getColumns = (): 2 | 4 => (window.matchMedia(MQ).matches ? 4 : 2)
const getServerColumns = (): 2 | 4 => 4

/* ------------------------------------------------------------------ */

export function AlbumGallery({ items }: Props) {
  const [concept, setConcept] = useState<Concept | typeof ALL>(ALL)
  const [location, setLocation] = useState<Location | typeof ALL>(ALL)
  const [expanded, setExpanded] = useState(false)
  const [active, setActive] = useState<number | null>(null)

  const filtered = useMemo(
    () =>
      items.filter(
        (it) => (concept === ALL || it.concept === concept) && (location === ALL || it.location === location),
      ),
    [items, concept, location],
  )
  const isFiltering = concept !== ALL || location !== ALL
  const visible = expanded || isFiltering ? filtered : filtered.slice(0, INITIAL_COUNT)
  const hiddenCount = filtered.length - visible.length
  const cols = useSyncExternalStore(subscribeColumns, getColumns, getServerColumns)
  const placed = useMemo(() => layoutTiles(visible, cols), [visible, cols])
  // Thứ tự xem trong lightbox = thứ tự hiển thị trên lưới.
  const order = useMemo(() => placed.flatMap((p) => (p.tile.kind === 'photo' ? [p.tile.item] : [])), [placed])
  const filterKey = `${concept}|${location}|${expanded}`

  const label =
    concept === ALL && location === ALL
      ? 'Tất cả concept'
      : [concept !== ALL ? concept : null, location !== ALL ? location : null].filter(Boolean).join(' · ')

  return (
    <div>
      {/* Bộ lọc kép concept × địa điểm */}
      <div className="flex flex-col gap-4 sm:gap-3" data-reveal="up">
        <FilterRow
          label="Concept"
          options={[ALL, ...CONCEPTS]}
          value={concept}
          onChange={(v) => setConcept(v as Concept | typeof ALL)}
        />
        <FilterRow
          label="Địa điểm"
          options={[ALL, ...LOCATIONS]}
          value={location}
          onChange={(v) => setLocation(v as Location | typeof ALL)}
        />
      </div>

      <p className="sr-only" aria-live="polite">
        {filtered.length} khung hình
      </p>

      {filtered.length === 0 ? (
        <div className="card fade-in mx-auto mt-10 max-w-md px-6 py-12 text-center">
          <p className="font-serif text-2xl text-ink">Chưa có album phù hợp</p>
          <p className="mt-2 text-sm text-muted">Bạn thử chọn concept hoặc địa điểm khác&nbsp;nhé.</p>
          <button
            type="button"
            className="btn btn-ghost mt-6"
            onClick={() => {
              setConcept(ALL)
              setLocation(ALL)
            }}
          >
            Xem tất cả
          </button>
        </div>
      ) : (
        <div className="@container mt-8 lg:mt-10">
          <ul
            key={filterKey}
            className="grid gap-(--g) [--g:0.75rem] md:[--g:1.25rem] lg:[--g:1.75rem]"
            style={
              {
                '--cols': cols,
                gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
                // Hàng cao = 1.22 × bề rộng cột → ô nhỏ dọc 4:5, ô ngang ~1.7:1, ô lớn gần vuông.
                gridAutoRows: 'calc((100cqw - (var(--cols) - 1) * var(--g)) / var(--cols) * 1.22)',
              } as CSSProperties
            }
          >
            {placed.map((p, i) => (
              <li
                key={p.tile.kind === 'title' ? 'title' : p.tile.item.id}
                className="tile-in min-h-0"
                style={
                  {
                    gridColumn: `${p.col} / span ${p.w}`,
                    gridRow: `${p.row} / span ${p.h}`,
                    '--d': `${Math.min(i, 10) * 60}ms`,
                  } as CSSProperties
                }
              >
                {p.tile.kind === 'title' ? (
                  <TitleTile label={label} count={filtered.length} />
                ) : (
                  <PhotoTile
                    item={p.tile.item}
                    big={p.w === 2 && p.h === 2}
                    wide={p.w > p.h}
                    onOpen={() => setActive(order.indexOf((p.tile as { item: AlbumItem }).item))}
                  />
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {hiddenCount > 0 || (expanded && !isFiltering) ? (
        <div className="mt-8 text-center md:mt-10">
          <button type="button" className="btn btn-ghost" onClick={() => setExpanded((v) => !v)}>
            {expanded ? 'Thu gọn album' : `Xem toàn bộ album (+${hiddenCount})`}
          </button>
        </div>
      ) : null}

      {active !== null ? (
        <Lightbox items={order} index={active} onIndex={setActive} onClose={() => setActive(null)} />
      ) : null}
    </div>
  )
}

/** Ô tiêu đề serif xen giữa ảnh (Editorial). Nền beige → chữ ink (quy tắc tương phản). */
function TitleTile({ label, count }: { label: string; count: number }) {
  return (
    <div className="flex h-full flex-col justify-end overflow-hidden rounded-(--radius-card) bg-beige p-4 md:p-5 lg:p-7">
      <div>
        <p
          key={label}
          className="fade-in font-serif text-[1.45rem] leading-[1.08] text-ink italic md:text-[1.7rem] lg:text-[2.3rem]"
        >
          {noOrphan(label)}
        </p>
        <p className="mt-2 text-[0.8rem] text-ink md:mt-3 md:text-[0.88rem]">{count} khung hình</p>
      </div>
    </div>
  )
}

function PhotoTile({ item, big, wide, onOpen }: { item: AlbumItem; big: boolean; wide: boolean; onOpen: () => void }) {
  // Ô ngang chứa ảnh dọc: lấy điểm cắt cao hơn để không mất đầu nhân vật.
  const focus = wide && item.height > item.width ? '50% 18%' : '50% 32%'
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block size-full overflow-hidden rounded-(--radius-card) border border-line bg-beige text-left shadow-soft transition-shadow duration-300 ease-(--ease-soft) hover:shadow-soft-lg"
      aria-label={`Xem lớn: ${item.alt}`}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={big ? '(min-width: 768px) 48vw, 96vw' : '(min-width: 768px) 24vw, 48vw'}
        style={{ objectPosition: focus }}
        className="object-cover transition-transform duration-[1.4s] ease-(--ease-soft) group-hover:scale-[1.04] motion-reduce:transition-none"
      />
      <span className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/65 via-ink/0 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" />
      <span className="pointer-events-none absolute inset-x-3 bottom-3 flex translate-y-2 items-end justify-between gap-2 opacity-0 transition-all duration-300 ease-(--ease-soft) group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        <span className="flex flex-col text-[0.8rem] leading-snug whitespace-nowrap text-ivory">
          <span>{item.concept}</span>
          <span className="text-ivory/80">{item.location}</span>
        </span>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-ivory/90 text-brown-deep">
          <ExpandIcon size={14} />
        </span>
      </span>
    </button>
  )
}

function FilterRow({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: readonly string[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <div
      role="group"
      aria-label={`Lọc theo ${label}`}
      className="flex w-full flex-col gap-2 sm:flex-row sm:items-center"
    >
      <span className="text-[0.85rem] text-muted sm:w-20 sm:shrink-0">{label}</span>
      {/* Mobile: 1 hàng cuộn ngang (không rớt chip lẻ); từ sm: căn giữa */}
      <div className="-mx-4 flex max-w-[calc(100%+2rem)] snap-x gap-2 overflow-x-auto px-4 py-1.5 [scrollbar-width:none] sm:mx-0 sm:max-w-none sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            aria-pressed={opt === value}
            onClick={() => onChange(opt)}
            className="chip shrink-0 snap-start"
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: AlbumItem[]
  index: number
  onIndex: (i: number) => void
  onClose: () => void
}) {
  const item = items[index]
  const closeRef = useRef<HTMLButtonElement>(null)
  const touchX = useRef<number | null>(null)

  const go = useCallback(
    (delta: number) => onIndex((index + delta + items.length) % items.length),
    [index, items.length, onIndex],
  )

  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prevOverflow
      prevFocus?.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') go(1)
      else if (e.key === 'ArrowLeft') go(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [go, onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Ảnh ${index + 1} / ${items.length}`}
      className="fade-in fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-sm"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-ivory md:px-8 md:py-5">
        <p className="text-[0.85rem]">
          {item.concept} · {item.location}
          <span className="ml-3 text-ivory/70">
            {index + 1} / {items.length}
          </span>
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="flex size-11 items-center justify-center rounded-full border border-ivory/30 transition-[background-color,transform] duration-200 hover:bg-ivory/10 active:scale-95"
        >
          <CloseIcon />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-6 md:px-24"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <Image
          key={item.id}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          sizes="100vw"
          loading="eager"
          className="lightbox-fade max-h-full w-auto rounded-lg object-contain shadow-soft-lg"
          style={{ maxHeight: 'calc(100svh - 8rem)' }}
        />
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Ảnh trước"
          className="absolute top-1/2 left-3 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-[background-color,transform] duration-200 hover:bg-ivory/10 active:scale-95 md:left-8 md:flex"
        >
          <ArrowLeftIcon />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Ảnh sau"
          className="absolute top-1/2 right-3 hidden size-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/30 text-ivory transition-[background-color,transform] duration-200 hover:bg-ivory/10 active:scale-95 md:right-8 md:flex"
        >
          <ArrowRightIcon />
        </button>
      </div>
      <p className="pb-5 text-center text-[0.75rem] text-ivory/70 md:hidden">Vuốt ngang để xem ảnh khác</p>
    </div>
  )
}
