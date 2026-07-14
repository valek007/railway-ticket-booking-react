import { useState } from "react";
import { useBooking } from "../../../context/BookingContext";

import "./PromoCode.scss";

export default function PromoCode() {
  const { booking, setBooking } = useBooking();

  const [code, setCode] = useState("");

  const applyPromo = () => {
    if (!booking.selectedRailcar) return;

    const baseFare =
      booking.selectedRailcar.price * booking.passengers;

    let discount = 0;

    switch (code.toUpperCase()) {
      case "BOOKNOW":
        discount = Math.min(baseFare * 0.5, 100);
        break;

      case "FIRSTTIME":
        discount = baseFare * 0.2;
        break;

      default:
        alert("Invalid promo code");
        return;
    }

    setBooking({
      ...booking,
      promoCode: code.toUpperCase(),
      discount,
    });

    alert("Promo code applied!");
  };

  return (
    <section className="promo-card">

      <h2>Promo Code</h2>

      <div className="promo-list">

        <div>
          <strong>BOOKNOW</strong>

          <span>
            50% OFF (Maximum ₹100)
          </span>
        </div>

        <div>
          <strong>FIRSTTIME</strong>

          <span>
            20% OFF
          </span>
        </div>

      </div>

      <div className="promo-input">

        <input
          type="text"
          placeholder="Enter promo code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <button onClick={applyPromo}>
          Apply
        </button>

      </div>

      {booking.promoCode && (
        <p className="success">
          Applied: {booking.promoCode}
        </p>
      )}

    </section>
  );
}