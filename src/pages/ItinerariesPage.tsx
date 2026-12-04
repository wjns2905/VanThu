import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Clock, Ticket, ArrowRight, Sparkles } from 'lucide-react';
import { HERITAGE_ITINERARIES } from '../data/itineraries';
import type { Region } from '../types';

const REGIONS: ('Tất cả' | Region)[] = [
  'Tất cả',
  'Miền Bắc',
  'Miền Trung',
  'Miền Nam',
];

export function ItinerariesPage() {
  const [region, setRegion] = useState<'Tất cả' | Region>('Tất cả');

  const items = useMemo(() => {
    if (region === 'Tất cả') return HERITAGE_ITINERARIES;
    return HERITAGE_ITINERARIES.filter((item) => item.region === region);
  }, [region]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-jade-700)]">
            Di sản & Văn hoá 3 miền
          </span>
          <h1 className="font-display mt-1 text-2xl font-extrabold text-[var(--color-ink-900)] sm:text-3xl">
            Gợi ý lịch trình theo vùng miền
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-ink-700)]">
            Ưu tiên các địa điểm lịch sử – văn hoá kèm giờ mở cửa, giá vé tham khảo và thời gian tham quan ước tính để hai bên dễ thống nhất lịch trình chung.
          </p>
        </div>

        {/* Region Filter Pills */}
        <div
          role="tablist"
          aria-label="Lọc theo vùng miền"
          className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--border-subtle)] bg-white p-1.5 shadow-xs"
        >
          {REGIONS.map((reg) => (
            <button
              key={reg}
              type="button"
              role="tab"
              aria-selected={region === reg}
              onClick={() => setRegion(reg)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                region === reg
                  ? 'bg-[var(--color-jade-700)] text-white'
                  : 'text-[var(--color-ink-700)] hover:bg-[var(--color-cream-100)]'
              }`}
            >
              {reg}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="card-solomate flex flex-col overflow-hidden"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-cream-100)]">
              <img
                src={item.image}
                alt={`${item.title} — ${item.location}`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[var(--color-jade-700)] px-3 py-1 text-[11px] font-bold text-white shadow-xs">
                  {item.tag}
                </span>
                <span className="rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-[var(--color-ink-900)]">
                  {item.region}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--color-sky-800)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{item.location}</span>
              </div>
              <h2 className="font-display mt-1.5 text-lg font-bold leading-snug text-[var(--color-ink-900)]">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-700)]">
                {item.shortDesc}
              </p>

              <div className="mt-4 space-y-1.5 rounded-xl bg-[var(--bg-canvas)] p-3 text-xs text-[var(--color-ink-700)]">
                <p className="flex items-start gap-2">
                  <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-jade-700)]" />
                  <span>
                    <strong>Lịch / Giờ mở cửa:</strong> {item.scheduleNote} (Ước tính {item.estimatedDuration})
                  </span>
                </p>
                <p className="flex items-start gap-2">
                  <Ticket className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-sky-700)]" />
                  <span>
                    <strong>Giá vé tham khảo:</strong> {item.ticketNote}
                  </span>
                </p>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {item.highlights.map((hl) => (
                  <span
                    key={hl}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-white px-2.5 py-0.5 text-[11px] text-[var(--color-ink-700)]"
                  >
                    <Sparkles className="h-2.5 w-2.5 text-[var(--color-jade-700)]" />
                    {hl}
                  </span>
                ))}
              </div>

              <div className="mt-auto space-y-2 pt-5">
                <Link
                  to={`/ghep-keo?tour=${encodeURIComponent(item.location)}`}
                  className="btn-primary w-full text-xs"
                >
                  <span>Ghép kèo cho tour này</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link
                  to={`/dat-ve?q=${encodeURIComponent(item.location)}`}
                  className="block text-center text-xs font-semibold text-[var(--color-sky-800)] hover:underline"
                >
                  Tìm vé tàu xe & phòng gần {item.location} →
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
