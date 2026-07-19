import "./SuccessPage.scss";

import BookingStatus from "./components/BookingStatus";
import FareSummary from "./components/FareSummary";
import PassengerList from "./components/PassengerList";
import BoardingPass from "./components/BoardingPass";
import TicketActions from "./components/TicketActions";

export default function SuccessPage() {
  return (
    <main className="success-page">
      <BookingStatus />
      <div className="success-grid">

        <div className="left-column">
          <FareSummary />  
        </div>

        <div className="right-column">
          <PassengerList />
        </div>
      </div>
      <BoardingPass />
      <TicketActions />
    </main>
  );
}