<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- Mọi nội dung dưới đây do team viết. Next.js chỉ ghi đè khối BEGIN/END ở trên, phần này được giữ nguyên. -->

# Quy tắc dự án — Website "Áo cưới Jolie" (Phiếu Dev 96)

Áp dụng cho **mọi** thay đổi: tính năng mới, sửa lỗi, nội dung, thiết kế, dù người hay AI làm.

## R0. Đọc trước khi làm

1. Đọc [docs/REQUIREMENTS.md](docs/REQUIREMENTS.md). Đây là nguồn sự thật duy nhất về phạm vi, dữ liệu doanh nghiệp, câu hỏi mở.
2. Với API Next.js: đọc guide liên quan trong `node_modules/next/dist/docs/` (Next 16.4, `cacheComponents: true`, `partialPrefetching: true`). Không viết theo trí nhớ.
3. Xác định thay đổi thuộc mã yêu cầu nào (F1–F7). Nếu không thuộc mã nào thì đó là **ngoài phạm vi**: dừng lại và hỏi, hoặc cập nhật REQUIREMENTS.md trước (có ghi lý do vào mục 9).

## R1. Tài liệu đi trước code

- Yêu cầu thay đổi (khách phản hồi, sale chốt câu hỏi mở…) thì **sửa `docs/REQUIREMENTS.md` trước**, ghi một dòng vào mục 9 "Lịch sử thay đổi", rồi mới sửa code.
- Code và tài liệu không được lệch nhau. Nếu phát hiện lệch, sửa cho khớp và báo lại.

## R2. Trung thực nội dung (quan trọng nhất)

- **Không bịa**: giá, địa chỉ, giờ mở cửa, số liệu thành tích, đánh giá, tên khách, giải thưởng, chứng nhận.
- Thông tin 🟡 "chưa chắc" trong REQUIREMENTS.md mục 2 (địa chỉ 803/739, giờ mở cửa, phim trường) được hiển thị nhưng **không** đưa vào JSON-LD/schema cho tới khi chốt.
- **Giá**: chưa có bảng giá xác nhận thì hiện "Liên hệ để nhận báo giá". Không có ngoại lệ.
- Nội dung mẫu (lorem, ảnh placeholder) phải ghi chú `// PLACEHOLDER:` trong code để dễ rà trước khi giao.
- Không đưa thông tin nội bộ lên web (tên người liên hệ "phamty", mã DN, tên sale).
- Không sao chép chữ, ảnh hay giao diện của website tham khảo hoặc studio khác.
- Không dùng ảnh có **tên thật của khách** (phông, bảng tên, thiệp) hoặc **watermark của studio khác** (vd. banner `library/493828251…` có logo "HIP STUDIO"). Kho gốc `public/images/library/` chỉ là nguồn, ảnh dùng trên web phải được chọn lọc và copy sang thư mục theo nhóm.

## R3. Dữ liệu doanh nghiệp: một nguồn duy nhất

- Tên, SĐT, Zalo, email, Facebook/Messenger, địa chỉ, toạ độ, giờ mở cửa, danh sách dịch vụ đều nằm trong **`lib/site-config.ts`**. Component import từ đó, **không gõ cứng** SĐT/địa chỉ ở nơi khác.
- Dữ liệu nội dung (album, váy, gói dịch vụ) để trong `data/` (hoặc `lib/data/`) dạng typed TS, tách khỏi component.
- Danh sách dịch vụ trong form (F5) lấy từ cùng nguồn với trang dịch vụ, gồm đúng 5 dịch vụ của REQUIREMENTS.md mục 3.

## R4. Kỹ thuật

- Stack cố định: Next.js 16.4 App Router, React 19.3, TypeScript strict, Tailwind CSS v4, Ant Design v6 (`@ant-design/nextjs-registry`). Không thêm thư viện UI/animation/state mới nếu chưa có lý do ghi rõ.
- Mặc định là **Server Component**. Chỉ thêm `'use client'` ở component lá thật sự cần tương tác (lightbox, bộ lọc, form state). Không đặt `'use client'` ở `page.tsx`/`layout.tsx` nếu không bắt buộc.
- Form F5 dùng **Server Action**, validate lại ở server (không tin client). Chưa chốt nơi nhận dữ liệu (Q5) thì không gửi dữ liệu ra dịch vụ bên ngoài.
- Ảnh: luôn dùng `next/image`, có `alt` tiếng Việt và `sizes`. Ảnh tải từ Drive về, nén, lưu trong `public/images/<nhóm>/`, đặt tên kebab-case không dấu. **Không** hotlink ảnh Google Drive.
- Link ngoài (Zalo, Messenger, Maps, Facebook) dùng `target="_blank" rel="noopener noreferrer"`.
- Màu, font, bo góc, khoảng cách khai báo thành token trong `app/globals.css` (`@theme`) và theme của antd. Không rải mã hex trong component.
- Animation dùng hệ `data-reveal` có sẵn trong `globals.css` (gắn bởi `components/site/RevealObserver.tsx`). Không đặt `data-reveal` lên nội dung màn hình đầu (hero): hero dùng `.hero-rise` / `.hero-zoom` chạy bằng CSS để không phụ thuộc JS. Mọi animation mới phải tắt được khi `prefers-reduced-motion: reduce`.
- Đặt tên: component PascalCase (`components/…`), route tiếng Việt không dấu kebab-case (`/vay-cuoi`, `/dich-vu`, `/lien-he`, `/album`).

## R5. UI/UX

