import { X, Ticket, Trash2, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppState } from '../context/AppStateContext';
import { formatVND } from '../utils/compatibility';

export function BookingsDrawer() {
  const {
    bookings,
    bookingsDrawerOpen,
    setBookingsDrawerOpen,
    cancelBooking,
  } = useAppState();

  if (!bookingsDrawerOpen) return null;

  const totalSpent = bookings.reduce((sum, b) => sum + b.totalPrice, 0);
  const totalSaved = bookings.reduce(
    (sum, b) => sum + b.discountApplied + (b.sharedRoomSaved ?? 0),
    0,
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Đơn đặt chỗ của tôi"
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-xs"
      onClick={() => setBookingsDrawerOpen(false)}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
          <div className="flex items-center gap-2">
            <Ticket className="h-5 w-5 text-[var(--color-jade-700)]" />
            <h2 className="font-display text-lg font-bold text-[var(--color-ink-900)]">
              Đặt chỗ của tôi ({bookings.length})
            </h2>
          </div>
          <button
            type="button"
            aria-label="Đóng danh sách đặt chỗ"
            onClick={() => setBookingsDrawerOpen(false)}
            className="rounded-lg p-1.5 text-[var(--color-ink-500)] hover:bg-[var(--color-cream-100)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {bookings.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-8 text-center">
              <Ticket className="mx-auto h-10 w-10 text-[var(--color-jade-500)]" />
              <p className="font-display mt-3 text-base font-bold text-[var(--color-ink-900)]">
                Bạn chưa có đặt chỗ nào
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink-700)]">
                Khám phá chuyến đi ghép, đặt vé máy bay, vé tàu xe hoặc phòng ở ghép tiết kiệm 50% từ các đối tác liên kết.
              </p>
              <Link
                to="/dat-ve"
                onClick={() => setBookingsDrawerOpen(false)}
                className="btn-primary mt-5 text-xs"
              >
                Tìm vé & phòng ngay
              </Link>
            </div>
          ) : (
            <div className="space-y-3.5">
              {bookings.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="rounded-md bg-[var(--color-sky-100)] px-2 py-0.5 text-[11px] font-bold text-[var(--color-sky-800)]">
                      {item.category} · {item.partnerName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-sage-700)]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.status}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-sm font-bold text-[var(--color-ink-900)]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-[var(--color-ink-700)]">
                    {item.subtitle}
                  </p>
                  <p className="mt-1.5 text-[11px] text-[var(--color-ink-500)]">
                    Mã đặt chỗ: <strong className="text-[var(--color-ink-900)]">{item.bookingCode}</strong> · Ngày: {item.dateLabel}
                  </p>

                  <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                    <div>
                      <span className="font-display text-sm font-extrabold tabular-nums text-[var(--color-jade-900)]">
                        {formatVND(item.totalPrice)}
                      </span>
                      {(item.discountApplied > 0 || (item.sharedRoomSaved ?? 0) > 0) && (
                        <span className="ml-2 inline-flex items-center gap-0.5 text-[11px] font-semibold text-[var(--color-sage-700)]">
                          <Sparkles className="h-3 w-3" /> Tiết kiệm{' '}
                          {formatVND(item.discountApplied + (item.sharedRoomSaved ?? 0))}
                        </span>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => cancelBooking(item.id)}
                      className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-[var(--color-ink-500)] hover:bg-[var(--color-sos-100)] hover:text-[var(--color-sos-700)]"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Hủy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {bookings.length > 0 && (
          <div className="border-t border-[var(--border-subtle)] bg-[var(--color-cream-100)] px-5 py-4 text-sm">
            {totalSaved > 0 && (
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[var(--color-sage-700)]">
                <span>Tổng tiền đã tiết kiệm được</span>
                <span className="tabular-nums">-{formatVND(totalSaved)}</span>
              </div>
            )}
            <div className="flex items-center justify-between font-display font-extrabold text-[var(--color-ink-900)]">
              <span>Tổng thanh toán</span>
              <span className="text-lg tabular-nums text-[var(--color-jade-900)]">
                {formatVND(totalSpent)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
