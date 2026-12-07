import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  PageId,
  CatalogTabType,
  BorrowedBook,
  ReservationRecord,
  INITIAL_BORROWED_BOOKS,
  INITIAL_RESERVATIONS,
  CATALOG_ITEMS,
  LIBRARY_EVENTS,
  CatalogItem,
  LibraryEvent,
} from '../data/libraryData';

interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}

interface CatalogPreset {
  tab: CatalogTabType;
  query: string;
}

interface LibraryContextValue {
  currentPage: PageId;
  navigate: (page: PageId, options?: { hash?: string; catalogPreset?: CatalogPreset; eventSearch?: string }) => void;
  pendingHash: string | null;
  clearPendingHash: () => void;

  // Shared Search Routing State
  catalogPreset: CatalogPreset;
  setCatalogPreset: (preset: CatalogPreset) => void;
  eventSearchQuery: string;
  setEventSearchQuery: (q: string) => void;

  // Reader Card & QR Modal
  readerCard: {
    name: string;
    cardNumber: string;
    creditStatus: string;
    maxBorrowQuota: number;
  };
  isQrModalOpen: boolean;
  setQrModalOpen: (open: boolean) => void;

  // Borrowed Books & Renewals
  borrowedBooks: BorrowedBook[];
  renewBook: (borrowId: string) => void;
  renewAllBooks: () => number;

  // Reservations (Books, Events, Seats, Study Rooms)
  reservations: ReservationRecord[];
  reservedBookIds: string[];
  bookedEventIds: string[];
  bookedQuietSeat: string | null;
  bookedStudyRoom: string | null;

  reserveCatalogBook: (book: CatalogItem) => boolean;
  bookEventSeat: (evt: LibraryEvent, note?: string) => boolean;
  bookQuietSeatSlot: (seatNo: string, timeSlot: string) => void;
  bookStudyRoomSlot: (roomName: string, timeSlot: string, attendees: number) => void;
  cancelReservation: (reservationId: string) => void;

  // Dynamic Counts
  currentVisitors: number;
  totalAvailableSeats: number;
  quietRoomRemaining: number;
  studyRoomsRemaining: number;

  // Toasts
  toasts: ToastMessage[];
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
}

const STORAGE_KEY = 'pudong_library_state_v1';

interface PersistedState {
  borrowedBooks: BorrowedBook[];
  reservations: ReservationRecord[];
  reservedBookIds: string[];
  bookedEventIds: string[];
  bookedQuietSeat: string | null;
  bookedStudyRoom: string | null;
}

function addDaysToChineseDate(dateStr: string, daysToAdd: number): { iso: string; newDaysRemaining: number } {
  const date = new Date(dateStr + 'T00:00:00');
  date.setDate(date.getDate() + daysToAdd);
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return {
    iso: `${y}-${m}-${d}`,
    newDaysRemaining: Math.max(1, Math.round((date.getTime() - new Date('2026-12-07T00:00:00').getTime()) / (1000 * 60 * 60 * 24))),
  };
}

