import { useBooking } from "../../../context/BookingContext";

import "./PassengerSummary.scss";

export default function PassengerSummary() {
  const { booking } = useBooking();

  return (
    <section className="passenger-summary">
      <h2>Passengers</h2>
      {booking.passengerData.map((passenger)=>(
        <div
            key={passenger.id}
            className="passenger-row"
        >
            <div>
                <strong>{passenger.name}</strong>
                <p>{passenger.email}</p>
                <p>{passenger.phone}</p>
            </div>
            <div>
                <p>{passenger.meal?.name ?? "No meal"}</p>
                <p>
                    {passenger.extraBaggage
                    ? "Extra baggage"
                    : ""}
                </p>
            </div>
        </div>
      ))}
    </section>
  );
}