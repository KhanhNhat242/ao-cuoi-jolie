# Tài liệu yêu cầu — Website demo "Áo cưới Jolie"

> Nguồn: **Phiếu Dev số 96** (file `ao-cuoi-jolie.pdf`, sale ghi). Tài liệu này chép lại đầy đủ phiếu và chuẩn hoá thành yêu cầu để dev làm theo.
> Đây là **nguồn sự thật duy nhất** về phạm vi dự án. Yêu cầu thay đổi thì sửa file này trước, rồi mới sửa code (xem `AGENTS.md`).

---

## 0. Trạng thái phiếu (dev điền)

Phiếu có 3–4 ô vàng dành cho dev. Khi chọn **"Xong - chờ sale gửi"** thì phiếu tự đóng.

| Ô | Giá trị |
|---|---|
| STT | 96 |
| Dev phụ trách | _(chưa điền)_ |
| Trạng thái demo | _(chưa điền)_ |
| Link demo | _(chưa điền)_ |
| Trạng thái gửi sale | _(chưa điền)_ |

---

## 1. Thông tin hồ sơ (chép nguyên văn từ phiếu)

Dấu `*` = trường bắt buộc trên phiếu.

| Trường | Giá trị trên phiếu | Ghi chú của dev |
|---|---|---|
| Ngày giao hồ sơ * | 10/12/2026 | |
| Sale phụ trách * | Trọng Phúc | Mọi câu hỏi mở (mục 8) gửi người này |
| Mã DN (file sale) | DN0018 | |
| Tên doanh nghiệp * | Áo cưới Jolie | Viết đúng dấu: **Áo cưới Jolie** |
| Ngành | "Sudio" | Lỗi chính tả, hiểu là **Studio** (studio cưới) |
| Tỉnh / TP | Bảo lộc | Viết đúng: **Bảo Lộc** (Lâm Đồng) |
| Người liên hệ | phamty | Chỉ dùng nội bộ, **không** đưa lên web |
| SĐT / Zalo * | 0975392393 | Dùng cho nút Gọi + Zalo |
| Link Facebook Page | https://www.facebook.com/aocuoijolie/ | Dùng cho nút Messenger / Facebook |
| Link Google Maps | Link dài trên phiếu (xem mục 1.1) | Place "Áo Cưới Jolie", toạ độ 11.5432264, 107.8026496 |
| Website hiện tại | _(trống)_ | Khách chưa có website |
| Khách đồng ý xem demo? * | _(trống)_ | ⚠ Trường bắt buộc nhưng chưa có — xem mục 8 |
| Mục tiêu website * | Đặt lịch / nhận tư vấn | **Mục tiêu chuyển đổi chính** của toàn site |
| Sản phẩm / dịch vụ chính * | Chụp ảnh cưới/album (studio, ngoại cảnh); may và thuê váy cưới; makeup cô dâu; quay phim cưới; dịch vụ cưới trọn gói. | Xem mục 3 |
| Khách hàng mục tiêu * | _Đề xuất:_ Cặp đôi chuẩn bị kết hôn tại Bảo Lộc và khu vực lân cận; cô dâu cần váy cưới, makeup và gói chụp phù hợp ngân sách. | Là **đề xuất** của sale, chưa phải khách xác nhận |
| Điểm mạnh / USP | Dịch vụ cưới trọn gói, concept Hàn Quốc/vintage/hiện đại, gói chụp linh hoạt, makeup tự nhiên và hỗ trợ tạo dáng; có phim trường Jolie (theo nguồn công khai). | "Phim trường Jolie" lấy từ nguồn công khai, chưa xác nhận |
| Link Logo (Drive) * | https://drive.google.com/drive/folders/1rHhSCzBOqX4RogI_U7QCuIEgkAjA6OZa?usp=drive_link | Hiện repo chỉ có `public/images/temp-logo.png` |
| Link ảnh / tư liệu (Drive) * | https://drive.google.com/drive/folders/1_B885jGmLDfrD6QFFzhTcYQD-V-Is26l?usp=drive_link | Tải về, tối ưu, đặt trong `public/images/` |
| Màu chủ đạo / phong cách * | _Đề xuất demo:_ trắng kem, be, nâu nhẹ; lãng mạn, tự nhiên, ảnh lớn. **Chưa xác nhận nhận diện thương hiệu.** | Xem mục 5 |
| Website tham khảo | _Tham khảo đề xuất (chưa hỏi khách):_ https://gaonauwedding.com/ ; https://wedding.guustudio.vn/ | Chỉ tham khảo bố cục/cảm giác, **không sao chép** |
| Chức năng cần có | Trang chủ; album theo concept và địa điểm; danh mục váy cưới; giới thiệu gói dịch vụ (giá khi có xác nhận); form tư vấn/đặt lịch (tên, SĐT, ngày cưới, dịch vụ); nút gọi, Zalo, Messenger, Maps; tối ưu mobile. | Xem mục 4 |
| Ngôn ngữ | Tiếng Việt | Chỉ tiếng Việt, không làm đa ngôn ngữ |
| Nội dung sẵn có | 803 Trần Phú, Bảo Lộc (nguồn khác ghi 739, cần xác nhận); phim trường M10 Bảo Lộc Capital; 0975392393; aocuoijolie393@gmail.com; giờ tham khảo 08:00–20:00. Chưa có bảng giá cập nhật. | Xem mục 2 |
| Lưu ý / điều cần tránh | https://docs.google.com/document/d/1EP5xblXvOZLZ9ARQUXLT3RmjfxOs9ANH/edit?usp=drive_link&ouid=117611900413946909643&rtpof=true&sd=true | ⚠ Tài liệu riêng tư, dev **phải mở đọc** và chép các điểm vào mục 7 |
| Ưu tiên (GĐ chọn) | _(trống)_ | |
| Hạn giao demo | _(trống)_ | Nhắc: **SALE GHI HẠN** |
| Ngày gửi khách | _(trống)_ | |
| Phản hồi của khách | _(trống)_ | Khi có phản hồi → ghi vào mục 9 |
| Nhắc | SALE GHI HẠN | |

