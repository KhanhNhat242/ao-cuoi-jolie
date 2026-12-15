/**
 * Nguồn dữ liệu doanh nghiệp DUY NHẤT (rule R3).
 * Mọi component đọc SĐT / địa chỉ / link từ đây — không gõ cứng ở nơi khác.
 * Trạng thái xác nhận: xem docs/REQUIREMENTS.md mục 2 & 8.
 */

export const SERVICE_IDS = [
  'chup-anh-cuoi',
  'vay-cuoi',
  'makeup-co-dau',
  'quay-phim-cuoi',
  'tron-goi',
] as const

export type ServiceId = (typeof SERVICE_IDS)[number]

/** 5 dịch vụ — đúng thứ tự trên phiếu (REQUIREMENTS.md mục 3). */
export const SERVICES: ReadonlyArray<{ id: ServiceId; name: string }> = [
  { id: 'chup-anh-cuoi', name: 'Chụp ảnh cưới / album' },
  { id: 'vay-cuoi', name: 'May và thuê váy cưới' },
  { id: 'makeup-co-dau', name: 'Makeup cô dâu' },
  { id: 'quay-phim-cuoi', name: 'Quay phim cưới' },
  { id: 'tron-goi', name: 'Dịch vụ cưới trọn gói' },
]

const PHONE = '0975392393'

export const siteConfig = {
  name: 'Áo cưới Jolie',
  shortName: 'Jolie',
  tagline: 'Áo cưới · Bảo Lộc',
  city: 'Bảo Lộc, Lâm Đồng',

  phone: PHONE,
  phoneDisplay: '0975 392 393',
  phoneHref: `tel:${PHONE}`,
  zaloHref: `https://zalo.me/${PHONE}`,
  email: 'aocuoijolie393@gmail.com',
  facebookHref: 'https://www.facebook.com/aocuoijolie/',
  // 🟡 Suy từ slug Facebook — cần bấm thử trên điện thoại trước khi giao (R7).
  messengerHref: 'https://m.me/aocuoijolie',

  address: {
    // 🟡 Q1: phiếu ghi 803, có nguồn ghi 739 — chưa chốt, KHÔNG đưa vào JSON-LD (R2).
    street: '803 Trần Phú',
    locality: 'Bảo Lộc, Lâm Đồng',
    note: 'Số nhà đang chờ xác nhận (803 / 739 Trần Phú)',
  },
  // 🟡 Q7: theo phiếu, chưa có địa chỉ chi tiết đã xác nhận.
  studioLocation: 'Phim trường M10 Bảo Lộc Capital',
  // 🟡 Q6: "giờ tham khảo" trên phiếu.
  hours: { label: '08:00 – 20:00', note: 'Giờ tham khảo, vui lòng gọi trước' },

  geo: { lat: 11.5432264, lng: 107.8026496 },
  mapsHref:
    'https://www.google.com/maps/place/%C3%81o+C%C6%B0%E1%BB%9Bi+Jolie/@11.5432264,107.797886,17z/data=!4m10!1m2!2m1!1zODAzIFRy4bqnbiBQaMO6ICwgQmFvIExvYywgVmlldG5hbSwgMDYz!3m6!1s0x3173f651f4b74851:0xc439e18f699d7089!8m2!3d11.5432264!4d107.8026496!15sCic4MDMgVHLhuqduIFBow7ogLCBCYW8gTG9jLCBWaWV0bmFtLCAwNjOSAQ93ZWRkaW5nX3NlcnZpY2XgAQA!16s%2Fg%2F11hyld3ltm',
  mapsEmbedSrc: 'https://maps.google.com/maps?q=11.5432264,107.8026496&z=16&hl=vi&output=embed',
} as const

/** Menu một trang (landing), anchor tới từng section. Thứ tự khớp với thứ tự section trong app/page.tsx. Dùng cho header và mục "Khám phá" ở footer. */
export const NAV_ITEMS = [
  { href: '#trang-chu', label: 'Trang chủ' },
  { href: '#dich-vu', label: 'Dịch vụ' },
  { href: '#album', label: 'Album' },
  { href: '#vay-cuoi', label: 'Váy cưới' },
  { href: '#lien-he', label: 'Liên hệ' },
] as const

export const BOOKING_ANCHOR = 'dat-lich'
