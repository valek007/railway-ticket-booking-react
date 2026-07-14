import { useBooking } from "../../../context/BookingContext";

import "./BillDetails.scss";

export default function BillDetails() {
  const { booking } = useBooking();

  const ticketFare =
    (booking.selectedRailcar?.price ?? 0) * booking.passengers;

  const mealsPrice = booking.passengerData.reduce(
    (sum, passenger) => sum + (passenger.meal?.price ?? 0),
    0
  );

  const baggagePrice =
    booking.passengerData.filter((p) => p.extraBaggage).length * 500;

  const subtotal = ticketFare + mealsPrice + baggagePrice;

  const taxes = Math.round(subtotal * 0.18);

  const total = subtotal + taxes - booking.discount;

  return (
    <section className="bill-details">
      <h2>Bill Details</h2>

      <div className="bill-row">
        <span>Base Ticket Fare</span>
        <span>₹{ticketFare}</span>
      </div>

      <div className="bill-row">
        <span>Meals</span>
        <span>₹{mealsPrice}</span>
      </div>

      <div className="bill-row">
        <span>Extra Baggage</span>
        <span>₹{baggagePrice}</span>
      </div>

      <div className="bill-row">
        <span>CGST & SGST (18%)</span>
        <span>₹{taxes}</span>
      </div>

      {booking.discount > 0 && (
        <div className="bill-row discount">
          <span>Discount</span>
          <span>-₹{booking.discount}</span>
        </div>
      )}

      <hr />

      <div className="bill-total">
        <span>Total Charge</span>
        <span>₹{total}</span>
      </div>
    </section>
  );
}