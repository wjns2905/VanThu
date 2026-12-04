# SoloMate — Đi một mình, không đi lẻ loi

Website kết nối **solo travelers** tìm bạn đồng hành cùng gu, cùng lịch trình — tích hợp đặt vé máy bay, tàu hỏa, xe khách, taxi ghép chuyến, khách sạn/homestay ở ghép tiết kiệm 50%, nhà hàng ẩm thực và khu vui chơi.

## 1. Cấu trúc thư mục

```text
VanThu/
├── .github/workflows/deploy.yml   # Tự động kiểm thử, build & deploy miễn phí lên GitHub Pages
├── tài liệu/                      # Tài liệu đặc tả sản phẩm gốc (PDF) & ảnh mẫu
│   ├── Chi tiết sản phẩm Solomate-4.pdf
│   └── mau-thiet-ke/
│       ├── logo-solomate-mau.png
│       └── hero-background-mau.png
├── docs/                          # Tài liệu thiết kế & kế hoạch kỹ thuật
│   ├── DESIGN.md
│   ├── PLAN.md
│   └── TASK.md
├── public/                        # Tài nguyên tĩnh (ảnh thật địa điểm + đồ họa hiện đại)
│   ├── assets/
│   │   ├── brand/
│   │   ├── hero/
│   │   ├── graphics/
│   │   ├── avatars/
│   │   ├── tours/
│   │   └── itineraries/
│   ├── 404.html                   # SPA fallback cho GitHub Pages
│   └── .nojekyll
└── src/                           # Mã nguồn React + TypeScript + Tailwind CSS
    ├── components/                # Navbar, Footer, BookingsDrawer, PartnerLogo, Badges
    ├── context/                   # AppStateContext
    ├── data/                      # Chuyến đi, lịch trình Bắc-Trung-Nam, 29 đối tác du lịch, đánh giá
    ├── pages/                     # Trang chủ, Chi tiết tour, Ghép kèo, Đặt vé & Lưu trú, Lịch trình, Khẩn cấp, Review, Auth
    ├── styles/                    # Design tokens 3 tầng & stylesheet
    ├── types/                     # TypeScript interfaces
    └── utils/                     # Tính độ tương thích & định dạng tiền tệ
```

## 2. Chạy cục bộ

```bash
npm install
npm run dev
```

Kiểm tra lint, unit test và build bản tĩnh:

```bash
npm run lint
npm test
npm run build
npm run preview
```

## 3. Đưa lên GitHub & Host miễn phí với GitHub Pages (3 bước)

1. **Tạo repository mới trên GitHub** (ví dụ: `solomate-web`), chọn chế độ **Public** (GitHub Pages miễn phí cho repo Public).
2. **Đẩy mã nguồn từ máy lên GitHub:**
   ```bash
   git remote add origin https://github.com/<TEN-TAI-KHOAN-CUA-BAN>/<TEN-REPO>.git
   git push -u origin main
   ```
3. **Bật GitHub Pages bằng GitHub Actions:**
   - Vào repository trên GitHub → chọn **Settings** → **Pages**.
   - Ở mục **Build and deployment → Source**, đổi từ `Deploy from a branch` sang **GitHub Actions**.
   - Sau khoảng 1–2 phút, workflow [.github/workflows/deploy.yml](.github/workflows/deploy.yml) sẽ chạy xong và cung cấp đường dẫn web miễn phí dạng:
     `https://<TEN-TAI-KHOAN-CUA-BAN>.github.io/<TEN-REPO>/`
