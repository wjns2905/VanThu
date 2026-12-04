# Kế hoạch Triển khai Website SoloMate (`PLAN.md`)

## 1. Mục tiêu
Xây dựng website **SoloMate** ("Đi một mình, không đi lẻ loi") — nền tảng kết nối solo travelers tìm bạn đồng hành, bám sát 100% tài liệu đặc tả `tài liệu/Chi tiết sản phẩm Solomate-4.pdf`, triển khai tĩnh hoàn toàn để host miễn phí trên **GitHub Pages**.

## 2. Kiến trúc & Cấu trúc thư mục
- `tài liệu/`: Tài liệu gốc PDF và ảnh mẫu trích xuất (`logo-solomate-mau.png`, `hero-background-mau.png`).
- `docs/`: `DESIGN.md` (token 3 tầng), `PLAN.md`, `TASK.md`.
- `public/assets/`: Toàn bộ hình ảnh asset đồng nhất phong cách art (pastel watercolor anime / Ghibli-inspired) sinh qua ChatGPT.
- `src/`: React + TypeScript + Vite + Tailwind CSS, sử dụng `HashRouter` tương thích tuyệt đối với GitHub Pages.
- `.github/workflows/deploy.yml`: GitHub Actions workflow tự động build và deploy lên GitHub Pages miễn phí.

## 3. Các phân hệ chức năng theo tài liệu
1. **Trang chủ (`/`)**: Hero banner (35% viewport), How SoloMate Works (4 bước), 5 chuyến đi đang mở ghép (45% feed weight), 5 USP, Testimonials, Form nhận tư vấn & Footer.
2. **Chi tiết chuyến đi (`/tour/:slug`)**: Chi phí đã gồm / chưa gồm, lịch trình từng ngày, danh sách thành viên & gửi kết nối.
3. **Ghép kèo (`/ghep-keo`)**: Thanh tìm kiếm & bộ lọc nâng cao (ưu tiên ghép cùng giới, chỉ hiện hồ sơ đã xác thực), 5 phong cách du lịch, Thẻ ghép kèo với độ tương thích (%), Bảng câu hỏi kỳ vọng, và Trang Quản lý lịch trình & giờ riêng tư (xanh dương = đi chung, xanh lá = riêng tư "đang bận").
4. **Gợi ý lịch trình (`/goi-y-lich-trinh`)**: Bộ lọc Bắc - Trung - Nam, 15 tour Di sản - Văn hoá kèm giờ mở cửa, giá vé, nút `[Ghép kèo cho tour này →]`.
5. **Khẩn cấp Premium (`/khan-cap`)**: Gói bảo hiểm 50.000đ/ngày, liên hệ người thân, nút SOS 1 chạm, Bản đồ an toàn (công an, bệnh viện, trạm y tế), nút "Tôi đã đến nơi", số khẩn cấp 113/114/115.
6. **Review (`/review`)**: Chấm sao (tour, dịch vụ, bạn đồng hành), viết cảm nhận & đăng ảnh, cộng xu (10 xu + thêm khi có ảnh) đổi ưu đãi gói Premium, kiểm duyệt quy tắc.
7. **Đăng ký / Đăng nhập (`/auth`)**: SĐT OTP + đối chiếu CCCD (chỉ hiện nhãn "Đã xác thực"), bổ sung hồ sơ & bảng câu hỏi kỳ vọng.
