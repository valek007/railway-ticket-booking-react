import { useNavigate } from "react-router-dom";

import { useBooking } from "../../context/BookingContext";

import BookingSummary from "./components/BookingSummary";
import PassengerCard from "./components/PassengerCard";
import PromoCode from "./components/PromoCode";
import BillDetails from "./components/BillDetails";

import "./ReviewBookingPage.scss";

export default function ReviewBookingPage() {
  const navigate = useNavigate();
  const { booking } = useBooking();

  if (!booking.selectedTrain || !booking.selectedRailcar) {
    return (
      <div className="review-booking">
        <h2>No booking selected.</h2>
      </div>
    );
  }

  const canContinue = booking.passengerData.every(
    (passenger) =>
      passenger.name.trim() !== "" &&
      passenger.email.trim() !== "" &&
      passenger.phone.trim() !== ""
  );

  return (
    <div className="review-booking">

      <h1>Review your booking</h1>

      <BookingSummary />

      <div className="passenger-list">
        {booking.passengerData.map((passenger) => (
          <PassengerCard
            key={passenger.id}
            passengerId={passenger.id}
          />
        ))}
      </div>

      <PromoCode />

      <BillDetails />

      <button
        className="continue-btn"
        disabled={!canContinue}
        onClick={() => navigate("/payment")}
      >
        Continue to Payment
      </button>

    </div>
  );
}