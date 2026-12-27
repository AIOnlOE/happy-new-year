# Đêm giao thừa dành cho em · 2027

Một website quà tặng năm mới 2027 mang phong cách **romantic cinematic**, dẫn dắt người nhận qua 5 cảnh cảm xúc:
1. **Mở đầu — Đêm dành cho em**: Bầu trời đêm lấp lánh, lời dẫn cá nhân hoá và nút bắt đầu hành trình.
2. **Đếm ngược giao thừa**: Đếm ngược chính xác tới **00:00:00 ngày 01/01/2027 theo giờ Việt Nam (`Asia/Ho_Chi_Minh`)**, độc lập hoàn toàn với múi giờ trên máy người xem. Tự động chuyển sang trạng thái năm mới đúng thời khắc 00:00 mà không cần tải lại trang.
3. **Kỷ niệm — Gallery Polaroid**: Trưng bày ảnh thật theo phong cách Polaroid / scrapbook, giữ nguyên tỉ lệ ảnh gốc (dọc, ngang, vuông), hỗ trợ lightbox xem lớn, bàn phím và vuốt tay trên điện thoại.
4. **Happy New Year 2027 — Pháo hoa tương tác**: Lời chúc năm mới và pháo hoa Canvas 2D tương tác theo vị trí chạm/click (bao gồm pháo hoa hình trái tim), tôn trọng `prefers-reduced-motion`.
5. **Phong thư — Bức thư cuối**: Phong thư niêm phong mở ra mượt mà, hiển thị lá thư cá nhân hoá và tự làm dịu nhẹ âm lượng nhạc nền khi đang đọc thư.

---

## Mục lục hướng dẫn nhanh