- Mobile-first. Kiểm tra ở **360px, 768px, 1024px, 1366px, 1920px, 2560px**. Không có cuộn ngang.
- **Không để chữ mồ côi** (dòng cuối chỉ có 1 từ) ở mọi đoạn văn và tiêu đề, trên mọi kích thước màn hình: bọc chuỗi bằng `noOrphan()` (`lib/typography.ts`), CSS đã bật `text-wrap: pretty / balance`. Nhãn ngắn, nút bấm dùng `whitespace-nowrap`.
- **Không có khoảng trống thừa trên màn hình lớn**: dùng `.container-page` (max 96rem). Root font-size tự phóng to ở ≥1800px, ≥2200px, ≥2800px nên spacing/typography phải dùng rem (class Tailwind), không dùng px cứng cho bố cục.
- Hero vừa khít 1 màn hình (`h-svh`), riêng desktop chặn tối đa `52rem` để màn lớn không bị kéo cao; nút CTA chính thấy được ngay trên màn đầu.
- Spacing chuẩn: padding dọc section 64–80px (mobile) / 104–128px (desktop); tiêu đề → nội dung 28–36px / 44–52px; gap lưới 16–20px / 28–32px; bo góc thẻ 12–16px, viền 1px `--color-line`. Nền xen kẽ `ivory` / `cream`, footer `brown-deep` (token, xem REQUIREMENTS.md mục 5.1).
- Font: Cormorant Garamond (tiêu đề) + Be Vietnam Pro (thân bài), luôn nạp subset `vietnamese`.
- Cụm nút liên hệ nổi (`QuickContact`) không được che form/CTA: gắn `data-avoid-fab` (hoặc `data-avoid-fab="mobile"`) lên vùng cần né.
- Toàn bộ chữ trên giao diện là **tiếng Việt có dấu**, giọng ấm áp và lịch sự. `<html lang="vi">`.
- Mục tiêu chuyển đổi là **đặt lịch / nhận tư vấn**: mỗi trang có ít nhất một CTA dẫn tới form, và nút liên hệ nhanh (Gọi/Zalo/Messenger/Maps) luôn với tới được trên mobile.
- Phong cách: theo REQUIREMENTS.md mục 5.1 (bảng màu) và 5.2 (style theo vùng), là đề xuất demo, chưa phải nhận diện chính thức.
- Tương phản: `taupe` chỉ để trang trí; `muted` không đặt trên nền `beige`; phần tử nền `beige` dùng chữ `ink`; viền ô nhập `brown` 1px.
- Style theo vùng: Editorial Grid chỉ cho album; Hero-Centric chỉ cho hero (không glow/pulse CTA); carousel ghim theo cuộn cho 5 dịch vụ (REQUIREMENTS.md mục 5.2); thẻ/form/chip theo Soft UI (bóng `shadow-soft`, bo góc token). Váy cưới là carousel ghim theo cuộn (mẫu đang chọn to hơn, chữ đè lên ảnh).
- Tránh dấu hiệu "AI slop": không eyebrow lặp lại tiêu đề; không số thứ tự 01/02… khi không có trình tự thật; không lưới thẻ icon + tiêu đề + đoạn văn đều nhau (dùng danh sách kẻ mảnh hoặc ảnh); không hoạ tiết trang trí vô nghĩa (chữ chìm khổng lồ, huy hiệu xoay, nhành lá trôi, ảnh nghiêng, viền vòm lệch); chữ in hoa chỉ cho logo và tiêu đề lớn nét mảnh kiểu tạp chí ở hero và giới thiệu (nhãn nhỏ dùng chữ thường). Các section khác dùng `SectionHeading` (`split` hoặc `left`; riêng album dùng `center`, tiêu đề + thanh lọc căn giữa). Hero và giới thiệu dựng theo bố cục trang tạp chí: ảnh xếp lớp, đường kẻ mảnh, tiêu đề gối lên ảnh.
- Lightbox / modal xem ảnh lớn: **khoá cuộn trang** khi đang mở (dùng `lockScroll()` trong `lib/scroll-lock.ts`, chạy cả iOS), trả đúng vị trí cuộn khi đóng.
- Micro-interaction: 200–300ms cho trạng thái nút/chip, chuyển động ảnh chậm (ease `--ease-soft`), dùng `lib/motion.ts` (`shake`, `glow`) cho phản hồi form.

## R6. Định nghĩa "Xong" (Definition of Done)

Mỗi thay đổi chỉ được coi là xong khi:

- [ ] Ánh xạ được tới mã yêu cầu (F1–F7) hoặc đã cập nhật REQUIREMENTS.md.
- [ ] `npm run lint` và `npm run build` chạy không lỗi.
- [ ] Đã xem thực tế trên trình duyệt ở 360px và desktop.
- [ ] Không có giá/thông tin bịa. Không có SĐT/địa chỉ gõ cứng ngoài `lib/site-config.ts`.
- [ ] Ảnh mới có `alt`, đã nén. Tương tác dùng được bằng bàn phím.
- [ ] Nếu đụng tới câu hỏi mở (Q1–Q10) thì đã ghi chú trong code hoặc tài liệu.

## R7. Trước khi giao demo cho sale

- [ ] Rà `PLACEHOLDER:` và nội dung tạm. Phần nào còn lại phải liệt kê trong tin nhắn bàn giao.
- [ ] Bấm thử thật 4 nút Gọi / Zalo / Messenger / Maps trên điện thoại.
- [ ] Gửi thử form với dữ liệu hợp lệ và không hợp lệ.
- [ ] Cập nhật bảng "Trạng thái phiếu" (REQUIREMENTS.md mục 0): dev phụ trách, trạng thái demo, link demo, trạng thái gửi sale.
