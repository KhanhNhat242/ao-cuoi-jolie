'use client'

import Image from 'next/image'
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore, type CSSProperties } from 'react'
import { CONCEPTS, LOCATIONS, type AlbumItem, type Concept, type Location } from '@/data/home'
import { noOrphan } from '@/lib/typography'
import { lockScroll } from '@/lib/scroll-lock'
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, ExpandIcon } from '@/components/ui/icons'

const ALL = 'Tất cả'
/** Một trang collage = 9 ảnh. Nhiều hơn thì hiện nút "Xem thêm". */
const PAGE_SIZE = 9

type Props = { items: AlbumItem[] }

/* ------------------------------------------------------------------ */
/* Editorial Grid — collage bất đối xứng trên lưới 24 × 24 ô (≥768px)   */
/* ------------------------------------------------------------------ */

const GRID = 24
/** Chiều cao 1 hàng = 0.65 × bề rộng 1 cột → khung tổng ~3:2 như bản thiết kế. */
const ROW_RATIO = 0.65

type Rect = { c: number; cs: number; r: number; rs: number }
type Placed = Rect & { item: AlbumItem }
type Page = { photos: Placed[]; title?: Rect; count?: Rect }

/** 9 ô ảnh của trang collage, theo bố cục bản thiết kế (cột trái có tiêu đề, 2 ảnh lớn ở giữa). */
const SLOTS: Record<string, Rect> = {
  bigLeft: { c: 6, cs: 7, r: 3, rs: 15 },
  bigCenter: { c: 13, cs: 6, r: 8, rs: 16 },
  left: { c: 1, cs: 5, r: 10, rs: 8 },
  rightTop: { c: 19, cs: 6, r: 8, rs: 8 },
  bottomMid: { c: 8, cs: 5, r: 19, rs: 6 },
  topMid: { c: 13, cs: 5, r: 1, rs: 7 },
  rightBottom: { c: 19, cs: 6, r: 16, rs: 8 },
  bottomLeft: { c: 2, cs: 6, r: 19, rs: 5 },
  topRight: { c: 18, cs: 5, r: 2, rs: 6 },
}
/** Thứ tự giữ ô khi ít ảnh hơn 9 (ô cuối danh sách bỏ trước) — bố cục vẫn cân. */
const PRIORITY = Object.keys(SLOTS)
const TITLE_RECT: Rect = { c: 1, cs: 5, r: 6, rs: 4 }
const COUNT_RECT: Rect = { c: 19, cs: 6, r: 24, rs: 1 }

const isWideSlot = (s: Rect) => s.cs > s.rs * ROW_RATIO
const mirror = (s: Rect): Rect => ({ ...s, c: GRID + 2 - s.c - s.cs })

/** Dời trang lên để không có hàng trống phía trên khi một số ô bị bỏ. */
function trimTop(page: Page): Page {
  const rects = [...page.photos, page.title, page.count].filter(Boolean) as Rect[]
  const top = Math.min(...rects.map((r) => r.r))
  if (top <= 1) return page
  const up = <T extends Rect>(r: T): T => ({ ...r, r: r.r - top + 1 })
  return {
    photos: page.photos.map(up),
    title: page.title && up(page.title),
    count: page.count && up(page.count),
  }
}

function layoutPage(photos: AlbumItem[], first: boolean, flip: boolean): Page {
  const queue = [...photos]
  // Ô ngang ưu tiên ảnh ngang, ô dọc ưu tiên ảnh dọc (nhìn trước 4 ảnh).
  const take = (wide: boolean) => {
    const j = queue.slice(0, 4).findIndex((p) => p.width > p.height === wide)
    return queue.splice(j >= 0 ? j : 0, 1)[0]
  }
  const place = (s: Rect) => (flip ? mirror(s) : s)

  // Ít ảnh (≤ 4): tiêu đề bên trái, ảnh dọc xếp một hàng, căn giữa phần còn lại.
  if (photos.length <= 4) {
    const n = photos.length
    const span = n === 1 ? 10 : Math.floor(18 / n)
    const start = 7 + Math.floor((18 - span * n) / 2)
    const rows = Math.round((span * 4) / 3 / ROW_RATIO)
    return {
      photos: photos.map((item, i) => ({ item, c: start + i * span, cs: span, r: 1, rs: rows })),
      title: first ? { c: 1, cs: 6, r: 1, rs: rows } : undefined,
    }
  }

  const slots = PRIORITY.slice(0, photos.length).map((k) => SLOTS[k])
  return trimTop({
    photos: slots.map((s) => ({ ...place(s), item: take(isWideSlot(s)) })),
    title: first ? place(TITLE_RECT) : undefined,
    count: first ? place(COUNT_RECT) : undefined,
  })
}

