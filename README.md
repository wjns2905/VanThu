# SoloMate — Đi một mình, không đi lẻ loi

Website cộng đồng kết nối **solo travelers** tìm bạn đồng hành cùng gu, cùng lịch trình, chia sẻ chi phí và nâng cao an toàn trên mỗi chuyến đi.

## 1. Cấu trúc thư mục

```
VanThu/
├── .github/workflows/deploy.yml   # Tự động build & deploy miễn phí lên GitHub Pages
├── tài liệu/                      # Tài liệu đặc tả sản phẩm gốc (PDF) & ảnh mẫu
│   ├── Chi tiết sản phẩm Solomate-4.pdf
│   └── mau-thiet-ke/
│       ├── logo-solomate-mau.png
│       └── hero-background-mau.png
├── docs/                          # Tài liệu kỹ thuật, Design System & kế hoạch
│   ├── DESIGN.md
│   ├── PLAN.md
│   └── TASK.md
├── public/                        # Tài nguyên tĩnh (assets đồng bộ phong cách art)
│   ├── assets/
│   │   ├── brand/
│   │   ├── hero/
│   │   ├── tours/
│   │   ├── itineraries/
│   │   └── avatars/
│   ├── 404.html                   # SPA fallback cho GitHub Pages
│   └── .nojekyll
└── src/                           # Mã nguồn ứng dụng React + TypeScript + Tailwind
    ├── components/                # Navbar, Footer, VerifiedBadge, CompatibilityPill
    ├── context/                   # AppStateContext (lưu trạng thái trên localStorage)
    ├── data/                      # Dữ liệu chuyến đi, lịch trình Bắc-Trung-Nam, review
    ├── pages/                     # Các trang chức năng theo tài liệu
    ├── styles/                    # Design tokens 3 tầng & stylesheet
    ├── types/                     # TypeScript interfaces
    └── utils/                     # Thuật toán tính độ tương thích & định dạng tiền tệ
```

## 2. Chạy kiểm thử cục bộ

```bash
npm install
npm run dev
```

Build bản tĩnh cho GitHub Pages:

```bash
npm run build
```

## 3. Hướng dẫn host miễn phí trên GitHub Pages

1. Tạo repository mới trên GitHub và push toàn bộ mã nguồn lên nhánh `main`.
2. Vào **Settings → Pages → Build and deployment → Source**, chọn **GitHub Actions**.
3. Workflow `.github/workflows/deploy.yml` sẽ tự động chạy `npm ci && npm run build` và xuất bản thư mục `dist/` miễn phí tại `https://<ten-tai-khoan>.github.io/<ten-repo>/`.