1. [Cài đặt và chạy trên máy (Local)](#1-cài-đặt-và-chạy-trên-máy-local)
2. [Chế độ Demo để xem trước giao thừa](#2-chế-độ-demo-để-xem-trước-giao-thừa)
3. [Tuỳ chỉnh tên, lời chúc và bức thư](#3-tuỳ-chỉnh-tên-lời-chúc-và-bức-thư)
4. [Thêm, sửa và tối ưu ảnh kỷ niệm thật](#4-thêm-sửa-và-tối-ưu-ảnh-kỷ-niệm-thật)
5. [Cài đặt và kiểm tra nhạc nền MP3](#5-cài-đặt-và-kiểm-tra-nhạc-nền-mp3)
6. [Kiểm tra lỗi khi thiếu ảnh hoặc thiếu nhạc](#6-kiểm-tra-lỗi-khi-thiếu-ảnh-hoặc-thiếu-nhạc)
7. [Đưa code lên GitHub và deploy lên Vercel](#7-đưa-code-lên-github-và-deploy-lên-vercel)
8. [Lưu ý quan trọng về quyền riêng tư](#8-lưu-ý-quan-trọng-về-quyền-riêng-tư)
9. [Ghi chú lựa chọn kỹ thuật](#9-ghi-chú-lựa-chọn-kỹ-thuật)

---

## 1. Cài đặt và chạy trên máy (Local)

Yêu cầu máy tính đã cài **Node.js (khuyến nghị bản LTS 20+)** và **npm**.

### Cài đặt thư viện (dependencies)
Mở terminal tại thư mục dự án và chạy:

```bash
npm install
```

### Chạy website ở chế độ phát triển (local dev)

```bash
npm run dev
```

Mở đường dẫn hiển thị trên terminal (thường là `http://localhost:5173`).

### Kiểm tra kiểu TypeScript và test tự động

```bash
npm run typecheck
npm test
```

### Build bản production và xem thử bản build

```bash
npm run build
npm run preview
```

Thư mục đầu ra sau khi build là `dist/`.

---

## 2. Chế độ Demo để xem trước giao thừa

Mặc định website luôn chạy theo **thời gian thực** với mốc cố định `2027-01-01 00:00:00` giờ Việt Nam (`Asia/Ho_Chi_Minh`).

Để xem trước toàn bộ 5 cảnh (kể cả khi chưa tới giao thừa 2027):
- **Cách bật**: Thêm `?demo=true` vào cuối URL, ví dụ:
  - Khi chạy local: `http://localhost:5173/?demo=true`
  - Sau khi deploy: `https://ten-mien-cua-ban.vercel.app/?demo=true`
- Bấm vào nút **CHẾ ĐỘ DEMO** (hoặc **Demo** trên màn hình nhỏ) ở góc trên bên trái để mở rộng bảng điều khiển, bạn có thể:
  - **Giờ thật 2027**: Xem lại đồng hồ đếm ngược thật (không hề làm thay đổi mốc thời gian thật).
  - **Thử đếm 10s**: Chạy thử bộ đếm ngược 10 giây để kiểm tra khoảnh khắc 00:00 tự chuyển sang Pháo hoa năm mới.
  - **Giao thừa 2027**: Bật ngay trạng thái sau giao thừa để xem pháo hoa và mở thư.
  - Chuyển nhanh giữa 5 cảnh (`1. Mở đầu` → `5. Bức thư`).
- **Cách tắt**: Xoá `?demo=true` khỏi đường dẫn (mở lại URL gốc bình thường). Khi gửi tặng người yêu, hãy gửi link **không có** `?demo=true`.

---

## 3. Tuỳ chỉnh tên, lời chúc và bức thư

Tất cả nội dung chữ đều nằm gọn trong thư mục `src/data/`, không cần sửa code giao diện:

### Đổi tên người nhận, người gửi, lời mở đầu và lời chúc
Mở file `src/data/siteConfig.ts`:
- `recipientName`: Tên hoặc biệt danh người nhận (ví dụ `'Minh Anh'`).
- `senderName`: Tên hoặc cách xưng hô của bạn (ví dụ `'Anh Khánh'`).
- `websiteTitle`: Tiêu đề hiển thị trên tab trình duyệt.
- `intro`: Chỉnh `eyebrow`, `title`, `lead` (*"Có một đêm đặc biệt..."*), `message`, `startButton`.
- `countdown`: Chỉnh lời nhắn chờ giao thừa và thông điệp sau giao thừa.
- `newYear`: Chỉnh `headlinePrefix`, `wish` (lời chúc năm mới riêng), `tapHint`.
- `specialLink`: Nếu bạn có một link kỷ niệm riêng (ví dụ album ảnh riêng, video lời chúc...), điền vào `url` (`https://...`) và `label`. **Nếu để `url: ''`, nút này sẽ tự động ẩn đi.**
- `footer`: Chỉnh dòng chữ nhỏ cuối trang.

### Đổi nội dung bức thư cuối
Mở file `src/data/letter.ts`:
- `envelopeHint`: Dòng gợi ý trước khi mở phong thư (mặc định: *"Anh còn một điều muốn nói với em…"*).
- `opening`: Lời mở đầu lá thư (tự động lấy `siteConfig.recipientName`, hoặc bạn có thể ghi tay riêng).
- `paragraphs`: Mảng các đoạn văn trong bức thư — có thể thêm, xoá hoặc viết dài/ngắn tuỳ ý.
- `closing`: Câu kết thư.
- `signature`: Chữ ký cuối thư (hỗ trợ xuống dòng bằng `\n`).
- `postscript`: Dòng tái bút nhỏ (hoặc để `''` nếu không cần).

---

## 4. Thêm, sửa và tối ưu ảnh kỷ niệm thật

### Bước 1: Chuẩn bị và tối ưu ảnh
- **Định dạng khuyến nghị**: `.jpg` (JPEG) hoặc `.webp`.
- **Kích thước khuyến nghị**: Khoảng **1200–1600px** ở cạnh dài.
- **Dung lượng khuyến nghị**: Khoảng **150–400KB / ảnh** để điện thoại mở nhanh, không bị giật lag khi lướt.
- **Tỉ lệ ảnh**: Website **không ép tất cả ảnh về một tỉ lệ**. Ảnh dọc, ảnh ngang và ảnh vuông đều hiển thị đúng tỉ lệ gốc để không bị cắt mất khuôn mặt hay méo hình.
- Luôn giữ lại bản ảnh gốc chất lượng cao ở thư mục riêng ngoài dự án nếu cần lưu trữ lâu dài.

### Bước 2: Đưa ảnh vào dự án
Copy ảnh thật của hai bạn vào thư mục:
```text
public/assets/photos/
```
Ví dụ: `photo-01.jpg`, `photo-02.jpg`, `photo-03.jpg`, ...

### Bước 3: Thêm, xoá, đổi thứ tự, sửa caption và alt text
Mở file `src/data/photos.ts`:
- **Thêm ảnh**: Thêm một object mới vào mảng `photos`.
- **Xoá ảnh**: Xoá object tương ứng khỏi mảng `photos`.
- **Đổi thứ tự**: Đổi vị trí các object trong mảng `photos`.
- **Sửa chữ hiển thị**:
  - `src`: Đường dẫn từ `public/`, ví dụ `'/assets/photos/photo-01.jpg'`.
  - `caption`: Chú thích ngắn dưới khung Polaroid.
  - `date`: Mốc thời gian nhỏ (tuỳ chọn).
  - `note`: Dòng tâm sự hiển thị thêm khi chạm để mở ảnh lớn trong Lightbox (tuỳ chọn).
  - `alt`: Mô tả nội dung ảnh cho trình đọc màn hình (accessibility).
  - `orientation`: Chọn `'portrait'` (ảnh dọc), `'landscape'` (ảnh ngang) hoặc `'square'` (ảnh vuông) để khung chờ trước khi ảnh tải khớp bố cục nhất.
  - `tiltDeg`: Độ nghiêng nhẹ của tấm Polaroid (ví dụ `-2.5` đến `2.5`).

---

## 5. Cài đặt và kiểm tra nhạc nền MP3

Nhạc nền được cấu hình cố định từ **một nguồn duy nhất**:

- **Vị trí file thực tế trong dự án**: `public/assets/audio/music.mp3`
- **Đường dẫn trình duyệt truy cập**: `/assets/audio/music.mp3`
- **Định dạng**: `.mp3`
- **Khuyến nghị bitrate & dung lượng**: Bitrate **128–192 kbps**, dung lượng gọn khoảng **2–5 MB** để tải mượt trên 4G/5G và không làm nặng trang.
- **Cách thay bài nhạc**: Đổi tên file MP3 bạn chọn thành `music.mp3` và đặt vào `public/assets/audio/music.mp3` (ghi đè file cũ nếu có). Bạn có thể điều chỉnh âm lượng mặc định (mặc định `0.25` = 25%) trong `src/data/audio.ts`.
- **Cách kiểm tra file nhạc hoạt động**:
  1. Chạy `npm run dev` hoặc `npm run preview`.
  2. Khi mới tải trang, nhạc **không** tự phát (tuân thủ chính sách autoplay của trình duyệt).
  3. Nhấn **"Bắt đầu hành trình"** hoặc bấm nút **"Nhạc nền"** ở góc trên bên phải.
  4. Kiểm tra nhạc fade-in êm ái, lặp lại (`loop`) khi hết bài, giảm nhẹ khi mở bức thư (nếu đang phát), và **không tự bật lại** sau khi bạn bấm tắt.
- **Lưu ý bản quyền**: Nếu bạn deploy website ở chế độ truy cập công khai bằng link, hãy ưu tiên sử dụng bản nhạc không bản quyền, nhạc tự thu/tự đàn hoặc kiểm tra kỹ quyền sử dụng bài hát để tránh bị gỡ/chặn tài nguyên.

---

## 6. Kiểm tra lỗi khi thiếu ảnh hoặc thiếu nhạc

Website được thiết kế để **không bao giờ sập (crash)** khi thiếu file media:
- **Khi thiếu hoặc lỗi file ảnh**:
  - Khung Polaroid và Lightbox sẽ hiển thị thẻ placeholder tinh tế kèm tên đường dẫn ảnh đang thiếu, tuyệt đối không hiện icon ảnh gãy mặc định của trình duyệt. Các ảnh khác vẫn xem bình thường.
  - Cách tự kiểm tra: Tạm đổi `src` một ảnh trong `src/data/photos.ts` sang đường dẫn không tồn tại (ví dụ `'/assets/photos/missing.jpg'`) rồi mở Gallery và Lightbox để xác nhận placeholder hoạt động ổn định.
- **Khi thiếu hoặc hỏng file nhạc `/assets/audio/music.mp3`**:
  - Nút nhạc ở góc trên bên phải chuyển sang trạng thái **"Chưa có nhạc"** (bị khoá hợp lý) và hiện một thông báo nhỏ có thể đóng được. Toàn bộ 5 cảnh khác vẫn chạy bình thường.
  - Cách tự kiểm tra: Khi chưa đặt `music.mp3` vào `public/assets/audio/`, chạy website và nhấn "Bắt đầu hành trình" hoặc kiểm tra góc trên bên phải để xác nhận nút nhạc chuyển sang trạng thái không khả dụng mà không báo lỗi trang.

---

## 7. Đưa code lên GitHub và deploy lên Vercel

> **Lưu ý:** Antigravity không tự đăng nhập vào tài khoản GitHub/Vercel của bạn. Bạn cần tự thực hiện các bước đăng nhập và bấm xác nhận bên dưới.

### Bước A: Đưa source code lên GitHub (nên tạo Repo Private nếu muốn)
1. Đăng nhập tài khoản [GitHub](https://github.com).
2. Nhấn **New repository**, đặt tên (ví dụ `new-year-2027-for-you`).
3. Chọn **Private** (nếu muốn giữ kín source code) hoặc Public, sau đó nhấn **Create repository**. (Không cần tạo sẵn README hay `.gitignore` vì dự án đã có sẵn).
4. Trên máy bạn (đã cài Git), mở terminal tại thư mục dự án và chạy:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Dem giao thua danh cho em 2027"
   git branch -M main
   git remote add origin https://github.com/<TEN_TAI_KHOAN>/<TEN_REPO>.git
   git push -u origin main
   ```
   *(Kiểm tra trước khi push rằng không có file `.env` hoặc thông tin nhạy cảm nào được đưa vào repo — `.gitignore` đã loại trừ sẵn `node_modules/`, `dist/`, `.env*`).*

### Bước B: Import project vào Vercel và Deploy
1. Đăng nhập [Vercel](https://vercel.com) bằng tài khoản GitHub của bạn (bấm xác nhận cấp quyền truy cập repo nếu Vercel yêu cầu).
2. Nhấn **Add New... → Project**.
3. Chọn repository `new-year-2027-for-you` vừa tạo và nhấn **Import**.
4. Kiểm tra cấu hình build (Vercel thường tự nhận diện Vite):
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Environment Variables**: Không cần thêm biến môi trường hay secret nào.
5. Nhấn **Deploy** và chờ khoảng 1 phút.

### Bước C: Kiểm tra website sau khi Deploy
1. Mở đường dẫn `.vercel.app` mà Vercel cấp.
2. Mở bằng `?demo=true` (ví dụ `https://your-site.vercel.app/?demo=true`) trên cả **điện thoại** và **máy tính** để kiểm tra:
   - Mọi ảnh kỷ niệm tải đủ và đúng tỉ lệ.
   - Nhạc nền phát êm khi nhấn Bắt đầu.
   - Chế độ thử đếm 10s, pháo hoa khi chạm màn hình, và mở phong thư.
   - Link chia sẻ preview (Open Graph image `/assets/og/og-image.jpg`).
3. Khi mọi thứ hoàn hảo, **bỏ `?demo=true`** để kiểm tra đúng trạng thái thời gian thực trước khi gửi link cho người ấy.

---

## 8. Lưu ý quan trọng về quyền riêng tư

- **Repo GitHub Private chỉ bảo vệ mã nguồn** khỏi người khác xem trên GitHub, **không** biến website trên Vercel thành website có mật khẩu.
- Một website deploy lên Vercel ở chế độ mặc định là **public**: bất kỳ ai có đường dẫn đều có thể truy cập được.
- Toàn bộ file ảnh trong `public/assets/photos/` và file nhạc trong `public/assets/audio/` có thể được truy cập trực tiếp qua URL tĩnh (ví dụ `/assets/photos/photo-01.jpg`).
- Thẻ `noindex, nofollow` đã được gắn sẵn để hạn chế công cụ tìm kiếm lập chỉ mục, nhưng **không phải là biện pháp bảo mật**.
- **Khuyến nghị**: Chỉ sử dụng những bức ảnh kỷ niệm an toàn, không chứa thông tin riêng tư nhạy cảm. Nếu cần bảo vệ truy cập thực sự, cần bổ sung lớp xác thực (authentication) phía server hoặc Vercel Password Protection (gói trả phí).

---

## 9. Ghi chú lựa chọn kỹ thuật

- **Tỉ lệ ảnh Polaroid**: Ảnh trong Gallery hiển thị theo đúng tỉ lệ tự nhiên (`w-full h-auto`) thay vì cắt cứng (crop) về một khung cố định, giúp giữ trọn khuôn mặt dù ảnh là dọc, ngang hay vuông.
- **Tối ưu tải ban đầu**: `music.mp3` dùng `preload="none"` và các ảnh ngoài màn hình đầu dùng `loading="lazy"`, tránh tải dồn toàn bộ media cùng lúc trên mạng di động.
- **Pháo hoa cảm ứng mượt mà**: Dùng duy nhất sự kiện `pointerdown` và đặt `<canvas>` ở chế độ `pointer-events: none` giúp mỗi lần chạm chỉ bắn một quả pháo hoa đúng vị trí chạm, không che nút bấm và tự dừng vòng lặp vẽ khi chuyển sang tab khác.
