import React, { createContext, useContext, useState, useCallback } from "react";

export interface BookingPrefill {
  subject: string;
  category?: "package" | "ride" | "stay" | "retreat" | "custom";
  defaultNotes?: string;
}

interface BookingContextValue {
  isOpen: boolean;
  prefill: BookingPrefill | null;
  openBooking: (prefill: BookingPrefill) => void;
  closeBooking: () => void;
}

const BookingContext = createContext<BookingContextValue>({
  isOpen: false,
  prefill: null,
  openBooking: () => {},
  closeBooking: () => {},
});

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [prefill, setPrefill] = useState<BookingPrefill | null>(null);

  const openBooking = useCallback((nextPrefill: BookingPrefill) => {
    setPrefill(nextPrefill);
    setIsOpen(true);
  }, []);

  const closeBooking = useCallback(() => {
    setIsOpen(false);
  }, []);

  return (
    <BookingContext.Provider value={{ isOpen, prefill, openBooking, closeBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking(): BookingContextValue {
  return useContext(BookingContext);
}
