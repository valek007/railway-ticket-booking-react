import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomePage.css";

const stations = [
  "New Delhi",
  "Mumbai Central",
  "Chennai Central",
  "Kolkata Howrah",
  "Bengaluru City Junction",
];

export default function HomePage() {
  const navigate = useNavigate();

  const [tripType, setTripType] = useState<"oneway" | "round">("oneway");
  const [passengers, setPassengers] = useState(1);

  const [departure, setDeparture] = useState("");
  const [arrival, setArrival] = useState("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  const handleSubmit = () => {
    navigate("/search-results", {
      state: {
        tripType,
        passengers,
        departure,
        arrival,
        departureDate,
        returnDate,
      },
    });
  };

  return (
    <div className="home">

      {/* HEADER */}
      <div className="header">
        <h1>Let's find that ticket</h1>
        <p>before someone else does.</p>
      </div>

      {/* TOP CONTROLS */}
      <div className="topRow">

        {/* TRIP TYPE */}
        <div className="tripType">
          <label>
            <input
              type="radio"
              checked={tripType === "oneway"}
              onChange={() => setTripType("oneway")}
            />
            One Way
          </label>

          <label>
            <input
              type="radio"
              checked={tripType === "round"}
              onChange={() => setTripType("round")}
            />
            Round Trip
          </label>
        </div>

        {/* PASSENGERS */}
        <div className="passengers">
          <span>👤</span>

          <button onClick={() => setPassengers((p) => Math.max(1, p - 1))}>
            -
          </button>

          <span>{passengers}</span>

          <button onClick={() => setPassengers((p) => p + 1)}>
            +
          </button>
        </div>
      </div>

      {/* Fila 1 */}
      <div className="row">
        <input
          type="text"
          placeholder="Departure"
          value={departure}
          onChange={(e) => setDeparture(e.target.value)}
          list="stations"
        />

        <input
          type="text"
          placeholder="Arrival"
          value={arrival}
          onChange={(e) => setArrival(e.target.value)}
          list="stations"
        />
      </div>

      <datalist id="stations">
        {stations.map((s) => (
          <option key={s} value={s} />
        ))}
      </datalist>

      {/* Fila 2 */}
      <div className="row">
        <input
          type="date"
          value={departureDate}
          onChange={(e) => setDepartureDate(e.target.value)}
        />

        <input
          type="date"
          value={returnDate}
          onChange={(e) => setReturnDate(e.target.value)}
          disabled={tripType === "oneway"}
        />
      </div>

      <button onClick={handleSubmit}>
        Ticket, Please!
      </button>
    </div>
  );
}