'use client'

import { useActionState, useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react'
import { submitBooking } from '@/app/actions/booking'
import {
  PREFILL_EVENT,
  emptyBooking,
  todayInVietnam,
  validateBooking,
  type BookingErrors,
  type BookingState,
  type BookingValues,
  type PrefillDetail,
} from '@/lib/booking'
import { SERVICES, siteConfig } from '@/lib/site-config'
import { CheckIcon, CloseIcon, ZaloIcon } from '@/components/ui/icons'
import { glow, shake } from '@/lib/motion'
import { noOrphan } from '@/lib/typography'

const initialState: BookingState = { status: 'idle' }
const noopSubscribe = () => () => {}

export function BookingForm() {
  const [state, formAction, pending] = useActionState(submitBooking, initialState)
  const [values, setValues] = useState<BookingValues>(emptyBooking)
  const [clientErrors, setClientErrors] = useState<BookingErrors>({})
  const [dismissed, setDismissed] = useState<BookingState | null>(null)
  // Micro-interaction: ô dịch vụ được chọn sẵn → vòng sáng + dòng gợi ý.
  const [prefilled, setPrefilled] = useState(false)
  const serviceRef = useRef<HTMLDivElement>(null)

  // Ngày tối thiểu chỉ tính ở trình duyệt (tránh lệch khi prerender).
  const minDate = useSyncExternalStore(noopSubscribe, () => todayInVietnam(), () => '')

  // Nhận "chọn sẵn" từ nút "Nhận tư vấn" / "Tư vấn váy này".
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const { service, dress } = (e as CustomEvent<PrefillDetail>).detail
      setValues((v) => ({ ...v, service, dress: dress ?? '' }))
      setClientErrors((er) => ({ ...er, service: undefined }))
      setPrefilled(true)
      glow(serviceRef.current)
    }
    window.addEventListener(PREFILL_EVENT, onPrefill)
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill)
  }, [])

  const serverErrors = state.status === 'error' && state !== dismissed ? state.errors : {}
  const errorOf = (k: keyof BookingValues) => clientErrors[k] ?? serverErrors[k]

  const set = (k: keyof BookingValues) => (val: string) => {
    setValues((v) => ({ ...v, [k]: val }))
    if (k === 'service') setPrefilled(false)
    if (clientErrors[k]) setClientErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const errs = validateBooking(values, minDate || todayInVietnam())
    setClientErrors(errs)
    if (Object.keys(errs).length > 0) {
      e.preventDefault()
      const form = e.currentTarget
      Object.keys(errs).forEach((k) => shake(form.querySelector(`[name="${k}"]`)))
      form.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus()
      return
    }
    setDismissed(state)
  }

  if (state.status === 'success' && state !== dismissed) {
    return (
      <div className="fade-in flex h-full flex-col items-center justify-center py-6 text-center" role="status" aria-live="polite">
        <span className="pop-in flex size-16 items-center justify-center rounded-full bg-beige text-ink shadow-soft">
          <CheckIcon size={30} />
        </span>
        <h3 className="mt-6 font-serif text-3xl text-ink">Cảm ơn {state.name}!</h3>
        <p className="mt-3 max-w-[26rem] text-[0.95rem] leading-relaxed text-muted">
          Jolie đã nhận yêu cầu và sẽ gọi lại cho bạn sớm. Muốn được tư vấn ngay, bạn nhắn Zalo cho studio&nbsp;nhé.
        </p>
        <a
          href={siteConfig.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary mt-7"
        >
          <ZaloIcon size={22} /> Nhắn Zalo {siteConfig.phoneDisplay}
        </a>
        <button
          type="button"
          className="mt-4 text-sm text-muted underline underline-offset-4 hover:text-brown"
          onClick={() => {
            setValues(emptyBooking)
            setClientErrors({})
            setDismissed(state)
          }}
        >
          Gửi yêu cầu khác
        </button>
      </div>
    )
  }

  const fieldIds = {
    name: 'booking-name',
    phone: 'booking-phone',
    weddingDate: 'booking-date',
    service: 'booking-service',
  } as const

  const renderError = (k: keyof BookingValues) =>
    errorOf(k) ? (
      <p id={`${k}-error`} className="mt-1.5 text-[0.8rem] text-danger">
        {errorOf(k)}
      </p>
    ) : null

  const a11y = (k: keyof BookingValues) => ({
    'aria-invalid': errorOf(k) ? true : undefined,
    'aria-describedby': errorOf(k) ? `${k}-error` : undefined,
  })

  return (
    <form action={formAction} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <div className="sm:col-span-2">
        <label htmlFor={fieldIds.name} className="mb-2 block text-sm font-medium text-ink">
          Họ và tên <span className="text-brown">*</span>
        </label>
        <input
          id={fieldIds.name}
          name="name"
          autoComplete="name"
          placeholder="Ví dụ: Nguyễn Thu Hà"
          className="field"
          value={values.name}
          onChange={(e) => set('name')(e.target.value)}
          {...a11y('name')}
        />
        {renderError('name')}
      </div>

      <div>
        <label htmlFor={fieldIds.phone} className="mb-2 block text-sm font-medium text-ink">
          Số điện thoại <span className="text-brown">*</span>
        </label>
        <input
          id={fieldIds.phone}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="09xx xxx xxx"
          className="field"
          value={values.phone}
          onChange={(e) => set('phone')(e.target.value)}
          {...a11y('phone')}
        />
        {renderError('phone')}
      </div>

      <div>
        <label htmlFor={fieldIds.weddingDate} className="mb-2 block text-sm font-medium text-ink">
          Ngày cưới dự kiến <span className="text-brown">*</span>
        </label>
        <input
          id={fieldIds.weddingDate}
          name="weddingDate"
          type="date"
          min={minDate || undefined}
          className="field appearance-none text-left"
          value={values.weddingDate}
          onChange={(e) => set('weddingDate')(e.target.value)}
          {...a11y('weddingDate')}
        />
        {renderError('weddingDate')}
      </div>

      <div className="sm:col-span-2">
        <label htmlFor={fieldIds.service} className="mb-2 block text-sm font-medium text-ink">
          Dịch vụ quan tâm <span className="text-brown">*</span>
        </label>
        <div ref={serviceRef} className="relative rounded-[12px]">
          <select
            id={fieldIds.service}
            name="service"
            className={`field appearance-none pr-10 ${values.service ? '' : 'text-muted'}`}
            value={values.service}
            onChange={(e) => set('service')(e.target.value)}
            {...a11y('service')}
          >
            <option value="" disabled>
              Chọn dịch vụ
            </option>
            {SERVICES.map((s) => (
              <option key={s.id} value={s.id} className="text-ink">
                {s.name}
              </option>
            ))}
          </select>
          <span className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-brown" aria-hidden>
            ▾
          </span>
        </div>
        {renderError('service')}
        {prefilled && values.service && !errorOf('service') ? (
          <p className="fade-in mt-2 flex items-center gap-1.5 text-[0.8rem] text-brown">
            <CheckIcon size={14} /> Đã chọn sẵn theo mục bạn quan&nbsp;tâm
          </p>
        ) : null}

        <input type="hidden" name="dress" value={values.dress} />
        {values.dress ? (
          <p className="fade-in mt-3 inline-flex items-center gap-2 rounded-full border border-line bg-cream px-3 py-1.5 shadow-soft text-[0.8rem] text-brown-deep">
            Mẫu quan tâm: <strong className="font-medium">{values.dress}</strong>
            <button
              type="button"
              aria-label="Bỏ chọn mẫu váy"
              className="-mr-1 flex size-6 items-center justify-center rounded-full hover:bg-beige"
              onClick={() => set('dress')('')}
            >
              <CloseIcon size={13} />
            </button>
          </p>
        ) : null}
      </div>

      {/* Đồng ý được liên hệ — bắt buộc, kiểm tra cả client và server */}
      <div className="sm:col-span-2">
        <label htmlFor="booking-consent" className="flex min-h-11 cursor-pointer items-start gap-3">
          <span className="relative mt-0.5 flex size-6 shrink-0">
            <input
              id="booking-consent"
              name="consent"
              type="checkbox"
              value="on"
              checked={values.consent === 'on'}
              onChange={(e) => set('consent')(e.target.checked ? 'on' : '')}
              className="peer size-6 cursor-pointer appearance-none rounded-md border border-brown bg-ivory transition-colors duration-200 checked:border-brown-deep checked:bg-brown-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brown aria-invalid:border-danger"
              {...a11y('consent')}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 flex items-center justify-center text-ivory opacity-0 transition-opacity duration-200 peer-checked:opacity-100"
            >
              <CheckIcon size={15} />
            </span>
          </span>
          <span className="pt-0.5 text-[0.9rem] leading-relaxed text-ink">
            {noOrphan(`Tôi đồng ý để ${siteConfig.name} liên hệ xác nhận lịch; thông tin được bảo mật.`)}
          </span>
        </label>
        {renderError('consent')}
      </div>

      {state.status === 'error' && state !== dismissed && state.message ? (
        <p className="fade-in text-sm text-danger sm:col-span-2" role="alert">
          {state.message}
        </p>
      ) : null}

      <div className="sm:col-span-2">
        <button type="submit" className="btn btn-primary w-full" disabled={pending}>
          {pending ? (
            <>
              <span
                aria-hidden
                className="size-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory motion-reduce:animate-none"
              />
              Đang gửi…
            </>
          ) : (
            'Gửi yêu cầu tư vấn'
          )}
        </button>
      </div>
    </form>
  )
}