### 1.1 Link Google Maps đầy đủ

```
https://www.google.com/maps/place/%C3%81o+C%C6%B0%E1%BB%9Bi+Jolie/@11.5432264,107.797886,17z/data=!4m10!1m2!2m1!1zODAzIFRy4bqnbiBQaMO6ICwgQmFvIExvYywgVmlldG5hbSwgMDYz!3m6!1s0x3173f651f4b74851:0xc439e18f699d7089!8m2!3d11.5432264!4d107.8026496!15sCic4MDMgVHLhuqduIFBow7ogLCBCYW8gTG9jLCBWaWV0bmFtLCAwNjOSAQ93ZWRkaW5nX3NlcnZpY2XgAQA!16s%2Fg%2F11hyld3ltm?entry=ttu&g_ep=EgoyMDI2MTEzMC4wIKXMDSoASAFQAw%3D%3D
```

Giải mã: tên địa điểm "Áo Cưới Jolie", từ khoá tìm kiếm "803 Trần Phú, Bao Loc, Vietnam", loại hình `wedding_service`, toạ độ địa điểm **11.5432264, 107.8026496**.

---

## 2. Dữ liệu doanh nghiệp dùng trên website

Toàn bộ dữ liệu dưới đây phải nằm ở **một file cấu hình duy nhất** (đề xuất `lib/site-config.ts`); component chỉ đọc từ đó, không gõ cứng.

| Dữ liệu | Giá trị | Trạng thái |
|---|---|---|
| Tên hiển thị | Áo cưới Jolie | ✅ Xác nhận |
| Điện thoại / Zalo | 0975392393 → `tel:0975392393`, `https://zalo.me/0975392393` | ✅ Có trên phiếu |
| Email | aocuoijolie393@gmail.com | ✅ Có trên phiếu |
| Facebook | https://www.facebook.com/aocuoijolie/ | ✅ |
| Messenger | `https://m.me/aocuoijolie` (suy từ slug Facebook) | 🟡 Cần bấm thử để kiểm tra |
| Địa chỉ cửa hàng | 803 Trần Phú, Bảo Lộc, Lâm Đồng | 🟡 **Chưa chắc** — nguồn khác ghi **739** |
| Phim trường | Phim trường M10 Bảo Lộc Capital | 🟡 Theo phiếu, chưa có địa chỉ chi tiết |
| Giờ mở cửa | 08:00–20:00 | 🟡 "Giờ tham khảo", chưa chắc |
| Bản đồ | Link Maps ở mục 1.1, toạ độ 11.5432264, 107.8026496 | ✅ |
| Bảng giá | **Chưa có** | ❌ Không được tự đặt giá |

