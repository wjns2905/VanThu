# SoloMate Design System (`DESIGN.md`)

> Phong cách: **Du lịch thiên nhiên, nhẹ nhàng, đáng tin cậy** — Kết hợp ảnh chụp địa điểm thực tế (không watermark) với đồ họa phẳng hiện đại (modern flat editorial graphics, không dùng phong cách anime) trên bảng màu pastel trích xuất từ logo SoloMate.

## 1. Kiến trúc Token 3 Tầng (Primitive → Semantic → Component)

### Tầng 1: Primitive Tokens (Trích xuất từ Logo & Minh họa mẫu trong PDF)
- **Cream Canvas**:
  - `--color-cream-50`: `#FEFCF6` (Nền logo gốc)
  - `--color-cream-100`: `#F7F3E9` (Nền phụ ấm áp)
  - `--color-cream-200`: `#ECE5D5` (Viền nhẹ / divider)
- **Pastel Sky Blue**:
  - `--color-sky-100`: `#E3F0FA`
  - `--color-sky-300`: `#A7CCE6`
  - `--color-sky-500`: `#74A7D0` (Màu chữ "Solo" trong logo)
  - `--color-sky-700`: `#2F6894` (Đạt WCAG AA trên nền sáng)
- **Pastel Sage Green**:
  - `--color-sage-100`: `#E4F2E8`
  - `--color-sage-300`: `#B5D3BC`
  - `--color-sage-500`: `#8FB597` (Màu chữ "e" cuối logo)
  - `--color-sage-700`: `#2F6B4E` (Đạt WCAG AA trên nền sáng)
- **Jade / Teal (Xanh ngọc)**:
  - `--color-jade-100`: `#E1F2EE`
  - `--color-jade-300`: `#9DC6BD` (Màu vòng la bàn logo)
  - `--color-jade-600`: `#3D8377`
  - `--color-jade-800`: `#1F4F48`
- **Slate Ink (Văn bản & Tương phản)**:
  - `--color-ink-900`: `#1A2F33` (Tiêu đề chính — Contrast > 12:1 trên nền kem)
  - `--color-ink-700`: `#354C52` (Nội dung chính — Contrast > 8:1 trên nền kem)
  - `--color-ink-500`: `#5B7075` (Phụ đề / caption — Contrast > 4.9:1 trên nền kem)
- **Semantic Alert**:
  - `--color-sos-600`: `#C94242` (Nút SOS khẩn cấp & cảnh báo an toàn)
  - `--color-amber-600`: `#B5781E` (Xu thưởng & đánh giá sao)

### Tầng 2: Semantic Tokens
- `--bg-canvas`: `var(--color-cream-50)`
- `--bg-surface`: `#FFFFFF`
- `--bg-surface-muted`: `var(--color-cream-100)`
- `--bg-brand-soft`: `var(--color-jade-100)`
- `--bg-shared-slot`: `var(--color-sky-100)` (Khung giờ đi chung — xanh dương)
- `--bg-private-slot`: `var(--color-sage-100)` (Khung giờ riêng tư — xanh lá)
- `--text-primary`: `var(--color-ink-900)`
- `--text-secondary`: `var(--color-ink-700)`
- `--text-muted`: `var(--color-ink-500)`
- `--border-subtle`: `var(--color-cream-200)`

### Tầng 3: Component Tokens
- `--radius-card`: `18px`
- `--radius-pill`: `9999px`
- `--shadow-soft`: `0 8px 30px -10px rgba(31, 79, 72, 0.10)`
- `--shadow-hover`: `0 16px 36px -12px rgba(47, 104, 148, 0.18)`
- `--transition-ui`: `180ms cubic-bezier(0.22, 1, 0.36, 1)`

## 2. Typography
- **Display / Headings / Brand**: `'Montserrat', sans-serif` (trọng lượng 600–800)
- **Body / UI**: `'Be Vietnam Pro', sans-serif` (hỗ trợ dấu tiếng Việt rõ nét, không chân, dễ đọc)

## 3. Tỷ lệ bố cục trang chủ (theo mục 5.1.3 trong PDF)
- **Header & Công cụ phụ / Footer**: ~20%
- **Hero Banner & Slogan**: ~35% diện tích vùng trọng tâm
- **Danh sách Thẻ ghép kèo / Chuyến đi trọng tâm (Feed Cards)**: ~45% diện tích
