import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Plane,
  Train,
  Bus,
  BedDouble,
  Users,
  Clock,
  CheckCircle2,
  Coins,
  MapPin,
  ArrowRight,
  SlidersHorizontal,
} from 'lucide-react';
import {
  PARTNER_HOTELS,
  PARTNER_TICKETS,
  TRAVEL_PARTNERS,
} from '../data/bookings';
import { PartnerLogo } from '../components/PartnerLogo';
import { formatVND } from '../utils/compatibility';
import { useAppState } from '../context/AppStateContext';
import type { HotelStay, PartnerOffer } from '../types';

type HubTab = 'all' | 'flight' | 'train' | 'bus' | 'hotel';

export function BookingHubPage() {
  const [searchParams] = useSearchParams();
  const initialTab = (searchParams.get('tab') as HubTab) || 'all';
  const initialDest = searchParams.get('q') || '';

  const [activeTab, setActiveTab] = useState<HubTab>(initialTab);
  const [searchText, setSearchText] = useState(initialDest);
  const [partnerFilter, setPartnerFilter] = useState<string>('all');
  const [onlyWithCompanions, setOnlyWithCompanions] = useState(false);
  const [sortBy, setSortBy] = useState<'price-asc' | 'companions-desc'>(
    'price-asc',
  );
  const [roomShareMap, setRoomShareMap] = useState<Record<string, boolean>>({});
  const [useCoinsMap, setUseCoinsMap] = useState<Record<string, boolean>>({});
  const [bookedToast, setBookedToast] = useState<string | null>(null);

  const { user, addBooking, setBookingsDrawerOpen } = useAppState();

  const filteredTickets = useMemo(() => {
    if (activeTab === 'hotel') return [];
    return PARTNER_TICKETS.filter((t) => {
      if (activeTab !== 'all' && t.kind !== activeTab) return false;
      if (partnerFilter !== 'all' && t.partnerId !== partnerFilter) return false;
      if (onlyWithCompanions && t.companionsOnRoute <= 0) return false;
      if (searchText.trim()) {
        const q = searchText.trim().toLowerCase();
        const hit =
          t.from.toLowerCase().includes(q) ||
          t.to.toLowerCase().includes(q) ||
          t.partnerName.toLowerCase().includes(q) ||
          t.code.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    }).sort((a, b) =>
      sortBy === 'price-asc'
        ? a.price - b.price
        : b.companionsOnRoute - a.companionsOnRoute,
    );
  }, [activeTab, partnerFilter, onlyWithCompanions, searchText, sortBy]);

  const filteredHotels = useMemo(() => {
    if (activeTab !== 'all' && activeTab !== 'hotel') return [];
    return PARTNER_HOTELS.filter((h) => {
      if (searchText.trim()) {
        const q = searchText.trim().toLowerCase();
        const hit =
          h.name.toLowerCase().includes(q) ||
          h.destination.toLowerCase().includes(q) ||
          h.address.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [activeTab, searchText]);

  const handleBookTicket = (ticket: PartnerOffer) => {
    const applyCoins = Boolean(useCoinsMap[ticket.id]) && user.coins > 0;
    const coinsToUse = applyCoins ? Math.min(user.coins, 20) : 0;
    const discount = coinsToUse * 1000;
    const total = Math.max(0, ticket.price - discount);

    const category =
      ticket.kind === 'flight'
        ? 'Vé máy bay'
        : ticket.kind === 'train'
          ? 'Vé tàu hỏa'
          : 'Vé xe khách';

    const booking = addBooking(
      {
        category,
        title: `${ticket.from} → ${ticket.to} (${ticket.code})`,
        subtitle: `${ticket.departureTime} - ${ticket.arrivalTime} · ${ticket.seatClass}`,
        partnerName: ticket.partnerName,
        dateLabel: 'Khởi hành theo lịch chọn',
        totalPrice: total,
        discountApplied: discount,
      },
      coinsToUse,
    );
    setBookedToast(
      `Đã xác nhận ${category} (${booking.bookingCode}) cùng ${ticket.partnerName}!`,
    );
  };

  const handleBookHotel = (hotel: HotelStay) => {
    const isShared = roomShareMap[hotel.id] ?? true;
    const nights = 2;
    const unitPrice = isShared
      ? hotel.sharedPricePerNight
      : hotel.fullRoomPricePerNight;
    const subtotal = unitPrice * nights;
    const savedByShare = isShared
      ? (hotel.fullRoomPricePerNight - hotel.sharedPricePerNight) * nights
      : 0;

    const booking = addBooking({
      category: 'Phòng ở ghép',
      title: `${hotel.name} (${nights} đêm)`,
      subtitle: isShared
        ? `Ở ghép phòng đôi 2 giường riêng · Tiết kiệm 50% tiền phòng`
        : `Đặt nguyên phòng riêng tư · ${hotel.roomType}`,
      partnerName: hotel.destination,
      dateLabel: '2 đêm cuối tuần',
      totalPrice: subtotal,
      discountApplied: 0,
      sharedRoomSaved: savedByShare,
    });
    setBookedToast(
      `Đã giữ phòng tại ${hotel.name} (Mã ${booking.bookingCode})!`,
    );
  };

  return (
    <div className="bg-[#F8FAFB]">
      {/* Compact Top Search Header (Agoda-style) */}
      <section className="border-b border-[var(--border-subtle)] bg-[#1A3942] py-6 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-xl font-extrabold sm:text-2xl">
                Đặt vé máy bay, tàu hỏa, xe khách & phòng ở ghép
              </h1>
              <p className="mt-1 text-xs text-white/80 sm:text-sm">
                Kết nối trực tiếp các hãng vận chuyển uy tín — hỗ trợ ghép chung xe trung chuyển và chia đôi tiền phòng tiết kiệm 50%.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setBookingsDrawerOpen(true)}
              className="rounded-xl bg-white/15 px-4 py-2 text-xs font-bold text-white backdrop-blur-xs transition-colors hover:bg-white/25"
            >
              Xem đơn đặt chỗ của tôi →
            </button>
          </div>

          {/* Inline Category Tabs */}
          <div className="mt-5 flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'Tất cả dịch vụ', icon: SlidersHorizontal },
              { id: 'flight', label: 'Vé máy bay', icon: Plane },
              { id: 'train', label: 'Vé tàu hỏa', icon: Train },
              { id: 'bus', label: 'Xe Limousine / Giường nằm', icon: Bus },
              { id: 'hotel', label: 'Khách sạn & Ở ghép -50%', icon: BedDouble },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as HubTab)}
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                    active
                      ? 'bg-white text-[var(--color-ink-900)] shadow-md'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {bookedToast && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-sage-300)] bg-[var(--color-sage-100)] px-4 py-3 text-sm font-medium text-[var(--color-sage-700)]">
            <span className="inline-flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              {bookedToast}
            </span>
            <button
              type="button"
              onClick={() => setBookingsDrawerOpen(true)}
              className="text-xs font-bold underline"
            >
              Mở Đặt chỗ của tôi →
            </button>
          </div>
        )}

        <div className="grid gap-7 lg:grid-cols-12">
          {/* Agoda-style Left Filter Rail */}
          <aside className="space-y-5 lg:col-span-3">
            <div className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-xs">
              <h2 className="font-display text-sm font-bold text-[var(--color-ink-900)]">
                Tìm kiếm & Lọc kết quả
              </h2>

              <div className="mt-4 space-y-4 text-xs">
                <div>
                  <label className="mb-1.5 block font-semibold text-[var(--color-ink-700)]">
                    Điểm đi / Điểm đến / Hãng
                  </label>
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                    placeholder="Phú Quốc, Đà Lạt, Vietnam Airlines..."
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[#F8FAFB] px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block font-semibold text-[var(--color-ink-700)]">
                    Sắp xếp theo
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(
                        e.target.value as 'price-asc' | 'companions-desc',
                      )
                    }
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[#F8FAFB] px-3 py-2 text-sm"
                  >
                    <option value="price-asc">Giá thấp đến cao</option>
                    <option value="companions-desc">
                      Nhiều bạn đồng hành đi cùng nhất
                    </option>
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block font-semibold text-[var(--color-ink-700)]">
                    Đối tác vận chuyển
                  </label>
                  <select
                    value={partnerFilter}
                    onChange={(e) => setPartnerFilter(e.target.value)}
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[#F8FAFB] px-3 py-2 text-sm"
                  >
                    <option value="all">Tất cả đối tác</option>
                    {TRAVEL_PARTNERS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.category})
                      </option>
                    ))}
                  </select>
                </div>

                <label className="flex cursor-pointer items-center gap-2 border-t border-[var(--border-subtle)] pt-3 font-medium text-[var(--color-ink-700)]">
                  <input
                    type="checkbox"
                    checked={onlyWithCompanions}
                    onChange={(e) => setOnlyWithCompanions(e.target.checked)}
                    className="h-4 w-4 rounded accent-[var(--color-jade-700)]"
                  />
                  Ưu tiên chuyến có bạn đồng hành đi cùng
                </label>
              </div>
            </div>

            {/* Coin Balance Box */}
            <div className="rounded-2xl border border-[var(--color-amber-100)] bg-[var(--color-amber-100)]/60 p-4 text-xs">
              <div className="flex items-center gap-2 font-display font-bold text-[var(--color-amber-600)]">
                <Coins className="h-4 w-4" />
                <span>Bạn đang có {user.coins} xu thưởng</span>
              </div>
              <p className="mt-1 leading-relaxed text-[var(--color-ink-700)]">
                Áp dụng giảm trực tiếp tới 20.000đ trên mỗi vé đặt qua đối tác SoloMate.
              </p>
            </div>
          </aside>

          {/* Right: Booking Results */}
          <div className="space-y-6 lg:col-span-9">
            {/* Transport Tickets List */}
            {filteredTickets.length > 0 && (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-base font-bold text-[var(--color-ink-900)]">
                    Vé máy bay, tàu hỏa & xe khách đối tác ({filteredTickets.length})
                  </h2>
                </div>

                {filteredTickets.map((ticket) => {
                  const applyCoins = Boolean(useCoinsMap[ticket.id]);
                  const discount =
                    applyCoins && user.coins > 0
                      ? Math.min(user.coins, 20) * 1000
                      : 0;
                  const finalPrice = Math.max(0, ticket.price - discount);

                  return (
                    <article
                      key={ticket.id}
                      className="rounded-2xl border border-[var(--border-subtle)] bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
                    >
                      <div className="grid items-center gap-5 md:grid-cols-12">
                        {/* Partner & Route Timeline */}
                        <div className="space-y-3 md:col-span-8">
                          <div className="flex flex-wrap items-center gap-3">
                            <PartnerLogo partnerId={ticket.partnerId} />
                            <div>
                              <p className="font-display text-sm font-bold text-[var(--color-ink-900)]">
                                {ticket.partnerName} · {ticket.code}
                              </p>
                              <p className="text-xs text-[var(--color-ink-500)]">
                                {ticket.seatClass}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 rounded-xl bg-[#F8FAFB] px-4 py-3">
                            <div>
                              <p className="font-display text-lg font-extrabold tabular-nums text-[var(--color-ink-900)]">
                                {ticket.departureTime}
                              </p>
                              <p className="text-xs font-medium text-[var(--color-ink-700)]">
                                {ticket.from}
                              </p>
                            </div>

                            <div className="flex-1 text-center">
                              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--color-ink-500)]">
                                <Clock className="h-3 w-3" /> {ticket.duration}
                              </span>
                              <div className="my-1 flex items-center gap-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-sky-700)]" />
                                <span className="h-px flex-1 bg-[var(--color-sky-300)]" />
                                <ArrowRight className="h-3.5 w-3.5 text-[var(--color-sky-700)]" />
                              </div>
                            </div>

                            <div className="text-right">
                              <p className="font-display text-lg font-extrabold tabular-nums text-[var(--color-ink-900)]">
                                {ticket.arrivalTime}
                              </p>
                              <p className="text-xs font-medium text-[var(--color-ink-700)]">
                                {ticket.to}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 text-xs">
                            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-jade-100)] px-3 py-1 font-semibold text-[var(--color-jade-900)]">
                              <Users className="h-3.5 w-3.5 text-[var(--color-jade-700)]" />
                              {ticket.sharedTransferNote}
                            </span>
                          </div>
                        </div>

                        {/* Price & CTA */}
                        <div className="flex flex-col justify-between border-t border-[var(--border-subtle)] pt-4 md:col-span-4 md:border-l md:border-t-0 md:pl-5 md:pt-0">
                          <div>
                            <div className="flex flex-wrap gap-1">
                              {ticket.amenities.map((am) => (
                                <span
                                  key={am}
                                  className="rounded-md bg-[var(--color-cream-100)] px-2 py-0.5 text-[11px] text-[var(--color-ink-700)]"
                                >
                                  {am}
                                </span>
                              ))}
                            </div>

                            {user.coins > 0 && (
                              <label className="mt-3 flex cursor-pointer items-center gap-1.5 text-[11px] font-semibold text-[var(--color-amber-600)]">
                                <input
                                  type="checkbox"
                                  checked={applyCoins}
                                  onChange={(e) =>
                                    setUseCoinsMap((prev) => ({
                                      ...prev,
                                      [ticket.id]: e.target.checked,
                                    }))
                                  }
                                  className="h-3.5 w-3.5 accent-[var(--color-amber-600)]"
                                />
                                Dùng {Math.min(user.coins, 20)} xu (-
                                {formatVND(Math.min(user.coins, 20) * 1000)})
                              </label>
                            )}
                          </div>

                          <div className="mt-4">
                            <p className="text-[11px] text-[var(--color-ink-500)]">
                              Giá vé trọn gói / khách
                            </p>
                            {discount > 0 && (
                              <p className="text-xs tabular-nums text-[var(--color-ink-500)] line-through">
                                {formatVND(ticket.price)}
                              </p>
                            )}
                            <p className="font-display text-2xl font-extrabold tabular-nums text-[#E12D2D]">
                              {formatVND(finalPrice)}
                            </p>
                            <button
                              type="button"
                              onClick={() => handleBookTicket(ticket)}
                              className="mt-3 w-full rounded-xl bg-[var(--color-sky-700)] px-4 py-2.5 font-display text-xs font-bold text-white transition-colors hover:bg-[var(--color-sky-800)]"
                            >
                              Chọn vé & Giữ chỗ ngay
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Shared-Room Hotels List (Agoda Property Card Style) */}
            {filteredHotels.length > 0 && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-base font-bold text-[var(--color-ink-900)]">
                    Khách sạn & Homestay hỗ trợ ở ghép -50% ({filteredHotels.length})
                  </h2>
                  <span className="rounded-full bg-[var(--color-sage-100)] px-3 py-1 text-xs font-bold text-[var(--color-sage-700)]">
                    Phòng 2 giường đơn tách biệt · Chia đôi tiền phòng
                  </span>
                </div>

                {filteredHotels.map((hotel) => {
                  const isShared = roomShareMap[hotel.id] ?? true;
                  const activePrice = isShared
                    ? hotel.sharedPricePerNight
                    : hotel.fullRoomPricePerNight;

                  return (
                    <article
                      key={hotel.id}
                      className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-white shadow-xs transition-shadow hover:shadow-md"
                    >
                      <div className="grid md:grid-cols-12">
                        <div className="relative md:col-span-4">
                          <img
                            src={hotel.image}
                            alt={hotel.name}
                            className="h-52 w-full object-cover md:h-full"
                          />
                          <span className="absolute left-3 top-3 rounded-lg bg-[#E12D2D] px-2.5 py-1 text-[11px] font-bold text-white shadow-xs">
                            Tiết kiệm 50% khi ở ghép
                          </span>
                        </div>

                        <div className="flex flex-col justify-between p-5 md:col-span-5">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="rounded-lg bg-[var(--color-sky-700)] px-2 py-0.5 font-display text-xs font-extrabold text-white">
                                {hotel.rating}
                              </span>
                              <span className="text-xs font-bold text-[var(--color-sky-800)]">
                                {hotel.ratingLabel}
                              </span>
                              <span className="text-xs text-[var(--color-ink-500)]">
                                · {hotel.reviewCount} đánh giá
                              </span>
                            </div>

                            <h3 className="font-display mt-2 text-lg font-bold text-[var(--color-ink-900)]">
                              {hotel.name}
                            </h3>
                            <p className="mt-1 flex items-center gap-1 text-xs text-[var(--color-ink-500)]">
                              <MapPin className="h-3.5 w-3.5 text-[var(--color-jade-700)]" />
                              {hotel.address}
                            </p>
                            <p className="mt-2 text-xs text-[var(--color-ink-700)]">
                              {hotel.roomType}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {hotel.amenities.map((am) => (
                                <span
                                  key={am}
                                  className="rounded-md bg-[var(--color-cream-100)] px-2 py-0.5 text-[11px] font-medium text-[var(--color-ink-700)]"
                                >
                                  {am}
                                </span>
                              ))}
                            </div>
                          </div>

                          <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-jade-700)]">
                            <Users className="h-4 w-4" />
                            Đang có {hotel.verifiedCompanionsLooking} thành viên đã xác thực muốn ghép phòng
                          </p>
                        </div>

                        <div className="flex flex-col justify-between border-t border-[var(--border-subtle)] bg-[#F8FAFB] p-5 md:col-span-3 md:border-l md:border-t-0">
                          <div className="space-y-2">
                            <span className="block text-[11px] font-bold uppercase text-[var(--color-ink-500)]">
                              Chọn hình thức đặt
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setRoomShareMap((prev) => ({
                                  ...prev,
                                  [hotel.id]: true,
                                }))
                              }
                              className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                                isShared
                                  ? 'border-[var(--color-jade-700)] bg-[var(--color-jade-100)] text-[var(--color-jade-900)]'
                                  : 'border-[var(--border-subtle)] bg-white text-[var(--color-ink-700)]'
                              }`}
                            >
                              Ở ghép đôi (-50% tiền phòng)
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setRoomShareMap((prev) => ({
                                  ...prev,
                                  [hotel.id]: false,
                                }))
                              }
                              className={`w-full rounded-xl border px-3 py-2 text-left text-xs font-semibold ${
                                !isShared
                                  ? 'border-[var(--color-sky-700)] bg-[var(--color-sky-100)] text-[var(--color-sky-800)]'
                                  : 'border-[var(--border-subtle)] bg-white text-[var(--color-ink-700)]'
                              }`}
                            >
                              Đặt nguyên phòng riêng
                            </button>
                          </div>

                          <div className="mt-4">
                            {isShared && (
                              <p className="text-xs tabular-nums text-[var(--color-ink-500)] line-through">
                                {formatVND(hotel.fullRoomPricePerNight)}/đêm
                              </p>
                            )}
                            <p className="font-display text-xl font-extrabold tabular-nums text-[#E12D2D]">
                              {formatVND(activePrice)}
                              <span className="text-xs font-medium text-[var(--color-ink-500)]">
                                /đêm
                              </span>
                            </p>
                            <button
                              type="button"
                              onClick={() => handleBookHotel(hotel)}
                              className="btn-primary mt-3 w-full rounded-xl py-2.5 text-xs"
                            >
                              Đặt phòng ngay (2 đêm)
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {filteredTickets.length === 0 && filteredHotels.length === 0 && (
              <div className="rounded-2xl border border-dashed border-[var(--border-subtle)] bg-white p-12 text-center">
                <p className="font-display text-base font-bold text-[var(--color-ink-900)]">
                  Không có chuyến hoặc phòng phù hợp với từ khóa “{searchText}”
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchText('');
                    setPartnerFilter('all');
                    setOnlyWithCompanions(false);
                    setActiveTab('all');
                  }}
                  className="btn-secondary mt-4 text-xs"
                >
                  Đặt lại bộ lọc
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