---

## 3. Dịch vụ (5 nhóm, đúng thứ tự trên phiếu)

1. **Chụp ảnh cưới / album**: chụp trong studio và chụp ngoại cảnh.
2. **May và thuê váy cưới**.
3. **Makeup cô dâu**: phong cách tự nhiên, có hỗ trợ tạo dáng (theo USP).
4. **Quay phim cưới**.
5. **Dịch vụ cưới trọn gói**: là USP chính.

Concept chụp nêu trên phiếu: **Hàn Quốc, vintage, hiện đại**. Địa điểm chụp đã biết: **studio**, **ngoại cảnh**, **phim trường (M10 Bảo Lộc Capital / phim trường Jolie)**.

---

## 4. Yêu cầu chức năng

| Mã | Chức năng | Tiêu chí chấp nhận |
|---|---|---|
| F1 | **Trang chủ** | Có hero ảnh lớn, giới thiệu ngắn, 5 dịch vụ, album nổi bật, váy nổi bật, USP, CTA đặt lịch, thông tin liên hệ + bản đồ. CTA "Đặt lịch tư vấn" thấy được ngay màn hình đầu (cả mobile). |
| F2 | **Album theo concept và địa điểm** | Lọc album theo **concept** (Hàn Quốc / Vintage / Hiện đại) **và** theo **địa điểm** (Studio / Ngoại cảnh / Phim trường). Bấm ảnh mở lightbox xem lớn, chuyển ảnh được, đóng bằng Esc/nút X/vuốt trên mobile. |
| F3 | **Danh mục váy cưới** | Lưới váy có ảnh, tên, phân loại (may / cho thuê). Xem chi tiết váy. Mỗi váy có nút "Tư vấn váy này" → mở form với dịch vụ đã chọn sẵn. Không hiển thị giá nếu chưa xác nhận. |
| F4 | **Giới thiệu gói dịch vụ** | Mô tả các gói (chụp, váy, makeup, quay phim, trọn gói). **Giá chỉ hiện khi khách xác nhận**; trước đó hiện "Liên hệ để nhận báo giá". |
| F5 | **Form tư vấn / đặt lịch** | Đủ 4 trường: **Họ tên**, **Số điện thoại**, **Ngày cưới**, **Dịch vụ quan tâm** (chọn từ 5 dịch vụ ở mục 3), cộng ô bắt buộc **"Tôi đồng ý để Áo cưới Jolie liên hệ xác nhận lịch; thông tin được bảo mật."**. Kiểm tra dữ liệu ở cả client và server (SĐT Việt Nam 10 số, ngày cưới không ở quá khứ). Có trạng thái đang gửi / thành công / lỗi. Thành công thì gợi ý nhắn Zalo để được phản hồi nhanh. |
| F6 | **Nút liên hệ nhanh** | 4 nút: **Gọi**, **Zalo**, **Messenger**, **Maps**. Trên mobile luôn hiện (nút nổi / thanh dưới), không che nội dung hay nút submit form. |
| F7 | **Tối ưu mobile** | Thiết kế mobile-first. Không có cuộn ngang ở 360px. Vùng bấm ≥ 44×44px. Ảnh dùng `next/image`, có `sizes` hợp lý. |

**Không làm** (ngoài phạm vi phiếu): giỏ hàng, thanh toán online, đăng nhập, đa ngôn ngữ, trang quản trị. Muốn thêm thì phải cập nhật phiếu/tài liệu này trước.

