import { useNavigate } from "react-router-dom";

import "./TicketActions.scss";

export default function TicketActions() {
  const navigate = useNavigate();

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="ticket-actions">

      <button
        className="download-btn"
        onClick={handlePrint}
      >
        Download Ticket
      </button>

      <button
        className="home-btn"
        onClick={() => navigate("/")}
      >
        Back to Home
      </button>
    </div>
  );
}