/* Số cột theo breakpoint – khớp md (768) của Tailwind. */
const MQ = '(min-width: 768px)'
function subscribeDesktop(cb: () => void) {
  const mq = window.matchMedia(MQ)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const getDesktop = () => window.matchMedia(MQ).matches
const getServerDesktop = () => true

/* ------------------------------------------------------------------ */

export function AlbumGallery({ items }: Props) {
  const [concept, setConcept] = useState<Concept | typeof ALL>(ALL)
  const [location, setLocation] = useState<Location | typeof ALL>(ALL)
  const [pages, setPages] = useState(1)
  const [active, setActive] = useState<number | null>(null)

  const filtered = useMemo(
    () =>
      items.filter(
        (it) => (concept === ALL || it.concept === concept) && (location === ALL || it.location === location),
      ),
    [items, concept, location],
  )
  const visible = filtered.slice(0, pages * PAGE_SIZE)
  const hiddenCount = filtered.length - visible.length
  const desktop = useSyncExternalStore(subscribeDesktop, getDesktop, getServerDesktop)

  const chunks = useMemo(() => {
    const out: AlbumItem[][] = []
    for (let i = 0; i < visible.length; i += PAGE_SIZE) out.push(visible.slice(i, i + PAGE_SIZE))
    return out
  }, [visible])
  const layouts = useMemo(
    () => (desktop ? chunks.map((c, i) => layoutPage(c, i === 0, i % 2 === 1)) : null),
    [chunks, desktop],
  )
  // Thứ tự xem trong lightbox = thứ tự hiển thị.
  const order = useMemo(
    () => (layouts ? layouts.flatMap((p) => p.photos.map((x) => x.item)) : visible),
    [layouts, visible],
  )
  const filterKey = `${concept}|${location}`

  const label =
    concept === ALL && location === ALL
      ? 'Tất cả concept'
      : [concept !== ALL ? concept : null, location !== ALL ? location : null].filter(Boolean).join(' · ')
  const countText = `${filtered.length} khung hình`
  const open = (item: AlbumItem) => setActive(order.indexOf(item))

  const barRef = useRef<HTMLDivElement>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  /** Đổi bộ lọc: về trang 1; nếu thanh lọc đang dính và lưới đã cuộn qua, đưa đầu lưới về ngay dưới thanh. */
  const pick = (apply: () => void) => {
    apply()
    setPages(1)
    const bar = barRef.current?.getBoundingClientRect()
    const grid = gridRef.current?.getBoundingClientRect()
    if (bar && grid && grid.top < bar.bottom) {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: window.scrollY + grid.top - bar.bottom - 16, behavior: reduced ? 'auto' : 'smooth' })
    }
  }

  return (
    <div>
      {/* Thanh lọc duy nhất 6 tab (3 concept | 3 địa điểm), dính dưới header khi cuộn trong album */}
      <div
        ref={barRef}
        className="sticky top-[calc(var(--header-h)+0.75rem)] z-30 flex justify-center"
        data-reveal="up"
      >
        <div
          role="group"
          aria-label="Lọc album theo concept và địa điểm"
          className="max-w-full overflow-x-auto rounded-full border border-line bg-ivory/90 shadow-soft backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <div className="flex w-max items-center gap-1.5 p-1.5">
            <FilterTab
              label={ALL}
              active={concept === ALL && location === ALL}
              onClick={() =>
                pick(() => {
                  setConcept(ALL)
                  setLocation(ALL)
                })
              }
            />
            <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-line" />
            {CONCEPTS.map((opt) => (
              <FilterTab key={opt} label={opt} active={concept === opt} onClick={() => pick(() => setConcept(concept === opt ? ALL : opt))} />
            ))}
            <span aria-hidden className="mx-1 h-6 w-px shrink-0 bg-line" />
            {LOCATIONS.map((opt) => (
              <FilterTab key={opt} label={opt} active={location === opt} onClick={() => pick(() => setLocation(location === opt ? ALL : opt))} />
            ))}
          </div>
        </div>
      </div>

      <p className="sr-only" aria-live="polite">
        {countText}
      </p>

      <div ref={gridRef}>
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
              setPages(1)
            }}
          >
            Xem tất cả
          </button>
        </div>
      ) : layouts ? (
        /* Desktop / tablet: collage */
        <div key={filterKey} className="@container mt-10 lg:mt-14">
          {layouts.map((page, pi) => (
            <ul
              key={pi}
              className="-m-(--h) grid [--g:0.75rem] [--h:calc(var(--g)/2)] not-first:mt-[calc(var(--g)*2)] lg:[--g:1rem] xl:[--g:1.25rem]"
              style={{
                gridTemplateColumns: `repeat(${GRID}, minmax(0, 1fr))`,
                gridAutoRows: `calc((100cqw + var(--g)) / ${GRID} * ${ROW_RATIO})`,
              }}
            >
              {page.title ? (
                <li className="tile-in flex min-h-0 flex-col justify-end p-(--h)" style={rectStyle(page.title, 0)}>
                  <p
                    key={label}
                    className="fade-in font-serif text-[1.6rem] leading-[1.05] text-ink italic lg:text-[2.2rem] xl:text-[2.6rem]"
                  >
                    {noOrphan(label)}
                  </p>
                  {!page.count ? <p className="mt-2 text-[0.85rem] text-brown">{countText}</p> : null}
                </li>
              ) : null}
              {page.photos.map((p, i) => (
                <li key={p.item.id} className="tile-in min-h-0 p-(--h)" style={rectStyle(p, i + 1)}>
                  <PhotoTile
                    item={p.item}
                    wide={isWideSlot(p)}
                    sizes={`${Math.ceil((p.cs / GRID) * 100)}vw`}
                    onOpen={() => open(p.item)}
                  />
                </li>
              ))}
              {page.count ? (
                <li
                  className="tile-in flex min-h-0 items-end justify-end p-(--h)"
                  style={rectStyle(page.count, page.photos.length + 1)}
                >
                  <p className="text-[0.85rem] whitespace-nowrap text-brown lg:text-[0.95rem]">{countText}</p>
                </li>
              ) : null}
            </ul>
          ))}
        </div>
      ) : (
        /* Mobile: lưới 2 cột, cứ 3 ảnh có 1 ảnh ngang tràn 2 cột — không lỗ ở mọi số lượng */
        <div key={filterKey} className="mt-8">
          <div className="mb-4 flex items-baseline justify-between gap-3">
            <p className="font-serif text-[1.45rem] leading-tight text-ink italic">{noOrphan(label)}</p>
            <p className="text-[0.8rem] whitespace-nowrap text-brown">{countText}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3">
            {visible.map((item, i) => {
              const wide = i % 3 === 0 || (i % 3 === 1 && i === visible.length - 1)
              return (
                <li
                  key={item.id}
                  className={`tile-in ${wide ? 'col-span-2 aspect-[4/3]' : 'aspect-[3/4]'}`}
                  style={{ '--d': `${Math.min(i % PAGE_SIZE, 8) * 60}ms` } as CSSProperties}
                >
                  <PhotoTile item={item} wide={wide} sizes={wide ? '92vw' : '46vw'} onOpen={() => open(item)} />
                </li>
              )
            })}
          </ul>
        </div>
      )}
      </div>

      {hiddenCount > 0 || pages > 1 ? (
        <div className="mt-10 flex flex-wrap justify-center gap-3 md:mt-12">
          {hiddenCount > 0 ? (
            <button type="button" className="btn btn-ghost" onClick={() => setPages((n) => n + 1)}>
              Xem thêm ({hiddenCount} ảnh)
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => {
                setPages(1)
                document.getElementById('album')?.scrollIntoView({ block: 'start' })
              }}
            >
              Thu gọn album
            </button>
          )}
        </div>
      ) : null}

      {active !== null ? (
        <Lightbox items={order} index={active} onIndex={setActive} onClose={() => setActive(null)} />
      ) : null}
    </div>
  )
}