### 4.1 Cấu trúc trang — bản demo là landing page MỘT TRANG (chốt 14/12/2026)

Theo yêu cầu dev lead, demo gồm tất cả section trên **một trang `/`**. Menu header cuộn tới anchor:

| Anchor | Section | Mã |
|---|---|---|
| `#trang-chu` | 1. Hero | F1 |
| `#gioi-thieu` | 2. Giới thiệu & USP | F1 |
| `#dich-vu` | 3. 5 dịch vụ chính (carousel ghim theo cuộn) | F4 |
| `#album` | 4. Album lọc concept + địa điểm, lightbox | F2 |
| `#vay-cuoi` | 5. Danh mục váy cưới | F3 |
| `#dat-lich` | 6. Form đặt lịch tư vấn | F5 |
| `#lien-he` | 7. Liên hệ & bản đồ | F6 |
| footer | 8. Footer | — |

Nút "Xem thêm" mở lightbox xem ảnh lớn, bắt đầu từ ảnh thứ 10 (ảnh đầu tiên chưa hiện trong lưới), thay vì sang `/album`. Nếu sau này tách trang con (`/album`, `/vay-cuoi`, `/dich-vu`, `/lien-he`), cập nhật bảng này trước.
Header/footer và nút liên hệ nhanh (F6) dùng chung.

---

## 5. Thiết kế & phong cách

- **Màu (đề xuất demo, chưa phải nhận diện chính thức):** trắng kem, be, nâu nhẹ. Khai báo thành design token trong `app/globals.css` (`@theme`). Không gõ mã màu rời rạc trong component.
- **Cảm giác:** lãng mạn, tự nhiên, **ảnh lớn** là trung tâm.
- **Tham khảo:** gaonauwedding.com, wedding.guustudio.vn. Đây là đề xuất của sale, **chưa hỏi khách**. Chỉ lấy cảm hứng về bố cục và nhịp, không sao chép giao diện, chữ hay ảnh.
- **Logo:** lấy từ Drive. Trước khi có logo thật thì dùng `public/images/temp-logo.png`, và ghi rõ đó là logo tạm.
- **Hiệu ứng:** dùng hệ `data-reveal` có sẵn trong `globals.css`, và phải tôn trọng `prefers-reduced-motion`.

---

### 5.1 Bảng màu (đề xuất demo, chưa phải nhận diện chính thức — chờ Q3)

Token trong `app/globals.css` (`@theme`). Không gõ mã hex trong component.

| Token | Hex | Dùng cho | Tương phản |
|---|---|---|---|
| `ivory` | #FFFCF7 | Nền chính | — |
| `cream` | #F7F0E6 | Nền section xen kẽ, thẻ | — |
| `beige` | #EADBC8 | Khối nhấn, chip đang chọn, ô tiêu đề album | — |
| `taupe` | #B89A7E | **Chỉ trang trí** (đường kẻ, hoa văn), không dùng cho chữ | 2.58:1 |
| `brown` | #7A5A44 | Tiêu đề phụ, icon, link, viền ô nhập | 6.08 trên ivory, 5.5 trên cream |
| `brown-deep` | #5C4332 | Nền nút CTA, footer | chữ trắng 9.11 |
| `ink` | #2F2520 | Chữ chính | — |
| `muted` | #6E6058 | Chữ phụ | 4.45 trên beige → **không** dùng trên beige |

Hai quy tắc bắt buộc:
- Viền ô nhập là `brown` 1px (đạt ≥ 3:1).
- Phần tử nền `beige` (chip đang chọn, nhãn) dùng chữ `ink`.

### 5.2 Hệ style theo vùng

