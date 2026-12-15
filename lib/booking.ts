import { SERVICE_IDS, type ServiceId } from './site-config'

/* ------------------------------------------------------------------ */
/* Sự kiện "chọn sẵn" dịch vụ / mẫu váy cho form (F3 → F5)             */
/* ------------------------------------------------------------------ */

export const PREFILL_EVENT = 'jolie:booking-prefill'

export type PrefillDetail = { service: ServiceId; dress?: string }

/* ------------------------------------------------------------------ */
/* Validate — dùng chung client & server (server luôn kiểm tra lại)   */
/* ------------------------------------------------------------------ */

export type BookingValues = {
  name: string
  phone: string
  weddingDate: string
  service: string
  dress: string
  /** Ô đồng ý được liên hệ: 'on' khi đã tick, '' khi chưa (giá trị checkbox gửi lên qua FormData). */
  consent: string
}

export type BookingErrors = Partial<Record<keyof BookingValues, string>>

export type BookingState =
  | { status: 'idle' }
  | { status: 'success'; name: string }
  | { status: 'error'; errors: BookingErrors; message?: string }

export const emptyBooking: BookingValues = { name: '', phone: '', weddingDate: '', service: '', dress: '', consent: '' }

/** "0975.392.393" | "+84 975 392 393" → "0975392393" */
export function normalizePhone(raw: string): string {
  let p = raw.replace(/[\s.\-()]/g, '')
  if (p.startsWith('+84')) p = '0' + p.slice(3)
  else if (p.startsWith('84') && p.length === 11) p = '0' + p.slice(2)
  return p
}

/** Ngày hôm nay (YYYY-MM-DD) theo giờ Việt Nam. */
export function todayInVietnam(now: Date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Ho_Chi_Minh',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

export function validateBooking(v: BookingValues, today: string): BookingErrors {
  const errors: BookingErrors = {}

  const name = v.name.trim()
  if (!name) errors.name = 'Vui lòng nhập họ tên.'
  else if (name.length < 2 || name.length > 80) errors.name = 'Họ tên cần từ 2 đến 80 ký tự.'

  const phone = normalizePhone(v.phone)
  if (!phone) errors.phone = 'Vui lòng nhập số điện thoại.'
  else if (!/^0[35789]\d{8}$/.test(phone)) errors.phone = 'Số điện thoại cần đủ 10 số, ví dụ 0975 392 393.'

  if (!v.weddingDate) errors.weddingDate = 'Vui lòng chọn ngày cưới dự kiến.'
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(v.weddingDate)) errors.weddingDate = 'Ngày cưới không hợp lệ.'
  else if (v.weddingDate < today) errors.weddingDate = 'Ngày cưới không thể ở trong quá khứ.'

  if (!v.service) errors.service = 'Vui lòng chọn dịch vụ quan tâm.'
  else if (!(SERVICE_IDS as readonly string[]).includes(v.service)) errors.service = 'Dịch vụ không hợp lệ.'

  if (v.dress.length > 80) errors.dress = 'Tên mẫu váy quá dài.'

  if (v.consent !== 'on') errors.consent = 'Vui lòng đồng ý để studio liên hệ xác nhận lịch.'

  return errors
}
