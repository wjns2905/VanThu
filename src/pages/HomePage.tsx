import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Users,
  Wallet,
  BellRing,
  CheckCircle2,
  SlidersHorizontal,
  Compass,
  Clock,
  Star,
  MapPin,
} from 'lucide-react';
import { FEATURED_TOURS } from '../data/tours';
import { INITIAL_REVIEWS } from '../data/reviews';
import { formatVND } from '../utils/compatibility';
import { VerifiedBadge } from '../components/Badges';

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Đăng ký và xác thực',
    desc: 'Tạo tài khoản bằng SĐT chính chủ (OTP), trong đó SĐT phải gắn với căn cước công dân để nhận nhãn “Đã xác thực”.',
  },
  {
    step: '02',
    title: 'Lọc và chọn bạn đồng hành',
    desc: 'Theo điểm đến, thời gian, độ tuổi, giới tính, ngân sách và phong cách du lịch phù hợp với bạn.',
  },
  {
    step: '03',
    title: 'Làm quen và chốt nhóm',
    desc: 'Xem bảng kỳ vọng, độ tương thích, trò chuyện và thống nhất lịch trình trước khi quyết định.',
  },
  {
    step: '04',
    title: 'Lên đường an tâm',
    desc: 'Chia sẻ chi phí minh bạch, đặt dịch vụ và bật gói bảo hiểm SOS Premium khi cần.',
  },
];

const USPS = [
  {
    icon: Wallet,
    title: 'Tiết kiệm 50% tiền phòng khi ở ghép hai người',
    desc: 'Ví dụ phòng 600.000đ/đêm: đi hai đêm một mình tốn 1.200.000đ, ở ghép chỉ còn 600.000đ/người.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Lọc bạn đồng hành theo 6 tiêu chí',
    desc: 'Điểm đến, thời gian, độ tuổi, giới tính, ngân sách và phong cách du lịch giúp bạn tìm đúng người trước khi kết nối.',
  },
  {
    icon: Users,
    title: 'Biết rõ nhóm trước khi tham gia',
    desc: 'Mỗi chuyến hiển thị số người đã có, số người cần thêm, độ tuổi, chi phí dự kiến, điểm đến và độ tương thích với bạn.',
  },
  {
    icon: ShieldCheck,
    title: 'Thêm lớp an tâm cho mỗi chuyến đi',
    desc: 'Xem hồ sơ xác thực trước khi kết nối, với gói Premium có nút SOS và gửi xác nhận an toàn cho người thân khi đến nơi.',
  },
  {
    icon: Clock,
    title: 'Đi chung mà vẫn tự do',
    desc: 'Tự cài khung giờ đi chung và khung giờ riêng tư, để mỗi người vẫn giữ nhịp của mình.',
  },
];