| Style | Áp dụng | Ghi chú |
|---|---|---|
| Nature Distilled | Màu, chuyển động chậm ease-out toàn site | Không dùng Terracotta, Warm Clay, grain |
| Soft UI Evolution | Thẻ, form, chip | Chỉ lấy bóng mềm + bo góc, không dùng bảng màu pastel |
| Carousel ghim theo cuộn | 4 mẫu váy cưới | Các mẫu xếp một hàng; cuộn trong section thì kích hoạt mẫu kế tiếp. Mẫu đang chọn rộng và cao hơn, hiện loại (may đo/cho thuê), tên, mô tả, "Tư vấn váy này" đè lên ảnh; mẫu khác chỉ hiện ảnh. Thanh tiến độ + số thứ tự căn giữa. Bấm ảnh / số / phím ←→ cũng chuyển được; tắt hiệu ứng khi reduced motion |
| Editorial Grid | **Chỉ album** | Collage bất đối xứng (lưới 24×24, tối đa 9 ảnh, 2 ảnh lớn ở giữa, tiêu đề serif nghiêng ở cột trái, số khung hình góc dưới phải); quá 9 ảnh thì nút "Xem thêm" mở lightbox từ ảnh kế tiếp, lưới không dài thêm. Mobile: lưới 2 cột, cứ 3 ảnh có 1 ảnh ngang. Tiêu đề căn giữa; một thanh lọc duy nhất 7 tab (Tất cả | Hàn Quốc, Vintage, Hiện đại | Studio, Ngoại cảnh, Phim trường), bật/tắt từng tab, kết hợp được 1 concept + 1 địa điểm; thanh dính (sticky) dưới header khi cuộn trong album. Lightbox khoá cuộn trang. Váy cưới **không** dùng |
| Hero-Centric | **Chỉ hero** | Ảnh cưới lớn, tên thương hiệu, CTA "Đặt lịch tư vấn". Không glow/pulse CTA |
| Carousel ghim theo cuộn | 5 dịch vụ | Đúng thứ tự mục 3. Thẻ giữa lớn, 2 thẻ mỗi bên thu nhỏ xếp sau. Cuộn trong section thì thẻ trượt phải → trái và kích hoạt dịch vụ kế tiếp; nội dung dịch vụ đang chọn hiện dưới carousel. Bấm thẻ / chấm / mũi tên cũng chuyển được; tắt hiệu ứng khi reduced motion |
| Micro-interactions | Bộ lọc kép, lightbox (Esc/X/vuốt), "Tư vấn váy này" chọn sẵn form, trạng thái gửi/thành công/lỗi, thanh 4 nút | Thanh liên hệ không che nút gửi |
| Accessible & Ethical | Nền tảng | Vùng bấm 44×44, label, focus rõ, alt tiếng Việt, reduced motion, tương phản |

**Tránh:** Vintage Analog, Exaggerated Minimalism, Minimalist Monochrome, Parallax Storytelling, Social Proof-Focused, Organic Biophilic. "Vintage" là concept ảnh, không phải style giao diện.

---

## 6. Yêu cầu phi chức năng

- Tiếng Việt toàn bộ, `<html lang="vi">`, có đủ dấu.
- SEO local: metadata riêng cho từng trang, title kiểu "… | Áo cưới Jolie – Bảo Lộc", Open Graph image, JSON-LD `LocalBusiness` (chỉ dùng dữ liệu đã xác nhận ở mục 2).
- Hiệu năng: ảnh tối ưu (WebP/AVIF qua `next/image`), ảnh hero `priority`, lazy-load phần còn lại.
- Khả năng truy cập: ảnh có `alt` tiếng Việt mô tả đúng, form có label, đủ độ tương phản trên nền kem/be.

---

## 7. Lưu ý / điều cần tránh

Danh sách chi tiết nằm trong Google Doc (link ở mục 1). Doc này **riêng tư**, công cụ tự động không đọc được. Dev phải mở bằng tài khoản công ty và **chép từng điểm vào đây**:

- [ ] _(chưa chép, cần mở Google Doc)_

Các điều cần tránh suy ra từ chính phiếu:

- Không tự đặt **giá** khi chưa có bảng giá xác nhận.
- Không khẳng định **địa chỉ 803** như thông tin chắc chắn khi chưa xác nhận (có nguồn ghi 739).
- Không khẳng định **màu/logo** là nhận diện chính thức.
- Không bịa đánh giá, số liệu ("1000+ cặp đôi"…), giải thưởng hay tên khách hàng.
- Không đưa tên người liên hệ nội bộ ("phamty") lên web.

---