export function formatChineseDate(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${y}年${Number(m)}月${Number(d)}日`;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

export const LibraryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [pendingHash, setPendingHash] = useState<string | null>(null);
  const [catalogPreset, setCatalogPreset] = useState<CatalogPreset>({ tab: 'print', query: '' });
  const [eventSearchQuery, setEventSearchQuery] = useState('');
  const [isQrModalOpen, setQrModalOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const [state, setState] = useState<PersistedState>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved) as PersistedState;
      }
    } catch {
      // ignore storage errors
    }
    return {
      borrowedBooks: INITIAL_BORROWED_BOOKS,
      reservations: INITIAL_RESERVATIONS,
      reservedBookIds: [],
      bookedEventIds: ['evt-jiangnan-01'],
      bookedQuietSeat: '4F 静音自习室 · 048号专座',
      bookedStudyRoom: null,
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const pushToast = useCallback((text: string, tone: ToastMessage['tone'] = 'success') => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev, { id, text, tone }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const navigate = useCallback(
    (page: PageId, options?: { hash?: string; catalogPreset?: CatalogPreset; eventSearch?: string }) => {
      if (options?.catalogPreset) {
        setCatalogPreset(options.catalogPreset);
      }
      if (options?.eventSearch !== undefined) {
        setEventSearchQuery(options.eventSearch);
      }
      setCurrentPage(page);
      if (options?.hash) {
        setPendingHash(options.hash);
      } else {
        setPendingHash(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const clearPendingHash = useCallback(() => setPendingHash(null), []);

  const renewBook = useCallback(
    (borrowId: string) => {
      let renewedTitle = '';
      setState((prev) => {
        const nextBooks = prev.borrowedBooks.map((b) => {
          if (b.id === borrowId && !b.renewed) {
            renewedTitle = b.title;
            const { iso, newDaysRemaining } = addDaysToChineseDate(b.dueDate, 28);
            return { ...b, dueDate: iso, daysRemaining: newDaysRemaining, renewed: true };
          }
          return b;
        });
        return { ...prev, borrowedBooks: nextBooks };
      });
      if (renewedTitle) {
        pushToast(`《${renewedTitle}》已成功续借 28 天`, 'success');
      }
    },
    [pushToast]
  );

  const renewAllBooks = useCallback(() => {
    let count = 0;
    setState((prev) => {
      const nextBooks = prev.borrowedBooks.map((b) => {
        if (!b.renewed) {
          count += 1;
          const { iso, newDaysRemaining } = addDaysToChineseDate(b.dueDate, 28);
          return { ...b, dueDate: iso, daysRemaining: newDaysRemaining, renewed: true };
        }
        return b;
      });
      return { ...prev, borrowedBooks: nextBooks };
    });
    if (count > 0) {
      pushToast(`已为您一键续借 ${count} 册在借图书（各顺延 28 天）`, 'success');
    } else {
      pushToast('当前所有可续借图书均已完成续借', 'info');
    }
    return count;
  }, [pushToast]);

  const reserveCatalogBook = useCallback(
    (book: CatalogItem) => {
      if (state.reservedBookIds.includes(book.id)) {
        pushToast(`《${book.title}》已在您的预借单中`, 'info');
        return false;
      }
      const newRec: ReservationRecord = {
        id: `res-book-${book.id}`,
        type: 'book',
        badgeLabel: '预借图书',
        title: book.title,
        timeLabel: '保留 48 小时内取书',
        detailLabel: `${book.shelfLocation} · 索书号 ${book.callNumber}`,
        code: `PD-BK-${Math.floor(1000 + Math.random() * 9000)}`,
        itemId: book.id,
      };
      setState((prev) => ({
        ...prev,
        reservedBookIds: [...prev.reservedBookIds, book.id],
        reservations: [newRec, ...prev.reservations],
      }));
      pushToast(`《${book.title}》已加入预借单，请在 48 小时内凭读者证取书`, 'success');
      return true;
    },
    [state.reservedBookIds, pushToast]
  );

  const bookEventSeat = useCallback(
    (evt: LibraryEvent, note?: string) => {
      if (state.bookedEventIds.includes(evt.id)) {
        pushToast(`您已预约「${evt.title}」`, 'info');
        return false;
      }
      const newRec: ReservationRecord = {
        id: `res-evt-${evt.id}`,
        type: 'event',
        badgeLabel: evt.category,
        title: evt.title,
        timeLabel: evt.dateLabel,
        detailLabel: note ? `${evt.location} · ${note}` : evt.location,
        code: `PD-EVT-${Math.floor(1000 + Math.random() * 9000)}`,
        itemId: evt.id,
      };
      setState((prev) => ({
        ...prev,
        bookedEventIds: [...prev.bookedEventIds, evt.id],
        reservations: [newRec, ...prev.reservations],
      }));
      pushToast(`已成功预约「${evt.title}」，入场凭证已同步至读者中心`, 'success');
      return true;
    },
    [state.bookedEventIds, pushToast]
  );

  const bookQuietSeatSlot = useCallback(
    (seatNo: string, timeSlot: string) => {
      const title = `4F 静音自习室 · ${seatNo}号专座`;
      const newRec: ReservationRecord = {
        id: `res-seat-${Date.now()}`,
        type: 'seat',
        badgeLabel: '静音座位',
        title,
        timeLabel: `明日 ${timeSlot}`,
        detailLabel: '请在开馆后 30 分钟内扫码签到保留席位',
        code: `PD-SEAT-4${seatNo}`,
        itemId: `seat-${seatNo}`,
      };
      setState((prev) => ({
        ...prev,
        bookedQuietSeat: title,
        reservations: [newRec, ...prev.reservations.filter((r) => r.type !== 'seat')],
      }));
      pushToast(`已为您锁定 ${title}（明日 ${timeSlot}）`, 'success');
    },
    [pushToast]
  );

  const bookStudyRoomSlot = useCallback(
    (roomName: string, timeSlot: string, attendees: number) => {
      const title = `5F 专题区 · ${roomName}`;
      const newRec: ReservationRecord = {
        id: `res-room-${Date.now()}`,
        type: 'study-room',
        badgeLabel: '研习室预约',
        title,
        timeLabel: `明日 ${timeSlot}`,
        detailLabel: `团队人数 ${attendees} 人 · 配备投影与白板`,
        code: `PD-RM-${Math.floor(100 + Math.random() * 900)}`,
        itemId: roomName,
      };
      setState((prev) => ({
        ...prev,
        bookedStudyRoom: title,
        reservations: [newRec, ...prev.reservations.filter((r) => r.type !== 'study-room')],
      }));
      pushToast(`已成功申请 ${title}（明日 ${timeSlot}）`, 'success');
    },
    [pushToast]
  );

  const cancelReservation = useCallback(
    (reservationId: string) => {
      let removedTitle = '';
      setState((prev) => {
        const target = prev.reservations.find((r) => r.id === reservationId);
        if (!target) return prev;
        removedTitle = target.title;
        return {
          ...prev,
          reservations: prev.reservations.filter((r) => r.id !== reservationId),
          reservedBookIds:
            target.type === 'book' && target.itemId
              ? prev.reservedBookIds.filter((id) => id !== target.itemId)
              : prev.reservedBookIds,
          bookedEventIds:
            target.type === 'event' && target.itemId
              ? prev.bookedEventIds.filter((id) => id !== target.itemId)
              : prev.bookedEventIds,
          bookedQuietSeat: target.type === 'seat' ? null : prev.bookedQuietSeat,
          bookedStudyRoom: target.type === 'study-room' ? null : prev.bookedStudyRoom,
        };
      });
      if (removedTitle) {
        pushToast(`已取消「${removedTitle}」预约`, 'info');
      }
    },
    [pushToast]
  );

  const quietRoomRemaining = 48 - (state.bookedQuietSeat && !state.bookedQuietSeat.includes('048') ? 1 : 0);
  const studyRoomsRemaining = 3 - (state.bookedStudyRoom ? 1 : 0);
  const totalAvailableSeats = 1358 - (state.bookedStudyRoom ? 1 : 0);

  return (
    <LibraryContext.Provider
      value={{
        currentPage,
        navigate,
        pendingHash,
        clearPendingHash,
        catalogPreset,
        setCatalogPreset,
        eventSearchQuery,
        setEventSearchQuery,
        readerCard: {
          name: '林静怡',
          cardNumber: 'SHPD 3101 1509 8421',
          creditStatus: '信用良好 · 免押金通借',
          maxBorrowQuota: 15,
        },
        isQrModalOpen,
        setQrModalOpen,
        borrowedBooks: state.borrowedBooks,
        renewBook,
        renewAllBooks,
        reservations: state.reservations,
        reservedBookIds: state.reservedBookIds,
        bookedEventIds: state.bookedEventIds,
        bookedQuietSeat: state.bookedQuietSeat,
        bookedStudyRoom: state.bookedStudyRoom,
        reserveCatalogBook,
        bookEventSeat,
        bookQuietSeatSlot,
        bookStudyRoomSlot,
        cancelReservation,
        currentVisitors: 1842,
        totalAvailableSeats,
        quietRoomRemaining,
        studyRoomsRemaining,
        toasts,
        pushToast,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};

export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibrary must be used within LibraryProvider');
  }
  return ctx;
}

export { CATALOG_ITEMS, LIBRARY_EVENTS };