export function HomePage() {
  return (
    <div>
      {/* 2.1 & 2.2 HERO SECTION (~35% weight, responsive above-the-fold) */}
      <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--color-cream-50)]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-14">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--color-jade-300)] bg-[var(--color-jade-100)] px-3.5 py-1 text-xs font-semibold text-[var(--color-jade-900)]">
              <Compass className="h-3.5 w-3.5 text-[var(--color-jade-700)]" />
              <span>SOLO TRAVEL COMMUNITY</span>
            </div>

            <h1 className="font-display mt-4 text-3xl font-extrabold leading-tight tracking-tight text-[var(--color-ink-900)] sm:text-4xl lg:text-5xl">
              SoloMate - Đi một mình, không đi lẻ loi
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--color-ink-700)] sm:text-lg">
              SoloMate kết nối du khách đi một mình theo điểm đến, thời gian, ngân sách và phong cách du lịch để bạn chọn đúng người trước khi lên đường.
            </p>

            <p className="font-display mt-3 text-base font-semibold text-[var(--color-sky-800)]">
              Hành trình của bạn, người đồng hành do bạn chọn.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link to="/ghep-keo" className="btn-primary text-sm sm:text-base">
                <span>Tìm chuyến đi phù hợp</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a href="#hoat-dong" className="btn-secondary text-sm sm:text-base">
                Xem SoloMate hoạt động thế nào
              </a>
            </div>

            {/* Trust Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 rounded-2xl border border-[var(--border-subtle)] bg-white/90 px-4 py-3 text-xs font-medium text-[var(--color-ink-700)] shadow-xs sm:text-sm">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-jade-100)]/65 px-3 py-1">
                <ShieldCheck className="h-4 w-4 text-[var(--color-jade-700)]" />
                Hồ sơ xác thực SĐT - CCCD
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-sky-100)]/65 px-3 py-1">
                <Wallet className="h-4 w-4 text-[var(--color-sky-700)]" />
                Chia sẻ tiền phòng
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-sos-100)]/75 px-3 py-1">
                <BellRing className="h-4 w-4 text-[var(--color-sos-600)]" />
                Nút SOS cho chuyến đi Premium
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-[var(--color-jade-300)]/60 bg-white p-2 shadow-[var(--shadow-hover)]">
              <img
                src="./assets/hero/hero-graphic.png"
                alt="Minh họa đồ họa SoloMate — hai bạn đồng hành gặp gỡ trên hành trình khám phá thiên nhiên"
                className="aspect-[16/10] w-full rounded-2xl object-cover lg:aspect-[5/4]"
              />
              <div className="mt-2 flex items-center justify-between rounded-xl bg-[var(--color-cream-100)] px-3.5 py-2.5 text-xs text-[var(--color-ink-700)]">
                <span className="font-semibold text-[var(--color-ink-900)]">
                  Đà Lạt · Tà Xùa · Hà Giang · Phú Quốc
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 font-semibold text-[var(--color-jade-700)]">
                  Ghép nhóm an toàn
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.4 FEATURED TOURS (~45% prominence right below Hero) */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-jade-700)]">
              Chuyến đi đang mở ghép
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--color-ink-900)] sm:text-3xl">
              5 hành trình trọng tâm đang tìm bạn đồng hành
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--color-ink-700)]">
              Trang chi tiết của mỗi chuyến ghi rõ chi phí đã gồm và chưa gồm những gì, lịch trình từng ngày và danh sách thành viên đã tham gia.
            </p>
          </div>
          <Link
            to="/ghep-keo"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-sky-800)] hover:underline"
          >
            Xem tất cả thẻ ghép kèo <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_TOURS.map((tour) => (
            <article
              key={tour.slug}
              className="card-solomate flex flex-col overflow-hidden"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-cream-100)]">
                <img
                  src={tour.image}
                  alt={tour.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[var(--color-jade-900)] shadow-xs">
                  {tour.style}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-medium text-[var(--color-sky-800)]">
                  {tour.tagline}
                </p>
                <h3 className="font-display mt-1 text-lg font-bold text-[var(--color-ink-900)]">
                  {tour.title}
                </h3>

                <div className="mt-3 space-y-1.5 text-sm text-[var(--color-ink-700)]">
                  <p className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 shrink-0 text-[var(--color-jade-700)]" />
                    <span>Điểm đến: {tour.destination}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-[var(--color-sky-700)]" />
                    <span>
                      Đã có <strong>{tour.joinedCount}</strong> · cần tìm thêm{' '}
                      <strong>{tour.neededCount}</strong> · Độ tuổi: {tour.ageRange}
                    </span>
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4">
                  <div>
                    <span className="block text-[11px] text-[var(--color-ink-500)]">
                      Chi phí dự kiến
                    </span>
                    <span className="font-display text-base font-bold text-[var(--color-jade-900)]">
                      {formatVND(tour.estimatedCost)}/người
                    </span>
                  </div>
                  <Link
                    to={`/tour/${tour.slug}`}
                    className="btn-secondary px-4 py-2 text-xs"
                  >
                    Xem chi tiết <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 2.3 HOW IT WORKS */}
      <section
        id="hoat-dong"
        className="border-y border-[var(--border-subtle)] bg-[var(--color-cream-100)]/65 py-14"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-sky-800)]">
              Quy trình 4 bước rõ ràng
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--color-ink-900)] sm:text-3xl">
              SoloMate hoạt động thế nào?
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-xs"
              >
                <span className="font-display inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-jade-100)] text-sm font-extrabold text-[var(--color-jade-900)]">
                  {item.step}
                </span>
                <h3 className="font-display mt-3 text-base font-bold text-[var(--color-ink-900)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-700)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 USP */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-jade-700)]">
              Lợi ích & Điểm khác biệt
            </span>
            <h2 className="font-display mt-1 text-2xl font-bold text-[var(--color-ink-900)] sm:text-3xl">
              Vì sao nên chọn SoloMate?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-700)]">
              Không chỉ là tìm người đi cùng, SoloMate giúp bạn tính trước chi phí, mức độ hợp gu và đảm bảo tự do cá nhân trong suốt hành trình.
            </p>
            <div className="mt-6 rounded-2xl border border-[var(--color-sky-300)]/60 bg-[var(--color-sky-100)]/55 p-5">
              <p className="font-display text-sm font-semibold italic text-[var(--color-ink-900)]">
                “Đi một mình, chọn bạn đồng hành theo cách của bạn.”
              </p>
              <Link to="/ghep-keo" className="btn-primary mt-4 text-xs sm:text-sm">
                Tìm chuyến đi phù hợp <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {USPS.map((usp, index) => {
              const Icon = usp.icon;
              return (
                <div
                  key={usp.title}
                  className={`rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-xs ${
                    index === 0 ? 'sm:col-span-2 bg-[var(--color-sage-100)]/45' : ''
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-jade-100)] text-[var(--color-jade-700)]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[var(--color-ink-900)]">
                        {usp.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-ink-700)]">
                        {usp.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2.6 TESTIMONIALS / TRUST PROOF */}
      <section className="border-t border-[var(--border-subtle)] bg-white/80 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-jade-700)]">
                Bằng chứng tin cậy
              </span>
              <h2 className="font-display mt-1 text-2xl font-bold text-[var(--color-ink-900)] sm:text-3xl">
                Đánh giá thực tế từ cộng đồng SoloMate
              </h2>
            </div>
            <Link
              to="/review"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-sky-800)] hover:underline"
            >
              Xem & viết Review nhận xu <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {INITIAL_REVIEWS.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-0.5 text-[var(--color-amber-600)]">
                      {Array.from({ length: rev.tourStars }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <VerifiedBadge verified={rev.verified} />
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-ink-900)]">
                    “{rev.comment}”
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-subtle)] pt-4 text-xs text-[var(--color-ink-700)]">
                  <div>
                    <p className="font-display font-bold text-[var(--color-ink-900)]">
                      {rev.authorName}, {rev.authorAge} tuổi
                    </p>
                    <p className="text-[var(--color-ink-500)]">{rev.authorCity}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-jade-700)]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Đã đi thật
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
