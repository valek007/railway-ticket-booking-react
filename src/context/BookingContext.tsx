import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { Booking } from "../types";

interface BookingContextType {
  booking: Booking;
  setBooking: React.Dispatch<React.SetStateAction<Booking>>;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [booking, setBooking] = useState<Booking>({
    tripType: "oneway",
    passengers: 1,
    departureStation: undefined,
    arrivalStation: undefined,
    departureDate: "",
    returnDate: undefined,
    selectedTrain: undefined,
    selectedRailcar: undefined,
    passengerData: [],
    food: [],
    promoCode: undefined,
    discount: 0,
    extraBaggage: false,
    payment: undefined,
  });

  return (
    <BookingContext.Provider value={{ booking, setBooking }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);

  if (!context) {
    throw new Error("useBooking must be used inside BookingProvider");
  }

  return context;
}