import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, CheckCircle2, X } from 'lucide-react';

type PolicyDocKey =
  | 've-solomate'
  | 'hoi-dap'
  | 'quy-tac'
  | 'dieu-khoan'
  | 'bao-mat'
  | null;

const POLICY_DOCS: Record<Exclude<PolicyDocKey, null>, { title: string; body: string[] }> = {
  've-solomate': {
    title: 'Về SoloMate',
    body: [
      'SoloMate (“Đi một mình, không đi lẻ loi”) là nền tảng kết nối du khách đi một mình theo điểm đến, thời gian, ngân sách và phong cách du lịch.',
      'Chúng tôi tập trung vào sự minh bạch chi phí (chia sẻ tiền phòng tiết kiệm tới 50%), xác thực danh tính 2 lớp (SĐT OTP + CCCD) và tôn trọng không gian riêng tư của từng thành viên.',
    ],
  },
  'hoi-dap': {
    title: 'Hỏi đáp thường gặp',
    body: [
      '• Tôi có thể đi chung một phần hành trình không? Có, bạn có thể chọn đồng hành toàn bộ chuyến đi hoặc chỉ một phần hành trình (Part-time Companion).',
      '• Số CCCD của tôi có bị lộ không? Không. Số CCCD chỉ dùng để đối chiếu bảo mật, tuyệt đối không hiển thị công khai; hồ sơ chỉ hiện nhãn “Đã xác thực”.',
      '• Tôi có bị ép đi chung cả ngày không? Không. Trong mục Quản lý lịch trình & giờ riêng tư, bạn tự cài khung giờ đi chung (xanh dương) và khung giờ cá nhân (xanh lá).',
    ],
  },
  'quy-tac': {
    title: 'Quy tắc cộng đồng',
    body: [
      '1. Tôn trọng ranh giới, giờ giấc và khung giờ riêng tư của bạn đồng hành.',
      '2. Minh bạch chi tiêu, thống nhất trước các khoản chia chung (phòng ở, xe, vé tham quan).',
      '3. Đánh giá sau chuyến đi trung thực, tập trung vào hành vi thực tế để cộng đồng cùng kiểm chứng.',
    ],
  },
  'dieu-khoan': {
    title: 'Điều khoản sử dụng',
    body: [
      'Mỗi số điện thoại và CCCD chỉ được gắn với một tài khoản duy nhất nhằm ngăn ngừa tài khoản ảo.',
      'Tài khoản chưa xác thực bị hạn chế quyền gửi lời mời kết nối và nhắn tin cho tới khi hoàn tất 2 lớp xác thực.',
    ],
  },
  'bao-mat': {
    title: 'Chính sách bảo mật',
    body: [
      'Dữ liệu CCCD và liên hệ người thân khẩn cấp được mã hóa đối chiếu nội bộ. Thành viên khác chỉ nhìn thấy nhãn “Đã xác thực” và trạng thái “đang bận” ở các khung giờ riêng tư của bạn.',
    ],
  },
};

