import type { ServiceId } from '@/lib/site-config'

/* ------------------------------------------------------------------ */
/* Ảnh                                                                 */
/* ------------------------------------------------------------------ */

export type Photo = {
  src: string
  alt: string
  width: number
  height: number
}

const portrait = (src: string, alt: string): Photo => ({ src, alt, width: 1365, height: 2048 })
const landscape = (src: string, alt: string): Photo => ({ src, alt, width: 2048, height: 1365 })

/**
 * Hero dạng trang tạp chí đôi. Ảnh chọn theo tỉ lệ ô để khi cắt vẫn giữ chủ thể:
 * feature (ô rất dọc) · a (dọc) · b (vuông, cận mặt) · c (ngang) · d (dọc hẹp).
 */
export const heroPhotos = {
  /** Trang trái – tiêu đề gối lên mép trái ảnh nên cần nền sáng phía trái. */
  feature: portrait('/images/album/han-quoc-studio-05.jpg', 'Cô dâu váy satin cúp ngang khoe nhẫn cưới trong studio'),
  /** Trang phải, trái trên – cô dâu bán thân. */
  a: portrait('/images/services/makeup-co-dau.jpg', 'Cô dâu cầm bó hoa trắng, lớp trang điểm tự nhiên'),
  /** Trang phải, phải trên – ảnh cận mặt cặp đôi (ảnh LCP, preload). */
  b: portrait(
    '/images/hero/hero-studio-hoa-do.jpg',
    'Cô dâu chú rể chụp ảnh cưới trong studio bên cụm hoa đỏ trầm và hồng pastel',
  ),
  /** Trang phải, dưới – ảnh ngang. */
  c: landscape('/images/services/tron-goi-ngang.jpg', 'Cô dâu chú rể bên bàn tiệc hoa trắng giữa rừng thông Bảo Lộc'),
  /** Trang phải, góc phải dưới – chú rể cầm hoa. */
  d: portrait('/images/album/han-quoc-studio-04.jpg', 'Chú rể vest đen cầm bó hoa trắng trên phông xanh nhạt'),
}

export const bookingPhoto = portrait(
  '/images/booking/dat-lich.jpg',
  'Cô dâu trong áo dài cưới được chỉnh trang phục trước buổi chụp',
)

/* ------------------------------------------------------------------ */
/* Section 2 — Giới thiệu & USP (không số liệu, không đánh giá giả — R2) */
/* ------------------------------------------------------------------ */

export const about = {
  // Gộp USP (mục 1: trọn gói, concept, makeup tự nhiên + tạo dáng, phim trường) vào một đoạn ngắn
  // để cột chữ cân với cụm ảnh theo bản thiết kế.
  intro:
    'Áo cưới Jolie là studio cưới tại Bảo Lộc, lo trọn gói váy cưới, makeup, chụp ảnh và quay phim ở một nơi. Concept Hàn Quốc, vintage hay hiện đại; makeup tự nhiên, ê-kíp hướng dẫn tạo dáng tận tình; chụp ở studio, ngoại cảnh hoặc phim trường M10 Bảo Lộc Capital.',
} as const

/* ------------------------------------------------------------------ */
/* Section 3 — 5 dịch vụ (đúng thứ tự phiếu, giá chưa có — R2)         */
/* ------------------------------------------------------------------ */

export type ServiceCard = {
  id: ServiceId
  index: string
  title: string
  /** Dòng phụ ngắn dưới tên dịch vụ trên thẻ carousel (lấy từ mục 3, không thêm thông tin mới). */
  tagline: string
  text: string
  photo: Photo
  objectPosition?: string
  featured?: boolean
}

