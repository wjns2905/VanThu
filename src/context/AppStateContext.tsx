import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_MATCH_CARDS } from '../data/companions';
import { INITIAL_REVIEWS } from '../data/reviews';
import type {
  BookingItem,
  ExpectationAnswers,
  MatchCardItem,
  ScheduleSlot,
  UserProfile,
  UserReview,
} from '../types';

interface AppStateContextValue {
  user: UserProfile;
  matchCards: MatchCardItem[];
  connectedIds: string[];
  scheduleSlots: ScheduleSlot[];
  reviews: UserReview[];
  bookings: BookingItem[];
  bookingsDrawerOpen: boolean;
  setBookingsDrawerOpen: (open: boolean) => void;
  sosLogs: string[];
  loginOrRegister: (data: {
    username: string;
    phone: string;
    email: string;
    cccdVerified: boolean;
    phoneOtpVerified: boolean;
  }) => void;
  updateProfile: (partial: Partial<UserProfile>) => void;
  updateExpectations: (answers: ExpectationAnswers) => void;
  logout: () => void;
  toggleConnect: (matchId: string) => { ok: boolean; message: string };
  addMatchCard: (
    card: Omit<
      MatchCardItem,
      'id' | 'avatar' | 'verified' | 'authorName' | 'age' | 'gender' | 'expectations'
    >,
  ) => void;
  toggleScheduleMode: (slotId: string) => void;
  addScheduleSlot: (slot: Omit<ScheduleSlot, 'id'>) => void;
  removeScheduleSlot: (slotId: string) => void;
  activatePremium: (days: number, useCoins: number) => void;
  saveEmergencyContact: (contact: UserProfile['emergencyContact']) => void;
  triggerSos: () => void;
  sendSafeArrival: () => void;
  addReview: (
    review: Omit<
      UserReview,
      | 'id'
      | 'authorName'
      | 'authorAge'
      | 'authorCity'
      | 'verified'
      | 'coinsEarned'
      | 'status'
      | 'createdAt'
    >,
  ) => number;
  addBooking: (
    item: Omit<BookingItem, 'id' | 'bookingCode' | 'createdAt' | 'status'>,
    coinsUsed?: number,
  ) => BookingItem;
  cancelBooking: (id: string) => void;
}

const DEFAULT_USER: UserProfile = {
  isLoggedIn: false,
  username: 'Minh Thư',
  phone: '0912345678',
  email: 'minhthu.travel@gmail.com',
  cccdVerified: false,
  phoneOtpVerified: false,
  age: 23,
  gender: 'Nữ',
  avatar: './assets/avatars/avatar-1.png',
  favoriteStyle: 'Chữa lành cuối tuần',
  expectations: {
    pace: 'vua-phai',
    schedule: 'nghi-trua',
    budget: 'vua-phai',
    chatLevel: 'vua',
  },
  coins: 20,
  premiumActive: false,
  premiumDays: 3,
  emergencyContact: {
    name: 'Nguyễn Văn Hùng',
    relation: 'Bố ruột',
    phone: '0987654321',
  },
};

const DEFAULT_SLOTS: ScheduleSlot[] = [
  {
    id: 'slot-1',
    hour: '07:30 – 11:30',
    title: 'Di chuyển & tham quan điểm chính cùng nhóm',
    mode: 'shared',
    note: 'Đi chung · Chia đều vé & xe trung chuyển',
  },
  {
    id: 'slot-2',
    hour: '11:30 – 14:00',
    title: 'Ăn trưa & nghỉ ngơi nạp năng lượng',
    mode: 'shared',
    note: 'Quán địa phương theo ngân sách đã thống nhất',
  },
  {
    id: 'slot-3',
    hour: '14:00 – 16:30',
    title: 'Đọc sách / Cà phê yên tĩnh cá nhân',
    mode: 'private',
    note: 'Thành viên khác chỉ thấy trạng thái “đang bận”',
  },
  {
    id: 'slot-4',
    hour: '17:00 – 20:30',
    title: 'Ngắm hoàng hôn & ăn tối tổng kết ngày',
    mode: 'shared',
    note: 'Đi chung · Cập nhật xác nhận an toàn',
  },
];

