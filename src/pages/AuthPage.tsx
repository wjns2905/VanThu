import { useState } from 'react';
import {
  ShieldCheck,
  Smartphone,
  CreditCard,
  CheckCircle2,
  Lock,
  LogOut,
} from 'lucide-react';
import { useAppState } from '../context/AppStateContext';
import type { ExpectationAnswers, TravelStyle } from '../types';
import {
  BUDGET_LABELS,
  CHAT_LABELS,
  PACE_LABELS,
  SCHEDULE_LABELS,
} from '../utils/compatibility';
import { VerifiedBadge } from '../components/Badges';

const TRAVEL_STYLES: TravelStyle[] = [
  'Trekking săn mây',
  'Phượt khám phá',
  'Nghỉ dưỡng biển',
  'Văn hoá và ẩm thực',
  'Chữa lành cuối tuần',
];

const AVATAR_OPTIONS = [
  './assets/avatars/avatar-1.png',
  './assets/avatars/avatar-2.png',
  './assets/avatars/avatar-3.png',
  './assets/avatars/avatar-4.png',
];

export function AuthPage() {
  const { user, loginOrRegister, updateProfile, updateExpectations, logout } =
    useAppState();

  const [mode, setMode] = useState<'register' | 'login' | 'forgot'>('register');
  const [username, setUsername] = useState(user.username);
  const [phone, setPhone] = useState(user.phone);
  const [email, setEmail] = useState(user.email);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);

  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [otpVerified, setOtpVerified] = useState(user.phoneOtpVerified);

  const [cccdNumber, setCccdNumber] = useState('');
  const [cccdVerified, setCccdVerified] = useState(user.cccdVerified);
  const [message, setMessage] = useState<string | null>(null);

  const handleSendOtp = () => {
    if (!phone.trim()) {
      setMessage('Vui lòng nhập số điện thoại chính chủ trước khi lấy mã OTP.');
      return;
    }
    setOtpSent(true);
    setMessage('Mã OTP thử nghiệm đã được gửi (nhập 123456 để xác thực).');
  };

  const handleVerifyOtp = () => {
    if (otpCode.trim().length >= 4) {
      setOtpVerified(true);
      setMessage('Xác thực SĐT bằng OTP thành công!');
    } else {
      setMessage('Vui lòng nhập mã OTP (VD: 123456).');
    }
  };

  const handleVerifyCccd = () => {
    if (cccdNumber.trim().length < 9) {
      setMessage('Vui lòng nhập số CCCD hợp lệ để hệ thống đối chiếu bảo mật.');
      return;
    }
    setCccdVerified(true);
    updateProfile({ cccdVerified: true, phoneOtpVerified: true });
    setMessage(
      'Đối chiếu CCCD với SĐT chính chủ thành công! Hồ sơ của bạn đã nhận nhãn “Đã xác thực” (Số CCCD được bảo mật, không hiển thị công khai).',
    );
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage('Mật khẩu nhập lại chưa khớp.');
      return;
    }
    if (!agreeTerms) {
      setMessage('Bạn cần đồng ý Điều khoản sử dụng và Chính sách bảo mật.');
      return;
    }
    loginOrRegister({
      username,
      phone,
      email,
      phoneOtpVerified: otpVerified,
      cccdVerified,
    });
    setMessage('Đăng ký thành công! Bạn có thể bổ sung hồ sơ & bảng câu hỏi kỳ vọng bên cạnh.');
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginOrRegister({
      username: username || 'Minh Thư',
      phone,
      email,
      phoneOtpVerified: true,
      cccdVerified: cccdVerified || user.cccdVerified,
    });
    setMessage('Đăng nhập thành công!');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Auth + 2-Layer Verification */}
        <div className="space-y-6 lg:col-span-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMode('register');
                    setMessage(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                    mode === 'register'
                      ? 'bg-[var(--color-jade-700)] text-white'
                      : 'bg-[var(--color-cream-100)] text-[var(--color-ink-700)]'
                  }`}
                >
                  Đăng ký
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setMessage(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                    mode === 'login'
                      ? 'bg-[var(--color-jade-700)] text-white'
                      : 'bg-[var(--color-cream-100)] text-[var(--color-ink-700)]'
                  }`}
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('forgot');
                    setMessage(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-bold ${
                    mode === 'forgot'
                      ? 'bg-[var(--color-sky-700)] text-white'
                      : 'bg-[var(--color-cream-100)] text-[var(--color-ink-700)]'
                  }`}
                >
                  Quên mật khẩu
                </button>
              </div>
              {user.isLoggedIn && (
                <button
                  type="button"
                  onClick={logout}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-ink-500)] hover:text-[var(--color-sos-600)]"
                >
                  <LogOut className="h-3.5 w-3.5" /> Đăng xuất
                </button>
              )}
            </div>

            {mode === 'register' && (
              <form onSubmit={handleRegisterSubmit} className="mt-5 space-y-4 text-sm">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Tên người dùng
                  </label>
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Ví dụ: Minh Thư"
                    className="w-full rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Số điện thoại chính chủ (Xác thực OTP)
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xxxxxxxx"
                      className="flex-1 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                    />
                    <button
                      type="button"
                      onClick={handleSendOtp}
                      className="btn-secondary shrink-0 px-3.5 py-2 text-xs"
                    >
                      Gửi OTP
                    </button>
                  </div>
                  {otpSent && !otpVerified && (
                    <div className="mt-2 flex gap-2">
                      <input
                        type="text"
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="Nhập mã OTP (123456)"
                        className="flex-1 rounded-xl border border-[var(--color-sky-300)] px-3 py-2 text-xs"
                      />
                      <button
                        type="button"
                        onClick={handleVerifyOtp}
                        className="btn-primary px-3.5 py-1.5 text-xs"
                      >
                        Xác nhận OTP
                      </button>
                    </div>
                  )}
                  {otpVerified && (
                    <p className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-sage-700)]">
                      <CheckCircle2 className="h-3.5 w-3.5" /> Đã xác thực SĐT chính chủ
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@gmail.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                      Mật khẩu
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                      Nhập lại mật khẩu
                    </label>
                    <input
                      type="password"
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="w-full rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                    />
                  </div>
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--color-ink-700)]">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="h-4 w-4 accent-[var(--color-jade-700)]"
                  />
                  Tôi đồng ý với Điều khoản sử dụng và Chính sách bảo mật của SoloMate
                </label>

                <button type="submit" className="btn-primary w-full text-sm">
                  Tạo tài khoản SoloMate
                </button>
              </form>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLoginSubmit} className="mt-5 space-y-4 text-sm">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Số điện thoại hoặc Email
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Mật khẩu
                  </label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                  />
                </div>
                <button type="submit" className="btn-primary w-full text-sm">
                  Đăng nhập
                </button>
              </form>
            )}

            {mode === 'forgot' && (
              <div className="mt-5 space-y-3 text-sm">
                <p className="text-xs text-[var(--color-ink-700)]">
                  Nhập số điện thoại đã đăng ký để nhận mã OTP đặt lại mật khẩu.
                </p>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Số điện thoại"
                  className="w-full rounded-xl border border-[var(--border-subtle)] px-3.5 py-2.5"
                />
                <button
                  type="button"
                  onClick={handleSendOtp}
                  className="btn-primary w-full text-sm"
                >
                  Gửi mã OTP khôi phục
                </button>
              </div>
            )}

            {message && (
              <div className="mt-4 rounded-xl border border-[var(--color-jade-300)] bg-[var(--color-jade-100)] p-3 text-xs font-medium text-[var(--color-jade-900)]">
                {message}
              </div>
            )}
          </div>

          {/* 2-Layer CCCD Verification Module */}
          <div className="rounded-2xl border border-[var(--color-jade-300)] bg-white p-6 shadow-xs">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-[var(--color-jade-700)]" />
                <h2 className="font-display text-base font-bold text-[var(--color-ink-900)]">
                  Module xác thực 2 lớp (SĐT OTP + CCCD)
                </h2>
              </div>
              <VerifiedBadge verified={cccdVerified && otpVerified} />
            </div>

            <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-700)]">
              Mỗi CCCD và mỗi SĐT chỉ gắn với một tài khoản duy nhất. Số CCCD chỉ dùng để đối chiếu bảo mật, tuyệt đối <strong>không hiển thị công khai</strong>; hồ sơ chỉ hiện nhãn “Đã xác thực”.
            </p>

            <div className="mt-4 flex gap-2">
              <input
                type="text"
                value={cccdNumber}
                onChange={(e) => setCccdNumber(e.target.value)}
                placeholder="Nhập 12 số CCCD để đối chiếu"
                className="flex-1 rounded-xl border border-[var(--border-subtle)] px-3.5 py-2 text-sm"
              />
              <button
                type="button"
                onClick={handleVerifyCccd}
                className="btn-primary shrink-0 px-4 py-2 text-xs"
              >
                <ShieldCheck className="h-4 w-4" /> Xác thực CCCD
              </button>
            </div>

            <div className="mt-3 flex items-center gap-4 text-[11px] text-[var(--color-ink-500)]">
              <span className="inline-flex items-center gap-1">
                <Smartphone className="h-3.5 w-3.5" /> OTP: {otpVerified ? 'Đạt' : 'Chưa xong'}
              </span>
              <span className="inline-flex items-center gap-1">
                <Lock className="h-3.5 w-3.5" /> CCCD: {cccdVerified ? 'Đã đối chiếu ẩn danh' : 'Chưa đối chiếu'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Post-registration Profile & Expectation Questionnaire */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-6 shadow-[var(--shadow-soft)] sm:p-8">
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-900)]">
              Bổ sung hồ sơ & Bảng câu hỏi kỳ vọng
            </h2>
            <p className="mt-1 text-xs text-[var(--color-ink-500)]">
              Thông tin này giúp hệ thống tính chính xác độ tương thích (%) giữa bạn và bạn đồng hành.
            </p>

            <div className="mt-5 space-y-4 text-sm">
              <div>
                <span className="mb-2 block text-xs font-semibold text-[var(--color-ink-700)]">
                  Chọn ảnh đại diện
                </span>
                <div className="flex flex-wrap gap-3">
                  {AVATAR_OPTIONS.map((av) => (
                    <button
                      key={av}
                      type="button"
                      onClick={() => updateProfile({ avatar: av })}
                      className={`overflow-hidden rounded-full border-2 p-0.5 transition-transform ${
                        user.avatar === av
                          ? 'scale-105 border-[var(--color-jade-700)]'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={av}
                        alt="Avatar mẫu"
                        className="h-14 w-14 rounded-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Tuổi
                  </label>
                  <input
                    type="number"
                    min={18}
                    max={65}
                    value={user.age}
                    onChange={(e) => updateProfile({ age: Number(e.target.value) })}
                    className="w-full rounded-xl border border-[var(--border-subtle)] px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Giới tính
                  </label>
                  <select
                    value={user.gender}
                    onChange={(e) =>
                      updateProfile({ gender: e.target.value as 'Nam' | 'Nữ' })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] px-3 py-2"
                  >
                    <option value="Nữ">Nữ</option>
                    <option value="Nam">Nam</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                    Gu du lịch chính
                  </label>
                  <select
                    value={user.favoriteStyle}
                    onChange={(e) =>
                      updateProfile({
                        favoriteStyle: e.target.value as TravelStyle,
                      })
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] px-3 py-2"
                  >
                    {TRAVEL_STYLES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border-subtle)] pt-4">
                <h3 className="font-display text-sm font-bold text-[var(--color-ink-900)]">
                  Bảng câu hỏi kỳ vọng
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                      Nhịp độ di chuyển
                    </label>
                    <select
                      value={user.expectations.pace}
                      onChange={(e) =>
                        updateExpectations({
                          ...user.expectations,
                          pace: e.target.value as ExpectationAnswers['pace'],
                        })
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs"
                    >
                      {Object.entries(PACE_LABELS).map(([k, l]) => (
                        <option key={k} value={k}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                      Giờ giấc
                    </label>
                    <select
                      value={user.expectations.schedule}
                      onChange={(e) =>
                        updateExpectations({
                          ...user.expectations,
                          schedule: e.target
                            .value as ExpectationAnswers['schedule'],
                        })
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs"
                    >
                      {Object.entries(SCHEDULE_LABELS).map(([k, l]) => (
                        <option key={k} value={k}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                      Mức chi tiêu mỗi ngày
                    </label>
                    <select
                      value={user.expectations.budget}
                      onChange={(e) =>
                        updateExpectations({
                          ...user.expectations,
                          budget: e.target.value as ExpectationAnswers['budget'],
                        })
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs"
                    >
                      {Object.entries(BUDGET_LABELS).map(([k, l]) => (
                        <option key={k} value={k}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[var(--color-ink-700)]">
                      Mức độ trò chuyện
                    </label>
                    <select
                      value={user.expectations.chatLevel}
                      onChange={(e) =>
                        updateExpectations({
                          ...user.expectations,
                          chatLevel: e.target
                            .value as ExpectationAnswers['chatLevel'],
                        })
                      }
                      className="w-full rounded-xl border border-[var(--border-subtle)] px-3 py-2 text-xs"
                    >
                      {Object.entries(CHAT_LABELS).map(([k, l]) => (
                        <option key={k} value={k}>
                          {l}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