export const services: ServiceCard[] = [
  {
    id: 'chup-anh-cuoi',
    index: '01',
    title: 'Chụp ảnh cưới / album',
    tagline: 'Studio & ngoại cảnh',
    text: 'Chụp trong studio hoặc ngoại cảnh, lên concept riêng và hoàn thiện album cưới chỉn chu cho hai bạn.',
    photo: portrait('/images/services/chup-anh-cuoi.jpg', 'Cặp đôi chụp ảnh cưới ngoại cảnh giữa rừng thông'),
    objectPosition: '50% 55%',
  },
  {
    id: 'vay-cuoi',
    index: '02',
    title: 'May và thuê váy cưới',
    tagline: 'May đo · Cho thuê',
    text: 'Nhiều mẫu váy ren, lụa, xoè công chúa để thuê, hoặc may đo theo vóc dáng và mong muốn của cô dâu.',
    photo: portrait('/images/services/vay-cuoi-ren-kn011.jpg', 'Cô dâu mỉm cười trong váy cưới ren cúp ngực và voan ren dài'),
    // Giữ trọn gương mặt và thân váy ren; cắt bớt chân váy (và mã KN011 in ở góc dưới ảnh gốc).
    objectPosition: '50% 28%',
  },
  {
    id: 'makeup-co-dau',
    index: '03',
    title: 'Makeup cô dâu',
    tagline: 'Tự nhiên, tạo dáng',
    text: 'Trang điểm tự nhiên, trong trẻo, tôn nét riêng và giữ lớp makeup bền đẹp suốt ngày cưới.',
    photo: portrait('/images/services/makeup-co-dau.jpg', 'Cô dâu với lớp trang điểm tự nhiên và bó hoa trắng'),
    objectPosition: '50% 22%',
  },
  {
    id: 'quay-phim-cuoi',
    index: '04',
    title: 'Quay phim cưới',
    tagline: 'Phim cưới ngày vui',
    text: 'Ghi lại từng khoảnh khắc trong ngày vui bằng thước phim nhẹ nhàng, giàu cảm xúc để xem lại mãi.',
    photo: portrait('/images/services/quay-phim-cuoi.jpg', 'Cặp đôi cười rạng rỡ dưới tán thông, khoảnh khắc cho phim cưới'),
    objectPosition: '50% 40%',
  },
  {
    id: 'tron-goi',
    index: '05',
    title: 'Dịch vụ cưới trọn gói',
    tagline: 'Váy · Makeup · Ảnh · Phim',
    text: 'Gói váy cưới, makeup, chụp ảnh và quay phim trong một lịch trình, một ê-kíp đồng hành từ đầu đến cuối.',
    photo: landscape('/images/services/tron-goi-ngang.jpg', 'Cô dâu chú rể bên bàn tiệc hoa trắng giữa rừng thông, một buổi chụp trọn gói'),
    objectPosition: '50% 40%',
    featured: true,
  },
]

/* ------------------------------------------------------------------ */
/* Section 4 — Album theo concept & địa điểm (F2)                       */
/* ------------------------------------------------------------------ */

export const CONCEPTS = ['Hàn Quốc', 'Vintage', 'Hiện đại'] as const
export const LOCATIONS = ['Studio', 'Ngoại cảnh', 'Phim trường'] as const
export type Concept = (typeof CONCEPTS)[number]
export type Location = (typeof LOCATIONS)[number]

export type AlbumItem = Photo & { id: string; concept: Concept; location: Location }

const album = (
  id: string,
  concept: Concept,
  location: Location,
  photo: Photo,
): AlbumItem => ({ id, concept, location, ...photo })

