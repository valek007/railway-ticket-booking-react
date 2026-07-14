import { useBooking } from "../../../context/BookingContext";

import "./BookingSummary.scss";

export default function BookingSummary() {
  const { booking } = useBooking();

  return (
    <section className="booking-summary">

      <h2>Journey</h2>

      <div className="row">
        <span>From</span>
        <strong>{booking.departureStation?.name}</strong>
      </div>

      <div className="row">
        <span>To</span>
        <strong>{booking.arrivalStation?.name}</strong>
      </div>

      <div className="row">
        <span>Date</span>
        <strong>{booking.departureDate}</strong>
      </div>

      <div className="row">
        <span>Passengers</span>
        <strong>{booking.passengers}</strong>
      </div>

      <div className="row">
        <span>Train</span>
        <strong>{booking.selectedTrain?.name}</strong>
      </div>

      <div className="row">
        <span>Class</span>
        <strong>{booking.selectedRailcar?.tariff}</strong>
      </div>

    </section>
  );
}