const STORAGE_KEY = 'solomate_state_v2';

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.user) return parsed.user;
      }
    } catch {
      // fallback
    }
    return DEFAULT_USER;
  });

  const [matchCards, setMatchCards] = useState<MatchCardItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.matchCards)) return parsed.matchCards;
      }
    } catch {
      // fallback
    }
    return INITIAL_MATCH_CARDS;
  });

  const [connectedIds, setConnectedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.connectedIds)) return parsed.connectedIds;
      }
    } catch {
      // fallback
    }
    return [];
  });

  const [scheduleSlots, setScheduleSlots] = useState<ScheduleSlot[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.scheduleSlots)) return parsed.scheduleSlots;
      }
    } catch {
      // fallback
    }
    return DEFAULT_SLOTS;
  });

  const [reviews, setReviews] = useState<UserReview[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.reviews)) return parsed.reviews;
      }
    } catch {
      // fallback
    }
    return INITIAL_REVIEWS;
  });

  const [bookings, setBookings] = useState<BookingItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.bookings)) return parsed.bookings;
      }
    } catch {
      // fallback
    }
    return [];
  });

  const [bookingsDrawerOpen, setBookingsDrawerOpen] = useState(false);
  const [sosLogs, setSosLogs] = useState<string[]>([]);

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          user,
          matchCards,
          connectedIds,
          scheduleSlots,
          reviews,
          bookings,
        }),
      );
    } catch {
      // ignore storage quota errors
    }
  }, [user, matchCards, connectedIds, scheduleSlots, reviews, bookings]);

  const loginOrRegister: AppStateContextValue['loginOrRegister'] = (data) => {
    setUser((prev) => ({
      ...prev,
      isLoggedIn: true,
      username: data.username.trim() || prev.username,
      phone: data.phone.trim() || prev.phone,
      email: data.email.trim() || prev.email,
      cccdVerified: data.cccdVerified,
      phoneOtpVerified: data.phoneOtpVerified,
    }));
  };

  const updateProfile = (partial: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...partial }));
  };

  const updateExpectations = (answers: ExpectationAnswers) => {
    setUser((prev) => ({ ...prev, expectations: answers }));
  };

  const logout = () => {
    setUser((prev) => ({ ...prev, isLoggedIn: false }));
  };

  const toggleConnect = (matchId: string) => {
    const isFullyVerified =
      user.isLoggedIn && user.cccdVerified && user.phoneOtpVerified;
    if (!isFullyVerified) {
      return {
        ok: false,
        message:
          'Vui lòng hoàn tất xác thực số điện thoại và giấy tờ tùy thân để gửi lời mời kết nối tới thành viên.',
      };
    }

    if (connectedIds.includes(matchId)) {
      setConnectedIds((prev) => prev.filter((id) => id !== matchId));
      return { ok: true, message: 'Đã thu hồi lời mời kết nối.' };
    }
    setConnectedIds((prev) => [...prev, matchId]);
    return {
      ok: true,
      message:
        'Đã gửi lời mời kết nối! Hai bên có thể xem lịch trình chung và trao đổi trực tiếp.',
    };
  };

  const addMatchCard: AppStateContextValue['addMatchCard'] = (card) => {
    const newItem: MatchCardItem = {
      ...card,
      id: `match-${Date.now()}`,
      authorName: user.username,
      age: user.age,
      gender: user.gender,
      verified: user.cccdVerified && user.phoneOtpVerified,
      avatar: user.avatar,
      expectations: user.expectations,
    };
    setMatchCards((prev) => [newItem, ...prev]);
  };

  const toggleScheduleMode = (slotId: string) => {
    setScheduleSlots((prev) =>
      prev.map((s) =>
        s.id === slotId
          ? {
              ...s,
              mode: s.mode === 'shared' ? 'private' : 'shared',
              note:
                s.mode === 'shared'
                  ? 'Thành viên khác chỉ thấy trạng thái “đang bận”'
                  : 'Đi chung · Hiển thị công khai với nhóm',
            }
          : s,
      ),
    );
  };

  const addScheduleSlot = (slot: Omit<ScheduleSlot, 'id'>) => {
    setScheduleSlots((prev) => [...prev, { ...slot, id: `slot-${Date.now()}` }]);
  };

  const removeScheduleSlot = (slotId: string) => {
    setScheduleSlots((prev) => prev.filter((s) => s.id !== slotId));
  };

  const activatePremium = (days: number, useCoins: number) => {
    setUser((prev) => ({
      ...prev,
      premiumActive: true,
      premiumDays: days,
      coins: Math.max(0, prev.coins - useCoins),
    }));
  };

  const saveEmergencyContact = (contact: UserProfile['emergencyContact']) => {
    setUser((prev) => ({ ...prev, emergencyContact: contact }));
  };

  const triggerSos = () => {
    const now = new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
    setSosLogs((prev) => [
      `[${now}] Tín hiệu SOS đã được gửi kèm vị trí hiện tại tới ${user.emergencyContact.name} (${user.emergencyContact.phone}) và đội hỗ trợ SoloMate 24/7.`,
      ...prev,
    ]);
  };

  const sendSafeArrival = () => {
    const now = new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setSosLogs((prev) => [
      `[${now}] Đã gửi thông báo “Tôi đã đến nơi an toàn” tới ${user.emergencyContact.name}.`,
      ...prev,
    ]);
  };

  const addReview: AppStateContextValue['addReview'] = (input) => {
    const earned = input.image ? 15 : 10;
    const newRev: UserReview = {
      ...input,
      id: `rev-${Date.now()}`,
      authorName: user.username,
      authorAge: user.age,
      authorCity: 'Hà Nội',
      verified: user.cccdVerified && user.phoneOtpVerified,
      coinsEarned: earned,
      status: 'Đã duyệt',
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };
    setReviews((prev) => [newRev, ...prev]);
    setUser((prev) => ({ ...prev, coins: prev.coins + earned }));
    return earned;
  };

  const addBooking: AppStateContextValue['addBooking'] = (item, coinsUsed = 0) => {
    const booking: BookingItem = {
      ...item,
      id: `bk-${Date.now()}`,
      bookingCode: `SM-${Math.floor(100000 + Math.random() * 900000)}`,
      status: 'Đã xác nhận',
      createdAt: new Date().toLocaleDateString('vi-VN'),
    };
    setBookings((prev) => [booking, ...prev]);
    if (coinsUsed > 0) {
      setUser((prev) => ({
        ...prev,
        coins: Math.max(0, prev.coins - coinsUsed),
      }));
    }
    return booking;
  };

  const cancelBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <AppStateContext.Provider
      value={{
        user,
        matchCards,
        connectedIds,
        scheduleSlots,
        reviews,
        bookings,
        bookingsDrawerOpen,
        setBookingsDrawerOpen,
        sosLogs,
        loginOrRegister,
        updateProfile,
        updateExpectations,
        logout,
        toggleConnect,
        addMatchCard,
        toggleScheduleMode,
        addScheduleSlot,
        removeScheduleSlot,
        activatePremium,
        saveEmergencyContact,
        triggerSos,
        sendSafeArrival,
        addReview,
        addBooking,
        cancelBooking,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used inside AppStateProvider');
  return ctx;
}
