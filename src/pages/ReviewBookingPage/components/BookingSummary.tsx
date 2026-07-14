import { useBooking } from "../../../context/BookingContext";

import "./BookingSummary.scss";

export default function BookingSummary() {
  const { booking } = useBooking();

  return (
    <section className="booking-summary">

      <h2>Journey Summary</h2>

      <div className="summary-grid">

        <div>
          <span>Departure</span>
          <strong>{booking.departureStation?.name}</strong>
        </div>

        <div>
          <span>Arrival</span>
          <strong>{booking.arrivalStation?.name}</strong>
        </div>

        <div>
          <span>Departure Date</span>
          <strong>{booking.departureDate}</strong>
        </div>

        {booking.tripType === "round" && (
          <div>
            <span>Return Date</span>
            <strong>{booking.returnDate}</strong>
          </div>
        )}

        <div>
          <span>Passengers</span>
          <strong>{booking.passengers}</strong>
        </div>

        <div>
          <span>Trip</span>
          <strong>
            {booking.tripType === "oneway"
              ? "One Way"
              : "Round Trip"}
          </strong>
        </div>

        {booking.selectedTrain && (
          <>
            <div>
              <span>Train</span>
              <strong>{booking.selectedTrain.name}</strong>
            </div>

            <div>
              <span>Train Number</span>
              <strong>{booking.selectedTrain.trainNumber}</strong>
            </div>
          </>
        )}

        {booking.selectedRailcar && (
          <>
            <div>
              <span>Coach</span>
              <strong>{booking.selectedRailcar.tariff}</strong>
            </div>

            <div>
              <span>Price / Passenger</span>
              <strong>
                ₹{booking.selectedRailcar.price}
              </strong>
            </div>
          </>
        )}

      </div>

    </section>
  );
}