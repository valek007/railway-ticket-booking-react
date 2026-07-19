import { useBooking } from "../../../context/BookingContext";

import "./BookingStatus.scss";

export default function BookingStatus() {
  const { booking } = useBooking();

  const bookingId = "BK" + Math.floor(100000 + Math.random() * 900000);
  const pnr = Math.floor(1000000000 + Math.random() * 9000000000);

  return (
    <section className="booking-status">

      <div className="icon">✔</div>
      <h1>Payment Successful</h1>
      <p>Your railway ticket has been booked successfully.</p>
      <div className="info">

        <div>
          <span>Booking ID</span>
          <strong>{bookingId}</strong>
        </div>

        <div>
          <span>PNR</span>
          <strong>{pnr}</strong>
        </div>

        <div>
          <span>Status</span>
          <strong className="confirmed">CONFIRMED</strong>
        </div>

      </div>
    </section>
  );
}