export function Footer() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [activeDoc, setActiveDoc] = useState<PolicyDocKey>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !destination.trim()) return;
    setSubmitted(true);
    setName('');
    setPhone('');
    setDestination('');
  };

  return (
    <footer className="mt-16 border-t border-[var(--border-subtle)] bg-[var(--color-cream-100)]">
      {/* CTA & Consultation Banner */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-[var(--color-jade-300)]/60 bg-white p-6 shadow-[var(--shadow-soft)] sm:p-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[var(--color-jade-100)] px-3 py-1 text-xs font-semibold text-[var(--color-jade-700)]">
              Sẵn sàng lên đường
            </span>
            <h2 className="font-display mt-3 text-2xl font-bold leading-snug text-[var(--color-ink-900)] sm:text-3xl">
              Sẵn sàng cho chuyến đi tiếp theo? Tìm bạn đồng hành ngay hôm nay.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-700)]">
              Đăng ký xác thực nhanh trong 2 phút hoặc để lại thông tin để đội ngũ SoloMate tư vấn kèo ghép phù hợp nhất với lịch trình của bạn.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/auth" className="btn-primary text-sm">
                Đăng ký ngay
              </Link>
              <a href="#form-tu-van" className="btn-secondary text-sm">
                Nhận tư vấn
              </a>
            </div>
          </div>

          <div
            id="form-tu-van"
            className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:p-6 lg:col-span-6"
          >
            <h3 className="font-display text-base font-bold text-[var(--color-ink-900)]">
              Form nhận tư vấn ghép chuyến miễn phí
            </h3>
            {submitted ? (
              <div className="mt-4 flex items-start gap-3 rounded-xl border border-[var(--color-sage-300)] bg-[var(--color-sage-100)] p-4 text-sm text-[var(--color-sage-700)]">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
                <div>
                  <p className="font-semibold">Đã ghi nhận yêu cầu tư vấn!</p>
                  <p className="mt-1 text-xs">
                    Tư vấn viên SoloMate sẽ liên hệ qua số điện thoại của bạn trong vòng 15 phút làm việc.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="mt-2 text-xs font-semibold underline"
                  >
                    Gửi yêu cầu khác
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 grid gap-3">
                <div>
                  <label
                    htmlFor="consult-name"
                    className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]"
                  >
                    Họ tên
                  </label>
                  <input
                    id="consult-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ví dụ: Nguyễn Minh Anh"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink-900)]"
                  />
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="consult-phone"
                      className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]"
                    >
                      Số điện thoại
                    </label>
                    <input
                      id="consult-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0868xxxxxx"
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink-900)]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="consult-dest"
                      className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]"
                    >
                      Điểm muốn đến
                    </label>
                    <input
                      id="consult-dest"
                      type="text"
                      required
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      placeholder="Tà Xùa, Hà Giang, Đà Lạt..."
                      className="w-full rounded-xl border border-[var(--border-subtle)] bg-white px-3.5 py-2.5 text-sm text-[var(--color-ink-900)]"
                    />
                  </div>
                </div>
                <button type="submit" className="btn-primary mt-1 w-full text-sm">
                  Gửi thông tin nhận tư vấn
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Contact & Important Links */}
        <div className="mt-10 grid gap-8 border-t border-[var(--border-subtle)] pt-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <img
                src="./assets/brand/logo-mark.png"
                alt="Logo SoloMate"
                className="h-11 w-11 shrink-0 object-contain"
              />
              <div>
                <p className="font-display text-base font-bold text-[var(--color-ink-900)]">
                  SoloMate
                </p>
                <p className="text-xs text-[var(--color-ink-500)]">
                  SOLO TRAVEL COMMUNITY
                </p>
              </div>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-700)]">
              Tìm bạn đồng hành cùng gu, cùng lịch trình. Chia sẻ chi phí, an tâm hơn trên mỗi chuyến đi.
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-display text-sm font-bold text-[var(--color-ink-900)]">
              Liên hệ
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[var(--color-ink-700)]">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[var(--color-jade-700)]" />
                <span>Hotline: </span>
                <a href="tel:0868891439" className="font-semibold hover:underline">
                  0868891439
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-jade-700)]" />
                <span>Số 2 Phạm Văn Đồng, Cầu Giấy, Hà Nội</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[var(--color-jade-700)]" />
                <a
                  href="mailto:vubichnga6@gmail.com"
                  className="hover:underline"
                >
                  vubichnga6@gmail.com
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-sm font-bold text-[var(--color-ink-900)]">
              Liên kết quan trọng
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-ink-700)]">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDoc('ve-solomate')}
                  className="hover:text-[var(--color-jade-700)] hover:underline"
                >
                  Về SoloMate
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDoc('hoi-dap')}
                  className="hover:text-[var(--color-jade-700)] hover:underline"
                >
                  Hỏi đáp
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDoc('quy-tac')}
                  className="hover:text-[var(--color-jade-700)] hover:underline"
                >
                  Quy tắc cộng đồng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDoc('dieu-khoan')}
                  className="hover:text-[var(--color-jade-700)] hover:underline"
                >
                  Điều khoản sử dụng
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveDoc('bao-mat')}
                  className="hover:text-[var(--color-jade-700)] hover:underline"
                >
                  Chính sách bảo mật
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[var(--border-subtle)] pt-5 text-center text-xs text-[var(--color-ink-500)]">
          © {new Date().getFullYear()} SoloMate — Đi một mình, không đi lẻ loi.
        </div>
      </div>

      {/* Info Modal for Important Links */}
      {activeDoc && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="policy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-xs"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] pb-3">
              <h3
                id="policy-modal-title"
                className="font-display text-lg font-bold text-[var(--color-ink-900)]"
              >
                {POLICY_DOCS[activeDoc].title}
              </h3>
              <button
                type="button"
                aria-label="Đóng hộp thoại"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg p-1.5 text-[var(--color-ink-500)] hover:bg-[var(--color-cream-100)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--color-ink-700)]">
              {POLICY_DOCS[activeDoc].body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="btn-primary px-5 py-2 text-sm"
              >
                Đã hiểu
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