function rectStyle(r: Rect, i: number): CSSProperties {
  return {
    gridColumn: `${r.c} / span ${r.cs}`,
    gridRow: `${r.r} / span ${r.rs}`,
    '--d': `${Math.min(i, 10) * 60}ms`,
  } as CSSProperties
}

function PhotoTile({
  item,
  wide,
  sizes,
  onOpen,
}: {
  item: AlbumItem
  wide: boolean
  sizes: string
  onOpen: () => void
}) {
  // Ô ngang chứa ảnh dọc: lấy điểm cắt cao hơn để không mất đầu nhân vật.
  const focus = wide && item.height > item.width ? '50% 22%' : '50% 32%'
  return (
    <button
      type="button"
      onClick={onOpen}
      className="group relative block size-full overflow-hidden rounded-(--radius-card) bg-beige text-left shadow-soft transition-shadow duration-300 ease-(--ease-soft) hover:shadow-soft-lg"
      aria-label={`Xem lớn: ${item.alt}`}
    >
      <Image
        src={item.src}
        alt={item.alt}
        fill
        sizes={`(min-width: 768px) ${sizes}, ${wide ? '92vw' : '46vw'}`}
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

/** Một tab lọc (bật/tắt). Bấm lại tab đang chọn để bỏ lọc nhóm đó. */
function FilterTab({ label, active, onClick }: { label: string; active: boolean; onClick: () => void }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className="chip shrink-0 shadow-none">
      {label}
    </button>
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

  // Khoá cuộn trang suốt thời gian mở lightbox (kể cả iOS), trả đúng vị trí khi đóng.
  useEffect(() => {
    const prevFocus = document.activeElement as HTMLElement | null
    const unlock = lockScroll()
    closeRef.current?.focus({ preventScroll: true })
    return () => {
      unlock()
      prevFocus?.focus({ preventScroll: true })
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
      className="fade-in fixed inset-0 z-[60] flex touch-none flex-col overscroll-contain bg-ink/95 backdrop-blur-sm"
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