/** Thứ tự = thứ tự hiển thị (xen kẽ concept để lưới masonry sinh động). */
export const albumItems: AlbumItem[] = [
  album('hq-03', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-03.jpg', 'Chú rể cúi hôn cô dâu bên thảm hoa đỏ trầm trong studio')),
  album('vt-ng-01', 'Vintage', 'Ngoại cảnh', portrait('/images/album/vintage-ngoai-canh-01.jpg', 'Cặp đôi giữa thảm cỏ xanh và rừng thông Bảo Lộc')),
  album('hd-pt-01', 'Hiện đại', 'Phim trường', landscape('/images/album/hien-dai-phim-truong-01.jpg', 'Cặp đôi đeo kính râm bên xe mui trần cổ điển trước bậc thang kiến trúc châu Âu')),
  album('hq-01', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-01.jpg', 'Cặp đôi phong cách Hàn Quốc trên phông trơn tối giản')),
  album('vt-ng-04', 'Vintage', 'Ngoại cảnh', portrait('/images/album/vintage-ngoai-canh-04.jpg', 'Cô dâu ngồi giữa đồi cỏ với tà voan trải dài')),
  album('hd-pt-03', 'Hiện đại', 'Phim trường', portrait('/images/album/hien-dai-phim-truong-03.jpg', 'Cô dâu đeo kính râm ngoái nhìn bên xe cổ')),
  album('hq-04', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-04.jpg', 'Chú rể vest đen cầm bó hoa trắng trên phông xanh nhạt')),
  album('vt-ng-03', 'Vintage', 'Ngoại cảnh', portrait('/images/album/vintage-ngoai-canh-03.jpg', 'Cô dâu tựa vai chú rể vest trắng giữa ngoại cảnh')),
  album('hd-pt-02', 'Hiện đại', 'Phim trường', portrait('/images/album/hien-dai-phim-truong-02.jpg', 'Cặp đôi tạo dáng trước công trình kiến trúc cổ điển tại phim trường')),
  album('hq-05', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-05.jpg', 'Cô dâu váy satin cúp ngang khoe nhẫn cưới')),
  album('hd-ng-01', 'Hiện đại', 'Ngoại cảnh', landscape('/images/album/hien-dai-ngoai-canh-01.jpg', 'Cặp đôi bên bàn hoa trắng giữa rừng thông')),
  album('vt-ng-02', 'Vintage', 'Ngoại cảnh', portrait('/images/album/vintage-ngoai-canh-02.jpg', 'Cặp đôi dưới lớp voan cưới giữa rừng thông')),
  album('hq-02', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-02.jpg', 'Cô dâu chú rể bên cụm hoa đỏ trầm và hồng pastel')),
  album('hd-pt-04', 'Hiện đại', 'Phim trường', portrait('/images/album/hien-dai-phim-truong-04.jpg', 'Chú rể vest đen chỉnh đồng hồ bên xe mui trần')),
  album('vt-ng-05', 'Vintage', 'Ngoại cảnh', portrait('/images/album/vintage-ngoai-canh-05.jpg', 'Cặp đôi nắm tay giữa thảm cỏ cao và rừng thông')),
  album('hq-06', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-06.jpg', 'Cặp đôi vui đùa trên phông trơn trong studio')),
  album('hd-pt-05', 'Hiện đại', 'Phim trường', portrait('/images/album/hien-dai-phim-truong-05.jpg', 'Cô dâu ngồi trên xe cổ cầm hoa loa kèn')),
  album('vt-ng-06', 'Vintage', 'Ngoại cảnh', portrait('/images/album/vintage-ngoai-canh-06.jpg', 'Cặp đôi cười rạng rỡ dưới tán thông')),
  album('hq-08', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-08.jpg', 'Cô dâu váy lụa cúp ngực ren bên rèm be trong studio')),
  album('hq-07', 'Hàn Quốc', 'Studio', portrait('/images/album/han-quoc-studio-07.jpg', 'Cặp đôi đứng giữa cụm hoa trong studio')),
]

/* ------------------------------------------------------------------ */
/* Section 5 — Váy cưới (F3). Chưa có giá — R2.                         */
/* ------------------------------------------------------------------ */

export type Dress = {
  id: string
  name: string
  description: string
  /** Studio nhận cả may đo và cho thuê — chưa có phân loại từng mẫu. */
  types: ReadonlyArray<'May đo' | 'Cho thuê'>
  photo: Photo
  objectPosition?: string
}

export const dresses: Dress[] = [
  {
    id: 'kn011',
    // Mã KN011 có trên ảnh gốc.
    name: 'Mẫu váy cưới KN011',
    description: 'Cúp ngực ren, tay rời, chân váy lụa xếp ly',
    types: ['May đo', 'Cho thuê'],
    photo: { src: '/images/dresses/vay-kn011.jpg', alt: 'Cô dâu thử mẫu váy cưới KN011 cúp ngực ren, chân váy lụa xếp ly', width: 1286, height: 2048 },
    objectPosition: '50% 30%',
  },
  {
    id: 'jj032',
    // Mã JJ032 có trên ảnh gốc.
    name: 'Áo dài cưới JJ032',
    description: 'Lụa trắng ngà thêu hoa nổi, cổ đứng',
    types: ['May đo', 'Cho thuê'],
    photo: portrait('/images/dresses/ao-dai-jj032.jpg', 'Áo dài cưới JJ032 lụa trắng ngà thêu hoa treo trên móc'),
    objectPosition: '50% 40%',
  },
  {
    id: 'xoe-ren',
    // PLACEHOLDER: tên mô tả tạm theo ảnh — chờ khách cung cấp tên/mã mẫu.
    name: 'Váy xoè ren công chúa',
    description: 'Thân ren đính hoa, chân váy bồng nhiều tầng',
    types: ['May đo', 'Cho thuê'],
    photo: portrait('/images/dresses/vay-xoe-ren.jpg', 'Cô dâu mặc váy xoè ren công chúa bên chú rể trong studio'),
    objectPosition: '62% 45%',
  },
  {
    id: 'satin-cup-ngang',
    // PLACEHOLDER: tên mô tả tạm theo ảnh — chờ khách cung cấp tên/mã mẫu.
    name: 'Váy satin cúp ngang',
    description: 'Satin trơn cúp ngang, chân váy xoè nhẹ',
    types: ['May đo', 'Cho thuê'],
    photo: portrait('/images/dresses/vay-satin-cup-ngang.jpg', 'Cô dâu mặc váy satin cúp ngang cầm bó hoa trắng'),
    objectPosition: '50% 30%',
  },
]