## 8. Câu hỏi mở, cần sale (Trọng Phúc) xác nhận

| # | Câu hỏi | Ảnh hưởng | Trạng thái |
|---|---|---|---|
| Q1 | Địa chỉ đúng là **803** hay **739** Trần Phú? (Banner trong kho ảnh của khách ghi "JOLIE WEDDING – 803 Trần Phú, B'Lao, Bảo Lộc" và "M10, đường D3, KDC Bảo Lộc Capital, Lộc Sơn" cho Jolie Baby/Family: nghiêng về 803 nhưng vẫn chờ sale xác nhận) | Footer, liên hệ, JSON-LD | Mở |
| Q2 | Có bảng giá các gói chưa? | F4 | Mở |
| Q3 | Màu/logo chính thức? File logo vector? | Toàn bộ UI | Mở |
| Q4 | Khách đồng ý xem demo chưa? (trường bắt buộc đang trống) | Có gửi demo được không | Mở |
| Q5 | Form gửi dữ liệu về đâu (email / Google Sheet / Zalo OA)? | F5 | Mở. Trong lúc chờ, demo chỉ xử lý giả lập ở server, **không** gửi dữ liệu cho bên thứ ba |
| Q6 | Giờ mở cửa chính xác? | Footer, JSON-LD | Mở |
| Q7 | Địa chỉ/thông tin phim trường M10 Bảo Lộc Capital và "phim trường Jolie" là một hay hai nơi? | F2, giới thiệu | Mở |
| Q8 | Hạn giao demo? (phiếu nhắc "SALE GHI HẠN") | Lịch làm | Mở |
| Q9 | Nội dung Google Doc "Lưu ý / điều cần tránh" | Mục 7 | Mở |
| Q10 | Khách có thích 2 website tham khảo không? (sale ghi "chưa hỏi khách") | Mục 5 | Mở |
| Q11 | Cần file logo gốc (vector/PNG nền trong). `public/images/temp-logo.png` là icon quả địa cầu, không phải logo Jolie; demo đang dùng logo chữ "JOLIE" dựng bằng font serif | Header, footer | Mở |
| Q12 | Tên/mã các mẫu váy và mẫu nào cho thuê / may đo. Hiện chỉ biết mã **KN011**, **JJ032** (in trên ảnh); 2 mẫu còn lại đang đặt tên tạm theo ảnh | F3 | Mở |

Khi có câu trả lời: cập nhật bảng mục 2/5/7, đổi trạng thái thành "Đã chốt (ngày, người xác nhận)", rồi sửa code.

---

## 9. Lịch sử thay đổi & phản hồi khách

