import type { ChangeEvent } from "react";
import { useBooking } from "../../../context/BookingContext";
import { foods } from "../../../data/foods";

import "./PassengerCard.scss";

interface PassengerCardProps {
  passengerId: number;
}

export default function PassengerCard({
  passengerId,
}: PassengerCardProps) {
  const { booking, setBooking } = useBooking();

  const passenger = booking.passengerData.find(
    (p) => p.id === passengerId
  );

  if (!passenger) return null;

  const updatePassenger = <K extends keyof typeof passenger>(
  field: K,
  value: (typeof passenger)[K]
) => {
  setBooking({
    ...booking,
    passengerData: booking.passengerData.map((p) =>
      p.id === passengerId
        ? {
            ...p,
            [field]: value,
          }
        : p
    ),
  });
};

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, "") // solo números
      .slice(0, 10); // máximo 10 dígitos
  };

  const formatEmail = (value: string) => {
    return value
      .replace(/\s/g, "") // elimina espacios
      .toLowerCase();
  };

  return (
    <section className="passenger-card">
      <h2>Passenger {passenger.id}</h2>

      <div className="inputs">

        <input
          type="text"
          placeholder="Full name"
          value={passenger.name}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            updatePassenger("name", e.target.value)
          }
        />

        <input
           type="email"
            placeholder="Email"
            value={passenger.email}
            onChange={(e) =>
              updatePassenger(
                "email",
                formatEmail(e.target.value)
              )
            }
        />

        <input
           type="tel"
            placeholder="Phone"
            value={passenger.phone}
            onChange={(e) =>
              updatePassenger(
                "phone",
                formatPhone(e.target.value)
              )
          }
        />

      </div>

      <div className="meal-section">

        <h3>Select Meal</h3>

        {foods.map((food) => (
          <label key={food.id} className="meal-option">

            <input
              type="radio"
              name={`meal-${passenger.id}`}
              checked={passenger.meal?.id === food.id}
              onChange={() =>
                updatePassenger("meal", food)
              }
            />

            <span>{food.name}</span>

            <strong>₹{food.price}</strong>

          </label>
        ))}

      </div>

      <label className="baggage">

        <input
          type="checkbox"
          checked={passenger.extraBaggage}
          onChange={(e) =>
            updatePassenger(
              "extraBaggage",
              e.target.checked
            )
          }
        />

        Extra baggage (+₹500)

      </label>

    </section>
  );
}