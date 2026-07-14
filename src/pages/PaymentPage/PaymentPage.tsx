import { useNavigate } from "react-router-dom";

import { useBooking } from "../../context/BookingContext";

import BookingSummary from "./components/BookingSummary";
import PassengerSummary from "./components/PassengerSummary";
import PaymentForm from "./components/PaymentForm";
import PriceSummary from "./components/PriceSummary";

import "./PaymentPage.scss";

export default function PaymentPage() {
  const navigate = useNavigate();
  const { booking, setBooking } = useBooking();

  const handlePayment = () => {
    if (!booking.payment?.cardHolder) {
      alert("Please enter the card holder.");
      return;
    }

    if (!booking.payment.cardNumber) {
      alert("Please enter the card number.");
      return;
    }

    if (!booking.payment.expiryDate) {
      alert("Please enter the expiry date.");
      return;
    }

    if (!booking.payment.cvv) {
      alert("Please enter the CVV.");
      return;
    }

    if (booking.payment.cardNumber?.length !== 19) {
      alert("Please enter a valid card number.");
      return;
    }

    if (booking.payment.expiryDate?.length !== 5) {
      alert("Please enter a valid expiry date.");
      return;
    }

    if (booking.payment.cvv?.length !== 3) {
      alert("Please enter a valid CVV.");
      return;
    }

    setBooking({
      ...booking,
      payment: {
        ...booking.payment,
        paid: true,
        method: "card",
      },
    });
    navigate("/success");
  };

  return (
    <div className="payment-page">
      <h1>Payment</h1>
      <div className="payment-layout">

        <div className="left-column">
          <BookingSummary />
          <PassengerSummary />
        </div>

        <div className="right-column">
          <PaymentForm />
          <PriceSummary />
          <button
            className="pay-button"
            onClick={handlePayment}
          >
            Complete Payment
          </button>
        </div>
      </div>
    </div>
  );
}