| Ngày | Nội dung | Người |
|---|---|---|
| 14/12/2026 | Tạo tài liệu từ Phiếu Dev 96 | Dev |
| 14/12/2026 | Làm landing page một trang (8 section) theo brief "Editorial Wedding Lookbook"; chốt mục 4.1; thêm Q11, Q12; bỏ 2 ảnh lễ đám ngõ có tên thật của khách | Dev |
| 14/12/2026 | Chốt bảng màu & hệ style (mục 5.1, 5.2): Nature Distilled, Soft UI, Editorial Grid (album), Hero-Centric, Bento (dịch vụ), micro-interactions. Đề xuất demo, chưa phải nhận diện chính thức (Q3) | Dev |
| 14/12/2026 | Rà soát "AI slop" toàn trang: bỏ eyebrow lặp tiêu đề, số 01–05, thẻ icon USP, hoạ tiết hero (chữ chìm, huy hiệu xoay, nhành lá, ảnh nghiêng), thẻ nổi "Hoặc gọi ngay"; tiêu đề section dạng split/left; nhãn chữ thường. Nội dung và dữ liệu giữ nguyên | Dev |
| 14/12/2026 | Làm lại bố cục hero (trang tạp chí đôi: tiêu đề in hoa gối lên ảnh dọc, cụm 4 ảnh xếp lớp) và giới thiệu (2 ảnh xếp lớp, ảnh sau đen trắng; cột chữ giữa hai đường kẻ) theo ảnh mẫu khách gửi, chỉ lấy cấu trúc, không chép chữ/logo mẫu. Thay favicon quả địa cầu bằng monogram "J" tạm (Q11) | Dev |
| 14/12/2026 | Giới thiệu: giữ màu gốc cho cả 2 ảnh (bỏ đen trắng), thêm hiệu ứng nổi bồng bềnh (`.float-water`, tắt khi reduced motion) theo yêu cầu | Dev |
| 14/12/2026 | Dịch vụ (F4): thay lưới Bento bằng carousel ghim theo cuộn (5 thẻ, thẻ giữa lớn, nội dung dịch vụ đang chọn hiện bên dưới) theo ảnh mẫu khách gửi; cập nhật mục 4.1 và 5.2 | Dev |
| 14/12/2026 | Váy cưới (F3): áp hiệu ứng TiltedCard (React Bits, chuyển sang TS, không thêm thư viện) cho 4 thẻ váy, mặt trước hiện tên, bấm lật xem chi tiết; lưới 1 cột ở mobile để mặt sau đủ chỗ. Giới thiệu (F1): rút gọn cột chữ còn tiêu đề + một đoạn (gộp 4 USP vào đoạn) + link, cân với cụm ảnh theo bản thiết kế khách gửi | Dev |
| 14/12/2026 | Album (F2): làm lại lưới thành collage theo ảnh mẫu khách gửi (9 ảnh/trang, nút "Xem thêm" khi nhiều ảnh); tiêu đề và 2 thanh lọc căn giữa, cùng một hàng; bỏ đoạn dẫn. Lightbox khoá cuộn trang khi mở (áp dụng cho mọi album/bộ sưu tập ảnh về sau) | Dev |
| 14/12/2026 | Album (F2): gộp 2 thanh lọc thành 1 thanh 6 tab (bỏ tab "Tất cả": bấm lại tab đang chọn để bỏ lọc), vẫn lọc kép concept × địa điểm; thanh dính dưới header trong phạm vi section album | Dev |
| 14/12/2026 | Album (F2): thêm lại tab "Tất cả" ở đầu thanh lọc (bỏ cả 2 bộ lọc) | Dev |
| 15/12/2026 | Dịch vụ (F4): carousel xếp vòng, thẻ nào đang chọn cũng có đủ 2 thẻ mỗi bên; màn rộng (≥1024px, ≥1600px) trải thẻ rộng hơn để bỏ khoảng trống thừa hai bên | Dev |
| 15/12/2026 | Dịch vụ (F4): thẻ desktop rộng hơn (khung ảnh ngang 4:3) để carousel phủ bề ngang. Váy cưới (F3): thay lưới TiltedCard bằng carousel ghim theo cuộn theo ảnh mẫu khách gửi (mẫu đang chọn to hơn, chữ đè lên ảnh); cập nhật mục 5.2 | Dev |
| 15/12/2026 | Hero (F1): tiêu đề "Lưu giữ yêu thương" dùng hiệu ứng EchoText (React Bits, chuyển sang TS, không thêm thư viện; màu vọng taupe, tắt khi reduced motion) theo yêu cầu; chiều cao hero trên desktop chặn tối đa 52rem để màn lớn không bị kéo cao | Dev |
| 15/12/2026 | Header mobile (F7): menu mở ra phủ toàn màn hình dưới thanh header, khoá cuộn trang bằng `lockScroll()` khi đang mở | Dev |
| 15/12/2026 | Form (F5): thêm ô đồng ý được liên hệ (bắt buộc, kiểm tra ở client và server) theo yêu cầu | Dev |
| 15/12/2026 | Header và mục "Khám phá" ở footer (F1): xếp lại menu theo đúng thứ tự section: Trang chủ, Dịch vụ, Album, Váy cưới, Liên hệ | Dev |
| 15/12/2026 | Album (F2): nút "Xem thêm" mở lightbox xem ảnh lớn từ ảnh kế tiếp (thay cho mở rộng lưới thêm 9 ảnh và nút "Thu gọn album") theo yêu cầu; cập nhật mục 4.1 và 5.2 | Dev |
